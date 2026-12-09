#!/usr/bin/env python3
"""
Deterministic pre-release verifier for Zero-Build Travel Companion PWAs.

Zero external dependencies (Python 3 stdlib only; uses Node.js when available for exact
VM verification of data/places + data/trip-data + app.js parser contracts).

Default checks (zero-false-positive hard FAILs):
  1. APP_CONFIG.version (app.js) matches primary CACHE_NAME suffix (sw.js)
  2. JS syntax validity (node --check app.js sw.js data/*.js)
  3. manifest.json valid JSON and omits restrictive orientation lock
  4. All map WebP assets referenced in data/maps-data.js exist and are non-empty
  5. 100% PLACE_INFO coverage for DAYS 【Place】 tokens (excluding NON_PLACE_RE)
     and split d.meals shop names, each with non-empty ja/local, ro, and q
  6. Parser glyph coverage: every DAYS item leading emoji exists in LEAD, and
     every inline alert/tip glyph is handled by parseItem
  7. Cross-entity booking (bk) and timetable (tt / ttIds) IDs resolve cleanly
  8. No raw browser alert() / confirm() / prompt() calls in app.js

Optional heuristic audit (--audit, prints AUDIT findings without failing exit code):
  - Orphan CSS class candidates in style.css not referenced in HTML/JS
  - Structural <h2>/<h3> headings beginning with raw emojis
  - Floating/overlay selectors missing [data-theme="dark"] overrides
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

EMOJI_CHAR_RE = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]")

NODE_VERIFY_SCRIPT = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const repo = process.argv[1];
const placesPath = path.join(repo, 'data', 'places.js');
const tripPath = path.join(repo, 'data', 'trip-data.js');
const appPath = path.join(repo, 'app.js');

const out = {
  placesChecked: 0,
  mealItemsChecked: 0,
  mealShopsChecked: 0,
  missingPlaces: [],
  missingMeals: [],
  badFields: [],
  missingLeadGlyphs: [],
  missingTipGlyphs: [],
  skippedParserCheck: false
};

if (!fs.existsSync(tripPath) || !fs.existsSync(placesPath)) {
  console.log(JSON.stringify(out));
  process.exit(0);
}

const appText = fs.existsSync(appPath) ? fs.readFileSync(appPath, 'utf8') : '';
const ctx = vm.createContext({});
vm.runInContext(
  fs.readFileSync(placesPath, 'utf8') + '\n' +
  fs.readFileSync(tripPath, 'utf8') + '\n' +
  'this.PLACE_INFO = typeof PLACE_INFO !== "undefined" ? PLACE_INFO : {};\n' +
  'this.DAYS = typeof DAYS !== "undefined" ? DAYS : [];',
  ctx
);

const PLACE_INFO = ctx.PLACE_INFO || {};
const DAYS = ctx.DAYS || [];

let nonPlaceRe = null;
const nonPlaceMatch = appText.match(/const\s+NON_PLACE_RE\s*=\s*(\/[^;\n]+\/[gimuy]*)\s*;/);
if (nonPlaceMatch) {
  try {
    nonPlaceRe = vm.runInNewContext(nonPlaceMatch[1]);
  } catch (_) {}
}

let leadList = null;
const leadMatch = appText.match(/const\s+LEAD\s*=\s*(\[[\s\S]*?\]);/);
if (leadMatch) {
  try {
    leadList = vm.runInNewContext(leadMatch[1]);
  } catch (_) {}
}

let parseTipMatchRe = null;
const parseTipMatch = appText.match(/function\s+parseItem[\s\S]*?\.match\(\s*(\/[^/\n]+\/[gimuy]*)\s*\)/);
if (parseTipMatch) {
  try {
    parseTipMatchRe = vm.runInNewContext(parseTipMatch[1]);
  } catch (_) {}
}

function lookupPlaceInfo(rawName) {
  const s = String(rawName || '').trim();
  if (!s) return null;
  if (PLACE_INFO[s]) return PLACE_INFO[s];
  const noParen = s.replace(/[（(][^）)]*[）)]/g, '').trim();
  if (noParen && PLACE_INFO[noParen]) return PLACE_INFO[noParen];
  const base = s.split(/[／/（(]/)[0].trim();
  if (base && PLACE_INFO[base]) return PLACE_INFO[base];
  return null;
}

function splitMealPlaces(rawName) {
  const s = String(rawName || '').trim();
  if (!s) return [''];
  if (PLACE_INFO[s]) return [s];
  const topParts = [];
  let buf = '', depth = 0;
  for (const ch of s) {
    if (ch === '（' || ch === '(') depth++;
    else if ((ch === '）' || ch === ')') && depth > 0) depth--;
    if ((ch === '／' || ch === '/') && depth === 0) {
      if (buf.trim()) topParts.push(buf.trim());
      buf = '';
    } else {
      buf += ch;
    }
  }
  if (buf.trim()) topParts.push(buf.trim());
  const outList = [];
  topParts.forEach(seg => {
    if (!lookupPlaceInfo(seg)) {
      const m = seg.match(/^[^（(]+[（(](.+)[）)]$/);
      if (m) {
        const inner = m[1].split(/[／/]/).map(x => x.trim()).filter(Boolean);
        if (inner.length >= 2 && inner.every(x => !!lookupPlaceInfo(x))) {
          outList.push(...inner);
          return;
        }
      }
    }
    outList.push(seg);
  });
  return outList.length ? outList : [s];
}

const seenMissPlaces = new Set();
const seenMissMeals = new Set();
const seenBadFields = new Set();
const seenMissLeads = new Set();
const seenMissTips = new Set();
const LEAD_EMOJI_RE = /^(?:\p{Extended_Pictographic}|[\u2600-\u27BF])/u;
const ALERT_GLYPHS = ['⚠️', '🚨', '💡', '🔄', '❗', '⛔'];

DAYS.forEach((d, idx) => {
  const dayNum = idx + 1;
  (d.items || []).forEach(row => {
    const raw = String((Array.isArray(row) ? row[1] : '') || '').trim();
    if (!raw) return;

    if (leadList && LEAD_EMOJI_RE.test(raw)) {
      const matched = leadList.some(([prefix]) => raw.startsWith(prefix));
      if (!matched) {
        const head = raw.split(/\s+/)[0];
        const key = `Day ${dayNum}: ${head}`;
        if (!seenMissLeads.has(key)) {
          seenMissLeads.add(key);
          out.missingLeadGlyphs.push(key);
        }
      }
    }

    if (parseTipMatchRe) {
      ALERT_GLYPHS.forEach(g => {
        if (raw.includes(g) && !parseTipMatchRe.test(g)) {
          const key = `Day ${dayNum}: ${g}`;
          if (!seenMissTips.has(key)) {
            seenMissTips.add(key);
            out.missingTipGlyphs.push(key);
          }
        }
      });
    }

    for (const m of raw.matchAll(/【(.+?)】/g)) {
      const name = m[1];
      if (nonPlaceRe && nonPlaceRe.test(name)) continue;
      out.placesChecked++;
      const info = lookupPlaceInfo(name);
      if (!info) {
        const msg = `Day ${dayNum}: ${name}`;
        if (!seenMissPlaces.has(msg)) {
          seenMissPlaces.add(msg);
          out.missingPlaces.push(msg);
        }
      } else {
        const hasLocal = Boolean((info.ja || info.local || '').trim());
        const hasQ = Boolean((info.q || '').trim());
        const hasRo = Boolean((info.ro || '').trim());
        if (!hasLocal || !hasQ || !hasRo) {
          const msg = `Place "${name}" missing fields`;
          if (!seenBadFields.has(msg)) {
            seenBadFields.add(msg);
            out.badFields.push(msg);
          }
        }
      }
    }
  });

  (d.meals || []).forEach(meal => {
    (meal.tiers || []).forEach(tb => {
      (tb.list || []).forEach(r => {
        out.mealItemsChecked++;
        splitMealPlaces(r.name).forEach(part => {
          out.mealShopsChecked++;
          const info = lookupPlaceInfo(part);
          if (!info) {
            const msg = `Day ${dayNum}: ${part} (from "${r.name}")`;
            if (!seenMissMeals.has(msg)) {
              seenMissMeals.add(msg);
              out.missingMeals.push(msg);
            }
          } else {
            const hasLocal = Boolean((info.ja || info.local || '').trim());
            const hasQ = Boolean((info.q || '').trim());
            const hasRo = Boolean((info.ro || '').trim());
            if (!hasLocal || !hasQ || !hasRo) {
              const msg = `Meal "${part}" missing fields`;
              if (!seenBadFields.has(msg)) {
                seenBadFields.add(msg);
                out.badFields.push(msg);
              }
            }
          }
        });
      });
    });
  });
});

if (!leadList && !parseTipMatchRe) {
  out.skippedParserCheck = true;
}

console.log(JSON.stringify(out));
"""


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Verify a Travel Companion PWA repo.")
    parser.add_argument("repo_dir", nargs="?", default=".", help="Path to PWA repository root.")
    parser.add_argument(
        "--strict-places",
        action="store_true",
        help="Retained for backward compatibility; missing PLACE_INFO entries now fail by default.",
    )
    parser.add_argument(
        "--audit",
        action="store_true",
        help="Run heuristic CSS/emoji/dark-mode audits (printed as AUDIT lines; exit code unchanged).",
    )
    return parser.parse_args()


def check_version_sync(repo: Path, errors: list[str], notes: list[str]) -> None:
    app_js = repo / "app.js"
    sw_js = repo / "sw.js"
    if not app_js.is_file() or not sw_js.is_file():
        errors.append("Missing app.js or sw.js for version check.")
        return

    app_text = app_js.read_text(encoding="utf-8")
    sw_text = sw_js.read_text(encoding="utf-8")

    m_app = re.search(r"version\s*:\s*['\"](v\d+[^'\"]*)['\"]", app_text)
    m_sw = re.search(r"CACHE_NAME\s*=\s*['\"][^'\"]*-(v\d+[^'\"]*)['\"]", sw_text)
    if not m_app:
        errors.append("Could not find APP_CONFIG.version in app.js.")
        return
    if not m_sw:
        errors.append("Could not find primary CACHE_NAME version suffix in sw.js.")
        return

    v_app, v_sw = m_app.group(1), m_sw.group(1)
    if v_app != v_sw:
        errors.append(f"Version mismatch: app.js ({v_app}) != sw.js CACHE_NAME ({v_sw}).")
    else:
        notes.append(f"OK   Version sync: {v_app} (app.js == sw.js)")


def check_js_syntax(repo: Path, errors: list[str], notes: list[str]) -> None:
    node_bin = shutil.which("node")
    if not node_bin:
        notes.append("SKIP JS syntax check (node not found on PATH)")
        return

    candidates = [repo / "app.js", repo / "sw.js"]
    for rel in ("data/trip-data.js", "data/places.js", "data/maps-data.js"):
        p = repo / rel
        if p.is_file():
            candidates.append(p)

    existing = [p for p in candidates if p.is_file()]
    failed = []
    for p in existing:
        res = subprocess.run([node_bin, "--check", str(p)], capture_output=True, text=True)
        if res.returncode != 0:
            err_line = (res.stderr or res.stdout).strip().splitlines()[0] if (res.stderr or res.stdout) else "syntax error"
            failed.append(f"{p.relative_to(repo)}: {err_line}")

    if failed:
        errors.append("JS syntax error(s): " + "; ".join(failed[:5]))
    else:
        notes.append(f"OK   JS syntax: {len(existing)}/{len(existing)} file(s) pass node --check")


def check_manifest(repo: Path, errors: list[str], notes: list[str]) -> None:
    mf = repo / "manifest.json"
    if not mf.is_file():
        errors.append("Missing manifest.json.")
        return
    try:
        data = json.loads(mf.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        errors.append(f"Invalid JSON in manifest.json: {exc}")
        return

    if "orientation" in data and data["orientation"] not in ("any", ""):
        errors.append(
            f"manifest.json locks orientation='{data['orientation']}'; omit it to allow landscape map viewing."
        )
    else:
        notes.append("OK   manifest.json valid and does not lock orientation")


def check_maps_assets(repo: Path, errors: list[str], notes: list[str]) -> None:
    maps_js = repo / "data" / "maps-data.js"
    if not maps_js.is_file():
        notes.append("SKIP data/maps-data.js not present")
        return

    text = maps_js.read_text(encoding="utf-8")
    assets = sorted(set(re.findall(r"['\"](assets/maps/[^'\"]+\.webp)['\"]", text)))
    missing = []
    empty = []
    for rel in assets:
        p = repo / rel
        if not p.is_file():
            missing.append(rel)
        elif p.stat().st_size == 0:
            empty.append(rel)

    if missing:
        errors.append(f"Missing {len(missing)} map WebP asset(s): {', '.join(missing[:5])}")
    if empty:
        errors.append(f"Empty (0-byte) map WebP asset(s): {', '.join(empty[:5])}")
    if not missing and not empty:
        notes.append(f"OK   Map assets: {len(assets)}/{len(assets)} WebP files exist and are non-empty")


def check_places_meals_and_parser(repo: Path, errors: list[str], notes: list[str]) -> None:
    trip_js = repo / "data" / "trip-data.js"
    places_js = repo / "data" / "places.js"
    if not trip_js.is_file() or not places_js.is_file():
        notes.append("SKIP data/trip-data.js or data/places.js not present")
        return

    node_bin = shutil.which("node")
    if not node_bin:
        places_text = places_js.read_text(encoding="utf-8")
        trip_text = trip_js.read_text(encoding="utf-8")
        known_places = set(re.findall(r"['\"]([^'\"]+)['\"]\s*:\s*\{", places_text))
        days_section = trip_text.split("const BOOKINGS")[0]
        # Scan items block conservatively by skipping meal tier headers
        referenced = sorted(set(re.findall(r"【([^】]+)】", days_section)))
        missing_places = [
            p for p in referenced
            if p not in known_places and not re.search(r"^[ABC](\s*/\s*[BC])?\s*級$", p)
        ]
        if missing_places:
            errors.append(f"Missing PLACE_INFO entries (regex fallback): {', '.join(missing_places[:8])}")
        else:
            notes.append(f"OK   Place tokens (regex fallback): {len(referenced)} tokens checked")
        return

    res = subprocess.run([node_bin, "-e", NODE_VERIFY_SCRIPT, str(repo)], capture_output=True, text=True)
    if res.returncode != 0:
        errors.append(f"Data/parser verification script failed: {(res.stderr or res.stdout).strip()}")
        return

    try:
        report = json.loads(res.stdout)
    except json.JSONDecodeError as exc:
        errors.append(f"Malformed JSON from Node verifier: {exc}")
        return

    miss_p = report.get("missingPlaces", [])
    miss_m = report.get("missingMeals", [])
    bad_f = report.get("badFields", [])
    miss_lead = report.get("missingLeadGlyphs", [])
    miss_tip = report.get("missingTipGlyphs", [])

    if miss_p:
        errors.append(
            f"{len(miss_p)} itinerary 【Place】 token(s) missing in PLACE_INFO: "
            + ", ".join(miss_p[:6])
            + (f" (+{len(miss_p) - 6} more)" if len(miss_p) > 6 else "")
        )
    if miss_m:
        errors.append(
            f"{len(miss_m)} meal shop(s) missing in PLACE_INFO: "
            + ", ".join(miss_m[:6])
            + (f" (+{len(miss_m) - 6} more)" if len(miss_m) > 6 else "")
        )
    if bad_f:
        errors.append(f"{len(bad_f)} PLACE_INFO entry/entries missing ja/ro/q: {', '.join(bad_f[:5])}")

    if not miss_p and not miss_m and not bad_f:
        notes.append(
            f"OK   PLACE_INFO coverage: {report['placesChecked']} itinerary place ref(s) + "
            f"{report['mealShopsChecked']} meal shop(s) ({report['mealItemsChecked']} item(s)) verified"
        )

    if miss_lead:
        errors.append(f"Unmapped leading emoji(s) in DAYS items (missing from LEAD): {', '.join(miss_lead[:6])}")
    if miss_tip:
        errors.append(f"Unhandled alert/tip symbol(s) in DAYS items (missing from parseItem): {', '.join(miss_tip[:6])}")
    if not report.get("skippedParserCheck") and not miss_lead and not miss_tip:
        notes.append("OK   Parser glyph coverage: all DAYS leading & alert symbols handled by app.js")


def check_cross_links(repo: Path, errors: list[str], notes: list[str]) -> None:
    trip_js = repo / "data" / "trip-data.js"
    maps_js = repo / "data" / "maps-data.js"
    if not trip_js.is_file():
        return

    trip_text = trip_js.read_text(encoding="utf-8")
    bk_match = re.search(r"const BOOKINGS\s*=\s*\[(.*?)\n\];", trip_text, re.S)
    tt_match = re.search(r"const TIMETABLES\s*=\s*\[(.*?)\n\];", trip_text, re.S)
    bk_ids = set(re.findall(r"\bid\s*:\s*['\"]?([A-Za-z0-9_-]+)['\"]?", bk_match.group(1))) if bk_match else set()
    tt_ids = set(re.findall(r"\bid\s*:\s*(\d+)", tt_match.group(1))) if tt_match else set()

    if bk_ids:
        ref_bks = set(re.findall(r"\bbk\s*:\s*['\"]?([A-Za-z0-9_-]+)['\"]?", trip_text.split("const BOOKINGS")[0]))
        bad_bks = sorted(ref_bks - bk_ids)
        if bad_bks:
            errors.append(f"Broken booking IDs in DAYS: {', '.join(bad_bks)}")
        else:
            notes.append(f"OK   Booking cross-links: {len(ref_bks)} referenced ID(s) valid")

    if tt_ids:
        ref_tts: set[str] = set()
        for m in re.finditer(r"\btt\s*:\s*\[([^\]]+)\]", trip_text):
            ref_tts.update(re.findall(r"\d+", m.group(1)))
        if maps_js.is_file():
            maps_text = maps_js.read_text(encoding="utf-8")
            for m in re.finditer(r"\"ttIds\"\s*:\s*\[([^\]]+)\]", maps_text):
                ref_tts.update(re.findall(r"\d+", m.group(1)))
        bad_tts = sorted(ref_tts - tt_ids, key=int)
        if bad_tts:
            errors.append(f"Broken timetable IDs referenced: {', '.join(bad_tts)}")
        else:
            notes.append(f"OK   Timetable cross-links: {len(ref_tts)} referenced ID(s) valid")


def check_no_native_dialogs(repo: Path, errors: list[str], notes: list[str]) -> None:
    app_js = repo / "app.js"
    if not app_js.is_file():
        return
    hits = []
    for lineno, line in enumerate(app_js.read_text(encoding="utf-8").splitlines(), start=1):
        stripped = line.strip()
        if stripped.startswith("//") or stripped.startswith("*"):
            continue
        if re.search(r"(?<![.\w$])(?:window\.)?(?:alert|confirm|prompt)\s*\(", stripped):
            hits.append(f"app.js:{lineno}")
    if hits:
        errors.append(f"Raw native dialog call(s) found (use in-app modal instead): {', '.join(hits[:5])}")
    else:
        notes.append("OK   No raw alert()/confirm()/prompt() calls in app.js")


def run_heuristic_audits(repo: Path, audits: list[str]) -> None:
    css_file = repo / "style.css"
    html_file = repo / "index.html"
    app_file = repo / "app.js"

    css_text = css_file.read_text(encoding="utf-8") if css_file.is_file() else ""
    html_text = html_file.read_text(encoding="utf-8") if html_file.is_file() else ""
    app_text = app_file.read_text(encoding="utf-8") if app_file.is_file() else ""
    combined_usage = html_text + "\n" + app_text

    # 1. Orphan CSS class candidates
    if css_text:
        cleaned_css = re.sub(r"/\*[\s\S]*?\*/", "", css_text)
        # Keep only selector headers before '{'
        selector_headers = re.findall(r"([^{};]+)\{", cleaned_css)
        classes: set[str] = set()
        for hdr in selector_headers:
            if hdr.strip().startswith("@"):
                continue
            for m in re.finditer(r"(?:^|[\s,>+~(:{\[])\.([a-zA-Z_-][a-zA-Z0-9_-]*)", hdr):
                classes.add(m.group(1))

        dynamic_exact = {
            "ev", "ta", "tb", "tc", "active", "open", "show", "done", "past",
            "now", "next", "flight", "transit", "sight", "food", "hotel",
            "event", "warn", "alt", "tip", "primary", "danger", "ghost",
            "pending-soft", "done-soft", "compact", "loading", "error", "empty",
            "view", "u-ic", "ic", "chip", "pill", "box", "btn",
        }
        dynamic_prefixes = ("is-", "has-", "on-", "v-")
        orphans = []
        for cls in sorted(classes):
            if cls in dynamic_exact or cls.startswith(dynamic_prefixes):
                continue
            if not re.search(rf"(?<![a-zA-Z0-9_-]){re.escape(cls)}(?![a-zA-Z0-9_-])", combined_usage):
                orphans.append(f".{cls}")
        if orphans:
            audits.append(f"Orphan CSS class candidate(s) in style.css (0 refs in index.html/app.js): {', '.join(orphans[:12])}")
        else:
            audits.append("CSS selector check: 0 orphan selectors found in style.css")

    # 2. Structural heading emojis (<h2>/<h3>)
    heading_hits = []
    for fname, txt in (("index.html", html_text), ("app.js", app_text)):
        for lineno, line in enumerate(txt.splitlines(), start=1):
            for hm in re.finditer(r"<h[23][^>]*>(.*?)</h[23]>", line):
                inner = re.sub(r"\$\{[^}]+\}|<[^>]+>", "", hm.group(1)).strip()
                if inner and EMOJI_CHAR_RE.match(inner):
                    heading_hits.append(f"{fname}:{lineno} ({inner[:24]})")
    if heading_hits:
        audits.append(f"Structural heading(s) starting with raw emoji: {', '.join(heading_hits[:10])}")
    else:
        audits.append("Heading icon check: 0 structural <h2>/<h3> headings start with raw emojis")

    # 3. Dark-mode coverage check on major floating/overlay selectors
    if css_text:
        floating_selectors = [".toast", ".sw-update-bar", ".modal-card", ".banner", ".font-popover"]
        missing_dark = []
        for sel in floating_selectors:
            if sel in css_text and not re.search(rf'\[data-theme="dark"\][^{{]*{re.escape(sel)}', css_text):
                # Exempt tokens-only containers that rely on semantic variables
                rule_m = re.search(rf'{re.escape(sel)}\s*\{{([^}}]+)\}}', css_text)
                body = re.sub(r"box-shadow\s*:[^;]+;?", "", rule_m.group(1)) if rule_m else ""
                if body and re.search(r"(?:background|color|border)[^;]*?(?:#[0-9a-fA-F]{3,8}|rgba?\()", body):
                    missing_dark.append(sel)
        if missing_dark:
            audits.append(f"Floating selector(s) with hardcoded color missing [data-theme=\"dark\"] override: {', '.join(missing_dark)}")
        else:
            audits.append("Dark-mode overlay check: floating/overlay surfaces covered")


def main() -> int:
    args = parse_args()
    repo = Path(args.repo_dir).resolve()
    if not repo.is_dir():
        sys.stderr.write(f"ERROR: Directory not found: {repo}\n")
        return 2

    errors: list[str] = []
    notes: list[str] = []

    check_version_sync(repo, errors, notes)
    check_js_syntax(repo, errors, notes)
    check_manifest(repo, errors, notes)
    check_maps_assets(repo, errors, notes)
    check_places_meals_and_parser(repo, errors, notes)
    check_cross_links(repo, errors, notes)
    check_no_native_dialogs(repo, errors, notes)

    print(f"=== Travel PWA Verification: {repo} ===")
    for n in notes:
        print(f"  {n}")
    for e in errors:
        print(f"  FAIL {e}")

    if args.audit:
        audits: list[str] = []
        run_heuristic_audits(repo, audits)
        for a in audits:
            print(f"  AUDIT {a}")

    print(f"Summary: {len(errors)} error(s), 0 warning(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
