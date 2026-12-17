/* 資料已移至 data/trip-data.js、data/places.js */

const PHRASES = [
  // 🚪 候位入座
  {cat:'seat', id:'party', zh:'我們共 6 位（大人 4 位、小孩 2 位），請問可以安排座位嗎？', ja:'全部で6名です（大人4名、子ども2名）。座れますか？', ro:'Zenbu de 6-mei desu (otona 4-mei, kodomo 2-mei). Suwaremasu ka?'},
  {cat:'seat', zh:'請問大約需要等多久？', ja:'どのくらい待ちますか？', ro:'Dono kurai machimasu ka?'},
  {cat:'seat', zh:'我們有預約，這是預約畫面', ja:'予約しています。こちらが予約画面です。', ro:'Yoyaku shite imasu. Kochira ga yoyaku gamen desu.'},
  {cat:'seat', id:'together', zh:'我們有 6 位，請問可以安排相鄰座位或併桌嗎？', ja:'6名なのですが、近くの席かテーブルをくっつけることはできますか？', ro:'6-mei nano desu ga, chikaku no seki ka teeburu wo kuttsukeru koto wa dekimasu ka?'},
  // 📋 點餐客製
  {cat:'order', zh:'請問有繁體中文或英文菜單嗎？', ja:'中国語（繁体字）か英語のメニューはありますか？', ro:'Chuugokugo (hantaiji) ka Eigo no menyuu wa arimasu ka?'},
  {cat:'order', zh:'我要點這個（指著菜單／圖片）', ja:'これをお願いします。', ro:'Kore wo onegaishimasu.'},
  {cat:'order', zh:'請問有推薦的招牌菜嗎？', ja:'おすすめはどれですか？', ro:'Osusume wa dore desu ka?'},
  {cat:'order', zh:'這道給小朋友吃的，請不要加辣／不要芥末', ja:'子ども用なので、辛くしないでください（わさび抜きでお願いします）。', ro:'Kodomo-you nanode, karaku shinaide kudasai (wasabi nuki de onegaishimasu).'},
  {cat:'order', zh:'請給我們分食小盤與兒童餐具（叉子／湯匙）', ja:'取り皿と子ども用の食器（フォーク・スプーン）をお願いします。', ro:'Torizara to kodomo-you no shokki (fooku / supuun) wo onegaishimasu.'},
  // 🍜 用餐中
  {cat:'dining', zh:'不好意思，請給我們開水（或熱茶）', ja:'すみません、お水（お茶）をいただけますか？', ro:'Sumimasen, omizu (ocha) wo itadakemasu ka?'},
  {cat:'dining', zh:'不好意思，我們想再加點', ja:'すみません、追加注文をお願いします。', ro:'Sumimasen, tsuika chuumon wo onegaishimasu.'},
  {cat:'dining', zh:'請問洗手間在哪裡？', ja:'お手洗いはどこですか？', ro:'Otearai wa doko desu ka?'},
  {cat:'dining', zh:'不好意思打翻了，可以請給我們紙巾或抹布嗎？', ja:'すみません、こぼしてしまいました。ペーパーか布巾をいただけますか？', ro:'Sumimasen, koboshite shimaimashita. Peepaa ka fukin wo itadakemasu ka?'},
  // 💳 結帳離開
  {cat:'pay', zh:'請幫我們結帳（全部一起結）', ja:'お会計をお願いします（一緒で）。', ro:'Okaikei wo onegaishimasu (issho de).'},
  {cat:'pay', zh:'請問可以刷信用卡或交通卡（Suica）嗎？', ja:'クレジットカードかSuicaは使えますか？', ro:'Kurejitto kaado ka Suica wa tsukaemasu ka?'},
  {cat:'pay', zh:'不好意思，請問這個可以打包外帶嗎？', ja:'すみません、これは持ち帰りできますか？', ro:'Sumimasen, kore wa mochikaeri dekimasu ka?'},
  {cat:'pay', zh:'非常好吃，謝謝款待！', ja:'とても美味しかったです。ごちそうさまでした！', ro:'Totemo oishikatta desu. Gochisousama deshita!'}
];

const HOTEL_PHRASES = [
  {zh:'我們要辦理入住／寄放行李，共 6 位（大人 4 位、小學生 2 位）', ja:'チェックイン（または荷物預け）をお願いします。大人4名、小学生2名です。', ro:'Chekku-in (mata wa nimotsu azuke) wo onegaishimasu. Otona 4-mei, shougakusei 2-mei desu.'},
  {zh:'我想把大行李用黑貓宅急便寄到河口湖的 Fuji View Hotel（指定 2/5 送達）', ja:'こちらのスーツケースをヤマト宅急便で河口湖の富士ビューホテルへ送りたいです（2月5日着指定）。', ro:'Kochira no suutsukeesu wo Yamato Takkyuubin de Kawaguchiko no Fuji Byuu Hoteru e okuritai desu (2-gatsu 5-ka chaku shitei).'},
  {zh:'我想把大行李用黑貓宅急便寄到上野的 &Here TOKYO UENO（指定 2/8 送達）', ja:'こちらのスーツケースをヤマト宅急便で東京の「&Here TOKYO UENO」へ送りたいです（2月8日着指定）。', ro:'Kochira no suutsukeesu wo Yamato Takkyuubin de Toukyou no &Here TOKYO UENO e okuritai desu (2-gatsu 8-ka chaku shitei).'},
  {zh:'請問週末的「河口湖冬花火」飯店有免費接駁車可以預約嗎？', ja:'週末の「河口湖冬花火」について、ホテルの無料送迎バスの予約はありますか？', ro:'Shuumatsu no Kawaguchiko Fuyu Hanabi ni tsuite, hoteru no muryou sougei basu no yoyaku wa arimasu ka?'},
  {zh:'請幫我們叫 2 台計程車到舊輕井澤銀座通（我們共 6 位）', ja:'旧軽井沢銀座通りまでタクシーを2台呼んでいただけますか？（6名です）', ro:'Kyuu-Karuizawa Ginza-doori made takushii wo 2-dai yonde itadakemasu ka? (6-mei desu)'},
  {zh:'不好意思，可以多給我們毛巾／枕頭嗎？', ja:'すみません、タオル（枕）を追加でいただけますか？', ro:'Sumimasen, taoru (makura) wo tsuika de itadakemasu ka?'},
  {zh:'請問早餐時間與退房時間是幾點？', ja:'朝食の時間とチェックアウトは何時ですか？', ro:'Choushoku no jikan to chekku-auto wa nanji desu ka?'},
  {zh:'我們要退房，退房後可以先寄放行李嗎？', ja:'チェックアウトをお願いします。荷物を預かっていただけますか？', ro:'Chekku-auto wo onegaishimasu. Nimotsu wo azukatte itadakemasu ka?'}
];

const GAS_PHRASES = [
  {zh:'請加滿普通汽油（Regular）', ja:'レギュラー満タンでお願いします。', ro:'Regyuraa mantan de onegaishimasu.'},
  {zh:'還車確認用，請給我加油收據', ja:'レンタカー返却用なので、領収書をお願いします。', ro:'Rentakaa henkyaku-you nanode, ryoushuusho wo onegaishimasu.'}
];

const TRANSIT_PHRASES = [
  {zh:'請問這班車（電車／巴士）有到這裡嗎？（指地點）', ja:'この電車（バス）はここに行きますか？', ro:'Kono densha (basu) wa koko ni ikimasu ka?'},
  {zh:'請問這個月台／巴士站牌怎麼走？', ja:'このホーム（バス乗り場）はどこですか？', ro:'Kono hoomu (basu noriba) wa doko desu ka?'},
  {zh:'不好意思，Suica 刷不過／進出站異常，請幫我處理', ja:'すみません、Suicaがエラーになりました。確認していただけますか？', ro:'Sumimasen, Suica ga eraa ni narimashita. Kakunin shite itadakemasu ka?'},
  {zh:'請問大型投幣置物櫃（Coin Locker）在哪裡？', ja:'大きいコインロッカーはどこですか？', ro:'Ookii koin rokkaa wa doko desu ka?'},
  {zh:'請問這張對號車票的車廂與座位在哪邊？', ja:'この指定席の号車と座席はどこですか？', ro:'Kono shiteiseki no gousha to zaseki wa doko desu ka?'},
  {zh:'請問下一班車是幾點？', ja:'次の電車（バス）は何時ですか？', ro:'Tsugi no densha (basu) wa nanji desu ka?'}
];

const DRIVE_PHRASES = [
  ...GAS_PHRASES,
  {zh:'【成田海關用】因日本租車需要，請幫我在護照上蓋登陸許可印章', ja:'レンタカー利用のため、パスポートに上陸許可の証印をお願いします。', ro:'Rentakaa riyou no tame, pasupooto ni jouriku kyoka no shouin wo onegaishimasu.'},
  {zh:'我有預約租車（預約號 99955308100），這是護照、駕照與日文譯本', ja:'レンタカーを予約しています（予約番号 99955308100）。パスポートと免許証・翻訳文です。', ro:'Rentakaa wo yoyaku shite imasu (yoyaku bangou 99955308100). Pasupooto to menkyoshou / honyakubun desu.'},
  {zh:'請確認這台 W3 車已配備雪胎（スタッドレス）與 ETC 卡', ja:'スタッドレスタイヤとETCカードが付いていますか？', ro:'Sutaddoresu taiya to ETC kaado ga tsuite imasu ka?'},
  {zh:'請問這台車是加普通汽油（Regular）嗎？油箱蓋怎麼開？', ja:'燃料はレギュラーですか？給油口の開け方を教えてください。', ro:'Nenryou wa regyuraa desu ka? Kyuuyukou no akekata wo oshiete kudasai.'},
  {zh:'不好意思，停車場繳費機不會操作，可以幫忙嗎？', ja:'すみません、駐車場の精算機の使い方が分かりません。手伝っていただけますか？', ro:'Sumimasen, chuushajou no seisanki no tsukaikata ga wakarimasen. Tetsudatte itadakemasu ka?'}
];

const SHOP_PHRASES = [
  {zh:'請問這裡可以辦理免稅（Tax-Free）嗎？', ja:'免税（タックスフリー）はできますか？', ro:'Menzei (Takkusu Furii) wa dekimasu ka?'},
  {zh:'請問這個有其他尺寸或顏色嗎？', ja:'これの別のサイズや色はありますか？', ro:'Kore no betsu no saizu ya iro wa arimasu ka?'},
  {zh:'請問這件可以試穿嗎？', ja:'これを試着してもいいですか？', ro:'Kore wo shichaku shitemo ii desu ka?'},
  {zh:'請給我一個購物袋（需要加購也沒關係）', ja:'袋をお願いします（有料でも大丈夫です）。', ro:'Fukuro wo onegaishimasu (yuuryou demo daijoubu desu).'},
  {zh:'請問這幾個可以幫我分開包裝嗎？', ja:'別々に包んでいただけますか？', ro:'Betsubetsu ni tsutsunde itadakemasu ka?'},
  {zh:'請問這個含稅是多少錢？', ja:'これは税込でいくらですか？', ro:'Kore wa zeikomi de ikura desu ka?'}
];

const HELP_PHRASES = [
  {zh:'小朋友（11歲／9歲）發燒或感冒，請問推薦哪款兒童常備藥？', ja:'子ども（11歳／9歳）が熱・風邪っぽいです。おすすめの子ども用の薬はありますか？', ro:'Kodomo (11-sai / 9-sai) ga netsu / kazeppoi desu. Osusume no kodomo-you no kusuri wa arimasu ka?'},
  {zh:'小朋友肚子不舒服，請問有兒童腸胃藥嗎？', ja:'子どもがお腹の調子が悪いです。子ども用の胃腸薬はありますか？', ro:'Kodomo ga onaka no choushi ga warui desu. Kodomo-you no ichouyaku wa arimasu ka?'},
  {zh:'不好意思，我們有東西遺失了（手機／外套／手套）', ja:'すみません、忘れ物をしてしまいました（スマホ／上着／手袋）。', ro:'Sumimasen, wasuremono wo shite shimaimashita (sumaho / uwagi / tebukuro).'},
  {zh:'不好意思，可以麻煩您幫我們拍一張全家福合照嗎？', ja:'すみません、家族写真を撮っていただけますか？', ro:'Sumimasen, kazoku shashin wo totte itadakemasu ka?'},
  {zh:'請問這裡可以拍照嗎？', ja:'ここで写真を撮ってもいいですか？', ro:'Koko de shashin wo tottemo ii desu ka?'}
];

const ALL_PHRASES = [
  ...PHRASES.map(p => ({...p, scene:'food', sceneLabel:'🍽️ 餐廳'})),
  ...HOTEL_PHRASES.map(p => ({...p, scene:'hotel', sceneLabel:'🏨 飯店'})),
  ...TRANSIT_PHRASES.map(p => ({...p, scene:'transit', sceneLabel:'🚆 交通'})),
  ...DRIVE_PHRASES.map(p => ({...p, scene:'drive', sceneLabel:'🚗 自駕'})),
  ...SHOP_PHRASES.map(p => ({...p, scene:'shop', sceneLabel:'🛍️ 購物'})),
  ...HELP_PHRASES.map(p => ({...p, scene:'help', sceneLabel:'🆘 求助'}))
];

/* =========================================================
   全域設定與工具函式
   ========================================================= */
const APP_CONFIG = {
  version: 'v77',
  storagePrefix: 'kanto27_',
  tripStart: [2027, 2, 1],
  defaultRate: 0.215,
  defaultMembers: ['全','言','甫','君','睿','曄'],
  firebase: { projectId: 'springtrip-64841', apiKey: '' }
};
const APP_VERSION = APP_CONFIG.version;
const MAP_CACHE_NAME = 'kanto-trip-maps-v1';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mapUrl = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const FMT_INT = new Intl.NumberFormat('zh-TW');
const FMT_RATE_DATE = new Intl.DateTimeFormat('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' });
const debounce = (fn, ms = 120) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
function bindSearchInput(el, fn, ms = 120){
  if (!el) return;
  let composing = false, timer = null;
  const run = e => { clearTimeout(timer); timer = setTimeout(() => fn(e), ms); };
  el.addEventListener('compositionstart', () => { composing = true; clearTimeout(timer); });
  el.addEventListener('compositionend', e => { composing = false; clearTimeout(timer); fn(e); });
  el.addEventListener('input', e => { if (!composing && !e.isComposing) run(e); });
}
function flashHighlight(el, ms = 2200){
  if (!el) return;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  el.classList.add('is-highlighted');
  clearTimeout(el._hlTimer);
  el._hlTimer = setTimeout(() => el.classList.remove('is-highlighted'), ms);
}
function emptyStateHtml({ icon = 'search', message, actionId = '', actionLabel = '' }){
  return `<div class="empty-state">${uiIcon(icon)}<p>${esc(message)}</p>${actionId ? `<button type="button" class="btn btn-sm" id="${esc(actionId)}">${uiIcon('refresh')}<span>${esc(actionLabel)}</span></button>` : ''}</div>`;
}

const UI_ICONS = {
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14M10 11v6M14 11v6"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 19h16"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5M4 19h16"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.3-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/></svg>',
  external: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 14L20 4M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></svg>',
  filter: '<svg viewBox="0 0 24 24"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  taxi: '<svg viewBox="0 0 24 24"><path d="M5 17h14M6 17l1.5-6.5A2 2 0 0 1 9.4 9h5.2a2 2 0 0 1 1.9 1.5L18 17M4 13h16v4H4zM9 9V6.5h6V9M7.5 17v2M16.5 17v2"/></svg>',
  route: '<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H14a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h5.5"/></svg>',
  print: '<svg viewBox="0 0 24 24"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg>',
  share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.5M8.2 13.2l7.6 4.5"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M6.5 19h11a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.7 8.4 4 4 0 0 0 6.5 19z"/></svg>',
  users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14a4.5 4.5 0 0 1 4 4.5"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  install: '<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10 18h4"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><path d="M4 7h4M12 7h8M4 12h10M18 12h2M4 17h6M14 17h6"/><circle cx="10" cy="7" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="12" cy="17" r="2"/></svg>',
  ban: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M6 4h12v16l-6-4-6 4V4z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  ticket: '<svg viewBox="0 0 24 24"><path d="M3.5 8.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v1.8a2 2 0 0 0 0 3.4v1.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-1.8a2 2 0 0 0 0-3.4z"/><path d="M14.5 6.5v11" stroke-dasharray="2 2"/></svg>',
  locate: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  fuel: '<svg viewBox="0 0 24 24"><path d="M4 20V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v15M3 20h13M7 7h5v4H7zM15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0v-6l-2-2"/></svg>',
  tablet: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M11 17.5h2"/></svg>',
  volume: '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  food: '<svg viewBox="0 0 24 24"><path d="M7 3v7a2.5 2.5 0 0 0 2.5 2.5H10V21M10 3v6M7 6h3M16.5 3v18M16.5 3c2 1.2 2.5 4.2 2.5 7.5h-2.5"/></svg>',
  hotel: '<svg viewBox="0 0 24 24"><path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8M3 16h18M7 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/></svg>',
  transit: '<svg viewBox="0 0 24 24"><rect x="5" y="3.5" width="14" height="13.5" rx="3"/><path d="M5 11h14M9 14.2h.01M15 14.2h.01M8 17l-2 3.5M16 17l2 3.5M7 20h10"/></svg>',
  car: '<svg viewBox="0 0 24 24"><path d="M5 17h14M6 17l1.5-6a2 2 0 0 1 1.9-1.5h5.2a2 2 0 0 1 1.9 1.5L18 17M4 13h16v4H4zM7 17v2M17 17v2"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16h.01"/></svg>',
  warn: '<svg viewBox="0 0 24 24"><path d="M12 4L3 20h18L12 4z"/><path d="M12 10v4.5M12 17.5h.01"/></svg>',
  chevDown: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  chevRight: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  backpack: '<svg viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="14" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2M9 12h6M9 16h6"/></svg>',
  mapFold: '<svg viewBox="0 0 24 24"><path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>',
  bolt: '<svg viewBox="0 0 24 24"><path d="M13 2L4.5 13.5h6.5L10 22l9.5-12H13V2z"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  card: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/></svg>',
  plane: '<svg viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg>',
  bus: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="13" rx="3"/><path d="M4 11h16M8.5 14h.01M15.5 14h.01M7 17v2.5M17 17v2.5"/></svg>',
  building: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7.5h1M14 7.5h1M9 11.5h1M14 11.5h1M9 15.5h6v5.5"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 2.5c2 3 4.5 5 4.5 8.5a4.5 4.5 0 0 1-9 0c0-1.8.8-3.4 2-4.6 0 1.4.8 2.2 1.5 2.6-.2-2 .2-4.5 1-6.5z"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z"/></svg>',
  camera: '<svg viewBox="0 0 24 24"><path d="M4 7.5h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z"/><path d="M18 11l4-2.5v7L18 13"/></svg>',
  mountain: '<svg viewBox="0 0 24 24"><path d="M3 19l6.5-11 4 6.5 2.5-3.5L21 19H3z"/><path d="M8.5 11.5l1.5 1 1.5-1"/></svg>',
  snow: '<svg viewBox="0 0 24 24"><path d="M12 2.5v19M4.5 6.8l15 10.4M19.5 6.8l-15 10.4"/></svg>'
};
const MAP_CAT_UI_ICONS = {
  '車站構內': 'transit',
  '景點導覽': 'mapFold',
  '樓層停車': 'building',
  '巴士時刻': 'bus'
};
const uiIcon = name => UI_ICONS[name] ? `<span class="u-ic" aria-hidden="true">${UI_ICONS[name]}</span>` : '';

const DAY_REGIONS = ['TYO','KMK','KRZ','KRZ','FJI','FJI','FJI','TYO','KWG','NRT'];
const REGION_SILHOUETTES = {
  TYO: `<svg viewBox="0 0 160 76" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M10 68h140" stroke-width="1.4" opacity="0.5"/><path d="M16 68v-9h11v9M29 68v-13h10v13M42 68v-8h13v8M104 68v-8h12v8M119 68v-12h11v12M133 68v-7h10v7" fill="currentColor" fill-opacity="0.14" stroke-width="1.1" opacity="0.35"/><path d="M22 71.8h32M106 71.8h32" stroke-width="1.1" opacity="0.32"/><path d="M68.5 68C72.8 57 75.5 46 76.6 35.5M91.5 68C87.2 57 84.5 46 83.4 35.5" stroke-width="1.8"/><path d="M74.5 68C76.4 60 78 55 80 54c2 1 3.6 6 5.5 14" stroke-width="1.3" opacity="0.78"/><path d="M71.5 61l14.3-7M88.5 61l-14.3-7M73.5 54l11.5-6.5M86.5 54L75 47.5M75 47.5l9-6M85 47.5l-9-6M76 41.5l7.4-6M84 41.5l-7.4-6M80 35.5V54" stroke-width="0.9" opacity="0.62"/><path d="M76.6 35.5l-4.1-2.1h15l-4.1 2.1z" fill="currentColor" fill-opacity="0.78" stroke-width="1.1"/><rect x="72.2" y="29.8" width="15.6" height="3.6" rx="0.6" fill="currentColor" fill-opacity="0.22" stroke-width="1.5"/><path d="M75.8 29.8v3.6M80 29.8v3.6M84.2 29.8v3.6" stroke-width="0.9" opacity="0.75"/><path d="M73.5 29.8l3.9-1.5h5.2l3.9 1.5z" fill="currentColor" fill-opacity="0.68" stroke-width="1.1"/><path d="M77.4 28.3L77.8 23.2h4.4l.4 5.1z" fill="currentColor" fill-opacity="0.24" stroke-width="1.4"/><path d="M77.6 25.8h4.8" stroke-width="0.85" opacity="0.65"/><rect x="74.8" y="20" width="10.4" height="3.2" rx="0.5" fill="currentColor" fill-opacity="0.3" stroke-width="1.4"/><path d="M74.4 20h11.2" stroke-width="1.4"/><path d="M76 20l2.3-1.8h3.4L84 20z" fill="currentColor" fill-opacity="0.72" stroke-width="1.1"/><path d="M78.6 18.2v-4h2.8v4" fill="currentColor" fill-opacity="0.35" stroke-width="1.25"/><path d="M79.2 14.2V9.5h1.6v4.7" fill="currentColor" fill-opacity="0.45" stroke-width="1.15"/><path d="M78.4 14.2h3.2M78.9 9.5h2.2M80 9.5V4" stroke-width="1.35"/></svg>`,
  KMK: `<svg viewBox="0 0 160 76" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M10 66h140" stroke-width="1.4" opacity="0.55"/><path d="M22 70h44M92 70.5h42M54 73.5h32" stroke-width="1.1" opacity="0.34"/><path d="M12 62h38M12 60.4h38" stroke-width="1.1" opacity="0.65"/><path d="M19 62v4M27 62v4M35 62v4M43 62v4" stroke-width="1.1" opacity="0.55"/><path d="M46 66c8-3 14-10 22-14.5 7-3.5 14-4.2 24-4.2 9 0 15 1.2 21 4.2 7 3.8 11 9.5 19 14.5Z" fill="currentColor" fill-opacity="0.18" stroke-width="1.5"/><rect x="89.6" y="22" width="4.8" height="25.3" fill="currentColor" fill-opacity="0.28" stroke-width="1.2"/><path d="M87 47.3L80 22M97 47.3L104 22" stroke-width="1.7"/><path d="M85.2 40.5h13.6M82.8 31.5h18.4" stroke-width="1" opacity="0.72"/><path d="M87 47.3L94.4 40.5M97 47.3L89.6 40.5M85.2 40.5L94.4 31.5M98.8 40.5L89.6 31.5M82.8 31.5L89.6 22M101.2 31.5L94.4 22" stroke-width="0.9" opacity="0.62"/><rect x="79.5" y="17.8" width="25" height="4.2" rx="0.8" fill="currentColor" fill-opacity="0.24" stroke-width="1.5"/><path d="M84 17.8V22M88 17.8V22M96 17.8V22M100 17.8V22" stroke-width="0.9" opacity="0.75"/><path d="M78 17.8h28M78.5 15.6h27M78.5 15.6v2.2M105.5 15.6v2.2" stroke-width="1.4"/><rect x="89.5" y="10.8" width="5" height="4.8" rx="0.8" fill="currentColor" fill-opacity="0.55" stroke-width="1.3"/><path d="M89.5 11.4c1.6-1 3.4-1 5 0M92 5.2v5.3" stroke-width="1.4"/><path d="M83.5 13h3M97.5 13h3" stroke-width="1.15" opacity="0.6"/></svg>`,
  KRZ: `<svg viewBox="0 0 160 76" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M10 67h140" stroke-width="1.4" opacity="0.5"/><g opacity="0.52" stroke-width="1.25"><path d="M21 67V18M15 28c2.2-1 4.2-2.6 6-5 1.8 2.4 3.8 4 6 5M13.5 37c3-1.2 5.4-3.1 7.5-5.6 2.1 2.5 4.5 4.4 7.5 5.6M12.5 46c3.4-1.3 6.2-3.4 8.5-6 2.3 2.6 5.1 4.7 8.5 6M12 55c3.8-1.3 6.6-3.3 9-5.8 2.4 2.5 5.2 4.5 9 5.8"/><path d="M35 67V30M30.5 39c1.8-.9 3.3-2.2 4.5-4.2 1.2 2 2.7 3.3 4.5 4.2M29.5 47.5c2.2-1 4-2.5 5.5-4.6 1.5 2.1 3.3 3.6 5.5 4.6M29 56c2.5-1 4.4-2.6 6-4.8 1.6 2.2 3.5 3.8 6 4.8"/><path d="M126 67V28M121 37c2-.9 3.6-2.3 5-4.4 1.4 2.1 3 3.5 5 4.4M120 46c2.4-1.1 4.4-2.7 6-4.8 1.6 2.1 3.6 3.7 6 4.8M119.5 55c2.7-1.1 4.8-2.8 6.5-5 1.7 2.2 3.8 3.9 6.5 5"/><path d="M140 67V21M134 31c2.2-1 4.2-2.6 6-4.8 1.8 2.2 3.8 3.8 6 4.8M132.5 40c3-1.2 5.4-3.1 7.5-5.5 2.1 2.4 4.5 4.3 7.5 5.5M131.5 49.5c3.4-1.3 6.2-3.3 8.5-5.8 2.3 2.5 5.1 4.5 8.5 5.8M131 58c3.6-1.2 6.5-3.1 9-5.4 2.5 2.3 5.4 4.2 9 5.4"/></g><path d="M44 59h9v8h-9zM107 59h9v8h-9z" fill="currentColor" fill-opacity="0.22" stroke-width="1.2"/><path d="M80 15L49 58.5V67h62v-8.5Z" fill="currentColor" fill-opacity="0.16" stroke="none"/><path d="M45 60L80 13.5L115 60" stroke-width="2.1"/><path d="M50 58.5L80 17.5L110 58.5" stroke-width="1.2" opacity="0.72"/><path d="M52 59v8M108 59v8" stroke-width="1.4"/><path d="M80 5.5v8M77.2 8.8h5.6" stroke-width="1.5"/><path d="M80 24.5L69.5 39h21Z" fill="currentColor" fill-opacity="0.24" stroke-width="1.35"/><path d="M76 31.5V39M80 25V39M84 31.5V39" stroke-width="0.95" opacity="0.72"/><path d="M61.5 44.5h37M63 46.8h34" stroke-width="1.45"/><rect x="73.5" y="46.8" width="13" height="20.2" fill="currentColor" fill-opacity="0.32" stroke-width="1.35"/><path d="M80 46.8V67" stroke-width="1.15"/></svg>`,
  FJI: `<svg viewBox="0 0 160 76" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M8 45h144" stroke-width="1.2" opacity="0.48"/><path d="M13 45C32.4 44.3 45.9 37.3 56.4 26.9Q61 24.5 64 29.2Q67.5 31.8 71 26.5Q75.5 23.5 79.5 29.8Q84.5 32.5 89 26.2Q94 23.8 97.5 28.5Q100.5 29.5 103.6 26.8C114.1 37.3 127.6 44.3 147 45Z" fill="currentColor" fill-opacity="0.72" stroke="none"/><path d="M13 45C40 44 55.5 31 67.5 13.4L77 14.5L88 11.4L92.5 13C104.5 31 120 44 147 45" stroke-width="1.75"/><path d="M56.4 26.9Q61 24.5 64 29.2Q67.5 31.8 71 26.5Q75.5 23.5 79.5 29.8Q84.5 32.5 89 26.2Q94 23.8 97.5 28.5Q100.5 29.5 103.6 26.8" stroke-width="1.15" opacity="0.82"/><path d="M72 16l-2.5 6M86 13.5l2 8" stroke-width="0.95" opacity="0.28"/><path d="M13 45C40 45.7 55.5 55.1 67.5 67.8L77 67L88 69.2L92.5 68C104.5 55.1 120 45.7 147 45" stroke-width="1.2" opacity="0.34"/><path d="M36 48.5h88M48 52.5h64M56 56.5h48M63 60.5h34M69 64.5h22" stroke-width="1.1" opacity="0.28"/></svg>`,
  KWG: `<svg viewBox="0 0 160 76" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M10 68h140" stroke-width="1.4" opacity="0.5"/><g opacity="0.45"><path d="M18 48h34v20H18zM108 46h34v22h-34z" fill="currentColor" fill-opacity="0.16" stroke-width="1.15"/><path d="M15 48l9-10h26l4 10zM106 46l6-10h26l7 10z" fill="currentColor" fill-opacity="0.34" stroke-width="1.2"/><path d="M23 36.4h28M23 36.4v1.6M51 36.4v1.6M111 34.4h28M111 34.4v1.6M139 34.4v1.6" stroke-width="1.45"/><path d="M15 58l5-3h32l3 3M105 57l4-3h33l4 3" stroke-width="1.1"/></g><path d="M69 51.5v16.5M91 51.5v16.5" stroke-width="1.5"/><path d="M69 51.5h6.5V68H69zM84.5 51.5H91V68h-6.5z" fill="currentColor" fill-opacity="0.28" stroke-width="1"/><path d="M75.5 55.5h9" stroke-width="1.2"/><path d="M69.5 46l-7 5.5h35l-7-5.5z" fill="currentColor" fill-opacity="0.78" stroke-width="1.25"/><rect x="70.5" y="34.2" width="19" height="11.8" fill="currentColor" fill-opacity="0.18" stroke-width="1.45"/><rect x="78.5" y="37.8" width="3" height="4.2" fill="currentColor" fill-opacity="0.45" stroke-width="0.9"/><path d="M70.5 29.2l-5.5 5h30l-5.5-5z" fill="currentColor" fill-opacity="0.78" stroke-width="1.25"/><path d="M71.8 18.2v11M88.2 18.2v11M71.8 20.4h16.4" stroke-width="1.45"/><path d="M69 27.2h22M69 29.2h22M71.8 27.2v2M76 27.2v2M80 27.2v2M84 27.2v2M88.2 27.2v2" stroke-width="1.15"/><path d="M80 18.2v2.4M77.2 25.4c0-3.2 1.1-4.8 2.8-4.8s2.8 1.6 2.8 4.8Z" fill="currentColor" fill-opacity="0.86" stroke-width="1.1"/><path d="M72.5 10Q68.5 15 62.5 18.2h35Q91.5 15 87.5 10Z" fill="currentColor" fill-opacity="0.84" stroke-width="1.35"/><path d="M71.3 9.1l1.2.9h15l1.2-.9" stroke-width="1.5"/></svg>`,
  NRT: `<svg viewBox="0 0 160 76" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M10 68h140" stroke-width="1.4" opacity="0.5"/><path d="M13 68v-8h26v8M53 68v-8h29v8M20 60v-3h14v3M58 60v-3h18v3" fill="currentColor" fill-opacity="0.18" stroke-width="1.1" opacity="0.34"/><path d="M41.5 68L43.2 35.5h5.6L50.5 68Z" fill="currentColor" fill-opacity="0.64" stroke-width="1.25"/><path d="M42 35.5l-2.5-3h13l-2.5 3z" fill="currentColor" fill-opacity="0.8" stroke-width="1.15"/><path d="M39.5 32.5L37.5 26.8h17l-2 5.7Z" fill="currentColor" fill-opacity="0.2" stroke-width="1.4"/><path d="M42.8 26.8l.5 5.7M46 26.8v5.7M49.2 26.8l-.5 5.7" stroke-width="0.9" opacity="0.72"/><path d="M36.5 26.8l1.7-1.8h15.6l1.7 1.8Z" fill="currentColor" fill-opacity="0.82" stroke-width="1.2"/><path d="M43.5 25c0-2.4 5-2.4 5 0M46 18v4.6" stroke-width="1.25"/><path d="M68 62Q90 54 102 36" stroke-width="1.4" stroke-dasharray="3.2 3.5" opacity="0.54"/><g transform="translate(119 22) rotate(-24)"><path d="M-19.5.3L-18-1.4l28-1C16-2.4 19.5-1 20.8.4c-1.3 1.4-4.8 2-10.8 2L-18 1.3Z" fill="currentColor" stroke-width="1.05"/><path d="M-11.5-1.4L-17-9.8h-3.4l3 8.5Z" fill="currentColor" stroke-width="1"/><path d="M3-1.8L-4.5-8.5h-2.7l5.2 6.7Z" fill="currentColor" fill-opacity="0.7" stroke-width="0.9"/><path d="M5.5 1.1L-5.5 10.6h-3l7.3-9Z" fill="currentColor" stroke-width="1"/><rect x="0.8" y="3.3" width="4.2" height="2" rx="0.7" fill="currentColor" stroke="none"/><path d="M-15.5 1l-4 3.2h-1.6l2.9-3.2Z" fill="currentColor" stroke-width="0.9"/></g></svg>`
};
function setRegion(dayIdx){
  document.documentElement.dataset.region = DAY_REGIONS[dayIdx] || 'TYO';
}

function updateFadeEl(el){
  if (!el) return;
  const hasMore = el.scrollWidth > el.clientWidth + 3 && el.scrollLeft < (el.scrollWidth - el.clientWidth - 3);
  el.classList.toggle('has-fade-r', hasMore);
}
const HSCROLL_FADE_SEL = '.filters.hscroll, .daypicker, .day-maps-chips.hscroll, .mv-tabs, .dayhead-quick.hscroll';
function syncHScrollFades(root = document){
  const scope = root || document;
  const list = [...scope.querySelectorAll(HSCROLL_FADE_SEL)];
  if (scope !== document && scope.matches?.(HSCROLL_FADE_SEL)) list.unshift(scope);
  list.forEach(el => {
    if (!el.dataset.fadeBound) {
      el.dataset.fadeBound = '1';
      el.addEventListener('scroll', () => updateFadeEl(el), {passive:true});
    }
    updateFadeEl(el);
  });
}

const store = (() => {
  const rawCache = new Map();
  return {
    get(k, d){
      try {
        let raw = rawCache.get(k);
        if (raw === undefined) {
          raw = localStorage.getItem(APP_CONFIG.storagePrefix + k);
          rawCache.set(k, raw);
        }
        return raw === null ? d : JSON.parse(raw);
      } catch(e) { return d; }
    },
    set(k, v){
      try {
        const raw = JSON.stringify(v);
        rawCache.set(k, raw);
        localStorage.setItem(APP_CONFIG.storagePrefix + k, raw);
      } catch(e) {}
    }
  };
})();

const modalRegistry = new Map();
const modalStack = [];
let suppressNextPop = 0;
const FOCUSABLE_SEL = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

function getFocusable(root){
  return [...root.querySelectorAll(FOCUSABLE_SEL)].filter(el => {
    if (el.closest('[hidden]')) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && el.offsetParent !== null;
  });
}

function openModal(modalSel, opts = {}){
  const m = typeof modalSel === 'string' ? $(modalSel) : modalSel;
  if (!m) return;
  const wasEmpty = modalStack.length === 0;
  let pushedHistory = false;
  if (!opts.skipHistory) {
    const curView = getActiveView();
    const curHash = location.hash || ('#' + curView + (curView === 'day' ? '-' + (state.day + 1) : ''));
    const modalState = { modal: m.id, view: curView, day: state.day };
    if (wasEmpty && history.state?.modal) history.replaceState(modalState, '', curHash);
    else history.pushState(modalState, '', curHash);
    pushedHistory = true;
  }
  const existingIdx = modalStack.findIndex(x => x.el === m);
  if (existingIdx >= 0) modalStack.splice(existingIdx, 1);
  const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const reg = modalRegistry.get(m) || {};
  m.classList.add('open');
  modalStack.push({ el: m, prevFocus, onClose: opts.onClose || reg.onClose || null, pushedHistory });
  document.body.classList.add('modal-open');

  requestAnimationFrame(() => {
    const canAutoFocus = opts.autoFocusSel && (!opts.desktopOnlyFocus || window.innerWidth >= 700);
    const target = canAutoFocus ? $(opts.autoFocusSel) : null;
    if (target) {
      target.focus();
      if (opts.selectText && typeof target.select === 'function') target.select();
    } else {
      const card = m.querySelector('.modal-card') || m;
      const list = getFocusable(card);
      if (list.length) list[0].focus();
      else { card.setAttribute('tabindex', '-1'); card.focus(); }
    }
  });
}

function closeModal(modalSel, opts = {}){
  const m = typeof modalSel === 'string' ? $(modalSel) : modalSel;
  if (!m) return;
  const reg = modalRegistry.get(m) || {};
  if (m.classList.contains('open') && !opts.force && !opts.fromPop && typeof reg.beforeClose === 'function' && reg.beforeClose(m) === false) return;
  const idx = modalStack.findIndex(x => x.el === m);
  const entry = idx >= 0 ? modalStack.splice(idx, 1)[0] : null;
  m.classList.remove('open');
  if (m.classList.contains('sheet-wrap')){
    m.style.height = ''; m.style.top = ''; m.style.bottom = '';
    const card = m.querySelector('.sheet-card, .exp-modal-card');
    if (card) card.style.maxHeight = '';
  }
  if (modalStack.length === 0) document.body.classList.remove('modal-open');
  const cb = entry?.onClose || reg.onClose;
  if (cb) cb();
  const prev = entry?.prevFocus;
  if (prev && prev.isConnected) {
    try { prev.focus(); } catch(e) {}
  }
  if (entry?.pushedHistory && !opts.fromPop && !opts.keepHistory && history.state?.modal === m.id) {
    suppressNextPop++;
    history.back();
  }
}

function bindModal(modalSel, closeSel, onClose, beforeClose){
  const m = $(modalSel);
  if (!m) return;
  modalRegistry.set(m, { onClose: onClose || null, beforeClose: beforeClose || null });
  if (closeSel) $(closeSel)?.addEventListener('click', () => closeModal(m));
  m.addEventListener('click', e => { if (e.target === m) closeModal(m); });
}

document.addEventListener('keydown', e => {
  if (!modalStack.length) return;
  const top = modalStack[modalStack.length - 1];
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal(top.el);
    return;
  }
  if (e.key === 'Tab') {
    const card = top.el.querySelector('.modal-card') || top.el;
    const list = getFocusable(card);
    if (!list.length) { e.preventDefault(); return; }
    const first = list[0], last = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === first || !card.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !card.contains(document.activeElement))) {
      e.preventDefault();
      first.focus();
    }
  }
});

let activeDialogResolve = null;
function finishDialog(val){
  const res = activeDialogResolve;
  activeDialogResolve = null;
  if (res) res(val);
}
bindModal('#dialogModal', '#closeDialogBtn', () => finishDialog(null));

function openConfirmDialog({ title = '確認操作', message = '', confirmText = '確認', cancelText = '取消', danger = false }){
  return new Promise(resolve => {
    finishDialog(false);
    activeDialogResolve = val => resolve(!!val);
    $('#dialogTitle').textContent = title;
    $('#dialogBody').innerHTML = `
      <p class="dialog-msg">${esc(message)}</p>
      <div class="dialog-actions">
        <button type="button" class="btn" id="dlgCancelBtn">${esc(cancelText)}</button>
        <button type="button" class="btn ${danger ? 'danger' : 'primary'}" id="dlgConfirmBtn">${esc(confirmText)}</button>
      </div>`;
    $('#dlgCancelBtn').onclick = () => { finishDialog(false); closeModal('#dialogModal'); };
    $('#dlgConfirmBtn').onclick = () => { finishDialog(true); closeModal('#dialogModal'); };
    openModal('#dialogModal', { autoFocusSel: danger ? '#dlgCancelBtn' : '#dlgConfirmBtn' });
  });
}

function openChoiceDialog({ title = '請選擇', message = '', choices = [] }){
  return new Promise(resolve => {
    finishDialog(null);
    activeDialogResolve = resolve;
    $('#dialogTitle').textContent = title;
    $('#dialogBody').innerHTML = `
      <p class="dialog-msg">${esc(message)}</p>
      <div class="dialog-actions stack">
        ${choices.map((c, idx) => `<button type="button" class="btn ${c.primary ? 'primary' : c.danger ? 'danger' : ''}" data-choice="${idx}">${esc(c.label)}</button>`).join('')}
        <button type="button" class="btn" id="dlgCancelBtn">取消</button>
      </div>`;
    $('#dialogBody').querySelectorAll('[data-choice]').forEach(b => {
      b.onclick = () => {
        const choice = choices[+b.dataset.choice];
        const chosen = choice?.value ?? null;
        finishDialog(chosen);
        closeModal('#dialogModal', choice?.keepHistory ? { keepHistory: true } : {});
      };
    });
    $('#dlgCancelBtn').onclick = () => { finishDialog(null); closeModal('#dialogModal'); };
    openModal('#dialogModal');
  });
}

function getExpAdults(members){
  const list = Array.isArray(members) ? members : EXP.members();
  const saved = store.get('exp_adults', null);
  if (Array.isArray(saved)) return list.filter(name => saved.includes(name));
  const defaults = APP_CONFIG.defaultMembers.slice(0, 4);
  const matched = list.filter(name => defaults.includes(name));
  return matched.length ? matched : list.slice(0, Math.min(4, list.length));
}

function openMembersDialog(currentMembers){
  return new Promise(resolve => {
    finishDialog(null);
    activeDialogResolve = resolve;
    let list = currentMembers.slice();
    let adultSet = new Set(getExpAdults(list));
    $('#dialogTitle').innerHTML = `${uiIcon('users')}<span>管理記帳成員</span>`;
    const renderBody = () => {
      $('#dialogBody').innerHTML = `
        <p class="dialog-msg member-dialog-msg">新增或移除分帳成員，也可點身分切換大人／小孩（影響快速分帳「大人 N 位」）。</p>
        <div class="member-tags" id="dlgMemberTags">
          ${list.map((name, idx) => {
            const isAdult = adultSet.has(name);
            return `<span class="member-tag"><span>${esc(name)}</span><button type="button" class="member-role-btn" data-role="${idx}" aria-pressed="${isAdult}" aria-label="${esc(name)}：${isAdult ? '大人' : '小孩'}，點擊切換" title="點擊切換大人／小孩">${isAdult ? '大人' : '小孩'}</button><button type="button" data-rm="${idx}" aria-label="移除 ${esc(name)}">${uiIcon('close')}</button></span>`;
          }).join('') || '<span class="member-empty-hint">尚未加入成員</span>'}
        </div>
        <div class="member-add-row">
          <label class="sr-only" for="dlgNewMemberInp">新增成員名稱</label>
          <input id="dlgNewMemberInp" type="text" placeholder="輸入新成員名稱（例：小明）…" autocomplete="off">
          <button type="button" class="btn primary btn-sm" id="dlgAddMemberBtn">${uiIcon('plus')}<span>新增</span></button>
        </div>
        <div class="member-foot-row">
          <button type="button" class="btn btn-sm" id="dlgResetMembersBtn">${uiIcon('undo')}<span>重設預設 6 人</span></button>
          <div class="member-foot-acts">
            <button type="button" class="btn btn-sm" id="dlgCancelBtn">取消</button>
            <button type="button" class="btn primary btn-sm" id="dlgSaveMembersBtn">${uiIcon('check')}<span>儲存名單</span></button>
          </div>
        </div>`;
      const addOne = () => {
        const inp = $('#dlgNewMemberInp');
        const v = (inp?.value || '').trim();
        if (!v) return;
        const parts = v.split(/[,，]/).map(s => s.trim()).filter(Boolean);
        parts.forEach(p => { if (!list.includes(p)) { list.push(p); adultSet.add(p); } });
        renderBody();
        if (window.innerWidth >= 700) $('#dlgNewMemberInp')?.focus();
      };
      $('#dlgAddMemberBtn').onclick = addOne;
      $('#dlgNewMemberInp').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addOne(); } };
      $('#dlgMemberTags').querySelectorAll('[data-role]').forEach(b => {
        b.onclick = () => {
          const name = list[+b.dataset.role];
          if (!name) return;
          if (adultSet.has(name)) adultSet.delete(name);
          else adultSet.add(name);
          renderBody();
        };
      });
      $('#dlgMemberTags').querySelectorAll('[data-rm]').forEach(b => {
        b.onclick = () => {
          if (list.length <= 1) { showToast('至少需保留 1 位成員'); return; }
          const removed = list.splice(+b.dataset.rm, 1)[0];
          if (removed) adultSet.delete(removed);
          renderBody();
        };
      });
      $('#dlgResetMembersBtn').onclick = () => {
        list = APP_CONFIG.defaultMembers.slice();
        adultSet = new Set(APP_CONFIG.defaultMembers.slice(0, 4));
        renderBody();
      };
      $('#dlgCancelBtn').onclick = () => { finishDialog(null); closeModal('#dialogModal'); };
      $('#dlgSaveMembersBtn').onclick = () => {
        const pending = ($('#dlgNewMemberInp')?.value || '').trim();
        if (pending) pending.split(/[,，]/).map(s => s.trim()).filter(Boolean).forEach(p => { if (!list.includes(p)) { list.push(p); adultSet.add(p); } });
        if (!list.length) { showToast('至少需保留 1 位成員'); return; }
        store.set('exp_adults', list.filter(name => adultSet.has(name)));
        finishDialog(list);
        closeModal('#dialogModal');
      };
    };
    renderBody();
    openModal('#dialogModal', { autoFocusSel: '#dlgNewMemberInp', desktopOnlyFocus: true });
  });
}

const TYPES = {
  flight:{label:'航班', ic:'✈️'}, transit:{label:'交通', ic:'🚆'}, sight:{label:'景點', ic:'📍'},
  food:{label:'餐食', ic:'🍽️'}, hotel:{label:'住宿/行李', ic:'🏨'}, event:{label:'活動/提醒', ic:'✨'}
};
const LEAD = [
  ['✈️','flight','✈️'],['🛬','flight','🛬'],['🚆','transit','🚆'],['🚅','transit','🚅'],
  ['🚃','transit','🚃'],['🚌','transit','🚌'],['🚐','transit','🚐'],['🚕','transit','🚕'],['🚗','transit','🚗'],
  ['🚶','transit','🚶'],['🍽️','food','🍽️'],['🧳','hotel','🧳'],['♨️','hotel','♨️'],['📝','event','📝'],
  ['✨','event','🎆'],['📍','sight','📍']
];
const toMin = t => { const [h,m] = t.split(':').map(Number); return h*60+m; };

function parseItem([time, raw, meta]){
  let text = raw.trim(), type = 'sight', icon = '📍';
  for (const [e,t,i] of LEAD){ if (text.startsWith(e)){ type=t; icon=i; text=text.slice(e.length).trim(); break; } }
  if (/Check-in|辦理入住/.test(text)){ type='hotel'; icon='🏨'; }
  const tips = [];
  const m = text.match(/(⚠️|🚨|💡|🔄)/);
  if (m){ const rest = text.slice(m.index); text = text.slice(0, m.index).trim();
    rest.split(/(?=⚠️|🚨|💡|🔄)/).forEach(s => {
      s = s.trim(); if (!s) return;
      const kind = (s.startsWith('⚠️') || s.startsWith('🚨')) ? 'warn' : s.startsWith('🔄') ? 'alt' : 'tip';
      let body = s.replace(/^(⚠️|🚨|💡|🔄)\s*/, '');
      if (kind === 'alt') body = body.replace(/^備案[：:]\s*/, '');
      tips.push({kind, warn: kind==='warn', text: body});
    }); }
  const times = (time.match(/\d{1,2}:\d{2}/g) || []);
  const places = [...text.matchAll(/【(.+?)】/g)].map(x => x[1]);
  const ttIds = meta?.tt || [];
  const bkId = meta?.bk || null;
  return {time, start: times[0] ? toMin(times[0]) : null, end: times[1] ? toMin(times[1]) : null, type, icon, text, tips, places, ttIds, bkId};
}
DAYS.forEach((d,i) => { d.idx=i; d.parsed = d.items.map(parseItem); });

const NON_PLACE_RE = /^(午餐|晚餐|早餐|除夕晚宴|第\s*\d+\s*晚|長榮\s*BR\d+|京成\s*Skyliner\s*\d+號|はくたか\s*\d+號|河口湖冬花火)$/;

function lookupPlaceInfo(rawName){
  const s = String(rawName || '').trim();
  if (!s) return null;
  if (PLACE_INFO[s]) return PLACE_INFO[s];
  const noParen = s.replace(/[（(][^）)]*[）)]/g, '').trim();
  if (noParen && PLACE_INFO[noParen]) return PLACE_INFO[noParen];
  const base = s.split(/[／/（(]/)[0].trim();
  if (base && PLACE_INFO[base]) return PLACE_INFO[base];
  return null;
}

function splitMealPlaces(rawName){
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
  const out = [];
  topParts.forEach(seg => {
    if (!lookupPlaceInfo(seg)) {
      const m = seg.match(/^[^（(]+[（(](.+)[）)]$/);
      if (m) {
        const inner = m[1].split(/[／/]/).map(x => x.trim()).filter(Boolean);
        if (inner.length >= 2 && inner.every(x => !!lookupPlaceInfo(x))) {
          out.push(...inner);
          return;
        }
      }
    }
    out.push(seg);
  });
  return out.length ? out : [s];
}

let plCurrentJa = '';
function openPlaceModal(name, fallbackArea, extraNote = ''){
  const rawName = String(name || '').trim();
  const base = rawName.split(/[／/（(]/)[0].trim();
  const matched = lookupPlaceInfo(rawName);
  const info = matched || {q: base + (fallbackArea ? ' ' + fallbackArea : ''), ja: base || rawName, ro: extraNote || ''};
  const roText = info.ro || extraNote || '';
  plCurrentJa = info.ja;
  $('#plZh').textContent = rawName;
  $('#plJa').textContent = info.ja;
  $('#plRo').textContent = roText;
  $('#plRo').style.display = roText ? 'block' : 'none';
  $('#plMapBtn').href = mapUrl(info.q);
  $('#plSpeakBtn').style.display = (!matched || rawName.includes('桃園機場')) ? 'none' : 'inline-flex';
  openModal('#placeModal');
}
$('#plSpeakBtn').addEventListener('click', () => speakJapanese(plCurrentJa));
bindModal('#placeModal', '#closePlaceBtn', () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); });

function renderText(text, day){
  return String(text).split(/(【.+?】)/g).map(part => {
    const m = part.match(/^【(.+?)】$/);
    if (!m) return esc(part);
    const name = m[1];
    if (NON_PLACE_RE.test(name)) return `<b>【${esc(name)}】</b>`;
    const info = lookupPlaceInfo(name);
    const query = info ? info.q : (name + ' ' + day.map);
    const safeName = name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    const safeArea = (day.map || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    return `<a class="place" href="${mapUrl(query)}" onclick="event.preventDefault();openPlaceModal('${esc(safeName)}','${esc(safeArea)}')" title="查看日文／羅馬拼音與地圖：${esc(name)}">${esc(name)}</a>`;
  }).join('');
}
function fmtDate(d){ const [y,m,dd] = d.date.split('-'); return `${+m}/${+dd}（${d.wd}）`; }
function dayChipLabel(d, i){ return `D${i + 1} ${+d.date.slice(5,7)}/${+d.date.slice(8,10)}`; }

function mealBlockTiers(tb){
  const set = new Set();
  if (tb?.tier) set.add(tb.tier);
  const m = String(tb?.label || '').match(/【([^】]+)】/);
  if (m) (m[1].match(/[ABC]/g) || []).forEach(t => set.add(t));
  return ['A','B','C'].filter(t => set.has(t));
}

function renderMealTiersHTML(meal, mapArea){
  return `<div class="tier-wrap">${meal.tiers.map(tb => {
    const tiers = mealBlockTiers(tb);
    const stampsHtml = tiers.map(t => `<span class="tier-stamp t${t.toLowerCase()}">${esc(t)}</span>`).join('');
    const cleanLbl = String(tb.label || '').replace(/^【[ABC](?:\s*[\/／]\s*[ABC]){0,2}\s*級】\s*/,'').trim() || tb.label;
    return `<div class="tier-block">
      <div class="tier-head"><span class="tier-stamps">${stampsHtml}</span><span class="tier-lbl">${esc(cleanLbl)}</span></div>
      <ul class="meal-list">${tb.list.map(r => {
        const parts = splitMealPlaces(r.name);
        const btnsHtml = parts.map(part =>
          `<button type="button" class="meal-place-btn" data-place-name="${esc(part)}" data-place-area="${esc(mapArea || '')}" data-place-note="${esc(r.note || '')}" title="點此查看日文店名與語音發音">${esc(part)}</button>`
        ).join('<span class="meal-place-sep" aria-hidden="true">／</span>');
        const mapQ = lookupPlaceInfo(parts[0])?.q || (parts[0].split(/[／/（(]/)[0].trim() + (mapArea ? ' ' + mapArea : ''));
        const actionHtml = parts.length === 1
          ? `<a class="map-mini" href="${mapUrl(mapQ)}" target="_blank" rel="noopener">${uiIcon('map')}<span>地圖 ↗</span></a>`
          : `<span class="meal-multi-hint">點店名查地圖</span>`;
        return `
        <li class="meal-item">
          <div class="meal-item-txt">
            <div class="meal-place-row">${btnsHtml}</div>
            ${r.note ? `<small>${esc(r.note)}</small>` : ''}
          </div>
          ${actionHtml}
        </li>`;
      }).join('')}</ul>
    </div>`;
  }).join('')}</div>`;
}
document.addEventListener('click', e => {
  const btn = e.target.closest('.meal-place-btn');
  if (!btn) return;
  openPlaceModal(btn.dataset.placeName, btn.dataset.placeArea, btn.dataset.placeNote);
});

/* ---------- 日本時間 & 日期計算 ---------- */
const DEMO_NOW = (() => { const q = new URLSearchParams(location.search).get('now'); if (!q) return 0; const t = Date.parse(q + '+09:00'); return isNaN(t) ? 0 : t - Date.now(); })();
function jstNow(){
  const n = new Date(Date.now() + DEMO_NOW + 9*3600e3);
  return {date: n.toISOString().slice(0,10), min: n.getUTCHours()*60 + n.getUTCMinutes(), ts: n};
}
function todayIdx(){ const t = jstNow().date; return DAYS.findIndex(d => d.date === t); }
function diffDays(dateStrA, dateStrB){
  const a = Date.UTC(...dateStrA.split('-').map((v,i)=>i===1?v-1:+v));
  const b = Date.UTC(...dateStrB.split('-').map((v,i)=>i===1?v-1:+v));
  return Math.round((b - a) / 864e5);
}

function isBookingDefaultDone(bk){
  return !!(bk && (bk.defaultDone || /已預訂|已訂妥/.test(bk.openTwt || '')));
}

function getBookingStatus(bk){
  const doneMap = store.get('chk', {});
  const skipMap = store.get('bk_skip', {});
  const hasSaved = Object.prototype.hasOwnProperty.call(doneMap, bk.chkKey);
  const isDone = hasSaved ? !!doneMap[bk.chkKey] : isBookingDefaultDone(bk);
  const isSkipped = !!skipMap[bk.id];
  const today = jstNow().date;
  const daysUntilOpen = diffDays(today, bk.openDate);
  const isOpen = daysUntilOpen <= 0;
  return {isDone, isSkipped, isOpen, daysUntilOpen};
}

/* =========================================================
   字級 & 主題 & 輕提示
   ========================================================= */
const FS = [15, 17, 20, 24];
const FS_LBL = ['小', '標準', '大', '特大'];
const FS_DESC = ['精簡顯示', '預設舒適', '微放大', '長輩易讀'];
const clampFs = v => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(FS.length - 1, Math.trunc(n))) : 1;
};
let curFs = clampFs(store.get('fs', 1));
function closeFontPopover(restoreFocus = false){
  const pop = $('#fontPopover'), btn = $('#fontCycleBtn');
  if (pop) pop.hidden = true;
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) btn.focus();
  }
}
function renderFontPopover(){
  const pop = $('#fontPopover');
  if (!pop) return;
  const isDark = document.documentElement.dataset.theme === 'dark';
  pop.innerHTML = `
    <div class="pop-group">
      <span class="pop-lbl">字級大小（離線儲存）</span>
      <div class="pop-seg cols-4" role="group" aria-label="字級大小">
        ${FS.map((px, i) => `<button type="button" class="pop-btn is-fs" data-fs-idx="${i}" aria-pressed="${curFs === i}"><b>${px}</b><small>${FS_LBL[i]}</small></button>`).join('')}
      </div>
    </div>
    <div class="pop-group">
      <span class="pop-lbl">外觀模式</span>
      <div class="pop-seg cols-2" role="group" aria-label="外觀模式">
        <button type="button" class="pop-btn" data-pop-theme="light" aria-pressed="${!isDark}">${uiIcon('sun')}<span>冬雪淺色</span></button>
        <button type="button" class="pop-btn" data-pop-theme="dark" aria-pressed="${isDark}">${uiIcon('moon')}<span>冬花火深色</span></button>
      </div>
    </div>`;
  pop.querySelectorAll('[data-fs-idx]').forEach(opt => {
    opt.onclick = () => {
      setFont(+opt.dataset.fsIdx);
      showToast('字級已切換為：' + FS_LBL[curFs]);
    };
  });
  pop.querySelectorAll('[data-pop-theme]').forEach(opt => {
    opt.onclick = () => {
      const next = opt.dataset.popTheme;
      setTheme(next);
      showToast(next === 'dark' ? '已切換為冬花火深色' : '已切換為冬雪淺色');
    };
  });
}
function setFont(i){
  curFs = clampFs(i);
  document.documentElement.style.setProperty('--fs', FS[curFs] + 'px');
  document.documentElement.dataset.fsLevel = String(curFs);
  document.querySelectorAll('#fontSeg button, #fontPopover [data-fs-idx]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.fsIdx === curFs)));
  store.set('fs', curFs);
  requestAnimationFrame(() => syncHScrollFades());
}
$('#fontPopover')?.addEventListener('keydown', e => {
  const pop = $('#fontPopover');
  if (!pop || pop.hidden) return;
  const items = [...pop.querySelectorAll('button')];
  if (!items.length) return;
  const idx = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    items[(idx + 1 + items.length) % items.length].focus();
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    items[(idx - 1 + items.length) % items.length].focus();
  } else if (e.key === 'Home') {
    e.preventDefault();
    items[0].focus();
  } else if (e.key === 'End') {
    e.preventDefault();
    items[items.length - 1].focus();
  } else if (e.key === 'Tab') {
    if (e.shiftKey) e.preventDefault();
    closeFontPopover(true);
  }
});
$('#fontCycleBtn').addEventListener('click', e => {
  e.stopPropagation();
  const pop = $('#fontPopover'), btn = $('#fontCycleBtn');
  if (!pop) { setFont((curFs + 1) % FS.length); showToast('字級已切換為：' + FS_LBL[curFs]); return; }
  const opening = pop.hidden;
  if (opening) {
    renderFontPopover();
    pop.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      const target = pop.querySelector('[data-fs-idx][aria-pressed="true"]') || pop.querySelector('button');
      target?.focus();
    });
  } else {
    closeFontPopover(false);
  }
});
document.addEventListener('click', e => {
  const pop = $('#fontPopover');
  if (pop && !pop.hidden && !pop.contains(e.target) && !$('#fontCycleBtn')?.contains(e.target)) closeFontPopover(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#fontPopover') && !$('#fontPopover').hidden) {
    e.preventDefault();
    closeFontPopover(true);
  }
});
setFont(curFs);

function setTheme(t){
  document.documentElement.dataset.theme = t;
  document.querySelectorAll('#themeSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === t));
  document.querySelectorAll('#fontPopover [data-pop-theme]').forEach(b => b.setAttribute('aria-pressed', b.dataset.popTheme === t));
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = t === 'dark' ? '#111A2C' : '#FFFFFF';
  store.set('theme', t);
}
$('#globalSearchBtn')?.addEventListener('click', () => openSearchModal());
setTheme(store.get('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

let toastTimer = null;
function showToast(msg, opts){
  const el = $('#toast');
  if (!el) return;
  clearTimeout(toastTimer);
  const dismiss = () => { clearTimeout(toastTimer); el.classList.remove('show'); };
  el.onclick = ev => { if (!ev.target.closest('#toastActBtn')) dismiss(); };
  if (opts && opts.actionLabel && typeof opts.onAction === 'function') {
    el.classList.add('has-action');
    el.innerHTML = `<span class="toast-msg">${esc(msg)}</span><button type="button" class="toast-act" id="toastActBtn">${esc(opts.actionLabel)}</button>`;
    $('#toastActBtn')?.addEventListener('click', () => {
      dismiss();
      opts.onAction();
    }, { once: true });
    el.classList.add('show');
    toastTimer = setTimeout(dismiss, opts.duration || 5000);
  } else {
    el.classList.remove('has-action');
    el.textContent = msg;
    el.classList.add('show');
    toastTimer = setTimeout(dismiss, (opts && opts.duration) || 1600);
  }
}

/* =========================================================
   導覽（6 主分頁 + 子分頁自動對應）
   ========================================================= */
const NAV_ICONS = {
  day: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3M13 14h3M8 17.5h3"/></svg>',
  transit: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3.5" width="14" height="13.5" rx="3"/><path d="M5 11h14M9 14.2h.01M15 14.2h.01M8 17l-2 3.5M16 17l2 3.5M7 20h10"/></svg>',
  food: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v7a2.5 2.5 0 0 0 2.5 2.5H10V21M10 3v6M7 6h3M16.5 3v18M16.5 3c2 1.2 2.5 4.2 2.5 7.5h-2.5"/></svg>',
  booking: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 8.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v1.8a2 2 0 0 0 0 3.4v1.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-1.8a2 2 0 0 0 0-3.4z"/><path d="M14.5 6.5v11" stroke-dasharray="2 2"/></svg>',
  expense: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14v17l-2.3-1.6-2.4 1.6-2.3-1.6-2.3 1.6-2.4-1.6L5 20.5z"/><path d="M9.5 8.5l2.5 3 2.5-3M9 12.5h6M9 15h6M12 11.5v5.5"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'
};
const VIEWS = [
  ['day','📅','每日行程','行程'],
  ['transit','🚆','交通時刻表','交通'],
  ['food','🍽️','推薦餐廳','美食'],
  ['booking','🎟️','訂票提醒','訂票'],
  ['expense','🧾','旅途記帳','記帳'],
  ['more','ℹ️','實用資訊','資訊']
];
const ALL_VIEWS = ['day','transit','food','booking','expense','hotel','packing','maps','info','more'];
const SUB_PARENT = {hotel:'more', packing:'more', maps:'more', info:'more'};
const lastSub = {more: todayIdx() >= 0 ? 'maps' : 'packing'};

const dirtyViews = new Set(['day','transit','food','booking','expense','hotel','packing','maps','info']);
function getActiveView(){
  const el = document.querySelector('.view.active');
  return el ? el.id.slice(2) : 'day';
}
function renderViewByName(view){
  dirtyViews.delete(view);
  if (view === 'day') renderDay();
  else if (view === 'transit') renderTimetables();
  else if (view === 'food') renderFood();
  else if (view === 'booking') renderBookings();
  else if (view === 'expense') { renderExp(); autoLiveRate(); }
  else if (view === 'hotel') renderHotels();
  else if (view === 'packing') renderChecks();
  else if (view === 'maps') renderMaps();
  else if (view === 'info') renderInfo();
}
function markDirty(...views){
  const cur = getActiveView();
  views.forEach(v => {
    if (v === cur) renderViewByName(v);
    else dirtyViews.add(v);
  });
}
function flushAllViewsForPrint(){
  [...dirtyViews].forEach(renderViewByName);
}
window.addEventListener('beforeprint', flushAllViewsForPrint);

function getOpenUnbookedCount(){
  return BOOKINGS.filter(b => { const s = getBookingStatus(b); return !s.isSkipped && s.isOpen && !s.isDone; }).length;
}
function updateNavBadges(){
  const cnt = getOpenUnbookedCount();
  document.querySelectorAll('[data-view="booking"] .nav-badge').forEach(el => {
    el.textContent = cnt;
    el.title = `${cnt} 項已開放待預訂`;
    el.hidden = cnt <= 0;
  });
}

function buildNav(){
  const cnt = getOpenUnbookedCount();
  const badgeHtml = `<span class="nav-badge" title="${cnt} 項已開放待預訂"${cnt <= 0 ? ' hidden' : ''}>${cnt}</span>`;
  document.querySelector('nav.bottom').innerHTML = VIEWS.map(([id,ic,lb,shortLb]) =>
    `<button type="button" data-view="${id}"><span class="ic" aria-hidden="true">${NAV_ICONS[id] || ic}</span><span>${shortLb}</span>${id==='booking'?badgeHtml:''}</button>`).join('');
  document.querySelector('nav.tabs').innerHTML = VIEWS.map(([id,ic,lb]) =>
    `<button type="button" data-view="${id}"><span class="tab-ic" aria-hidden="true">${NAV_ICONS[id] || ic}</span><span>${lb}</span>${id==='booking'?badgeHtml:''}</button>`).join('');
  document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.view === 'booking' && state.bookingDay !== 'all') {
      state.bookingDay = 'all';
      dirtyViews.add('booking');
    }
    go(b.dataset.view);
  }));
}
document.querySelectorAll('.subtabs button').forEach(b => b.addEventListener('click', () => go(b.dataset.sub)));

function go(view, push=true){
  const prevView = getActiveView();
  if (view === 'overview') view = 'hotel';
  if (view === 'plan') view = 'booking';
  if (view === 'check') view = 'packing';
  if (view === 'more') view = lastSub.more;
  const parent = SUB_PARENT[view] || view;
  if (parent === 'more') lastSub.more = view;
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'v-'+view));
  document.querySelectorAll('[data-view]').forEach(b => b.dataset.view === parent ? b.setAttribute('aria-current','page') : b.removeAttribute('aria-current'));
  $('#subtabsMore').classList.toggle('show', parent === 'more');
  document.querySelectorAll('.subtabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.sub === view));
  if ($('#banner')) $('#banner').style.display = view === 'day' ? '' : 'none';
  if ($('#tzFoot')) $('#tzFoot').hidden = !(view === 'day' || view === 'transit' || view === 'booking');
  document.body.classList.toggle('on-expense', view === 'expense');
  if (view !== 'expense') { document.body.classList.remove('fab-visible'); $('#expFab')?.classList.remove('show'); }
  if (dirtyViews.has(view)) renderViewByName(view);
  else if (view === 'expense') autoLiveRate();
  else if (view === 'maps') refreshMapOfflineStatus();
  if (parent === 'more') requestAnimationFrame(() => {
    const box = $('#subtabsMore');
    const act = box?.querySelector('button[aria-selected="true"]');
    if (box && act){
      const bRect = box.getBoundingClientRect(), aRect = act.getBoundingClientRect();
      const target = box.scrollLeft + (aRect.left - bRect.left) - (box.clientWidth - aRect.width) / 2;
      const maxScroll = Math.max(0, box.scrollWidth - box.clientWidth);
      box.scrollTo({ left: Math.max(0, Math.min(maxScroll, target)), behavior: 'auto' });
    }
    syncHScrollFades(box);
  });
  if (view === 'transit') requestAnimationFrame(() => { scrollActiveFilter('#transitDayFilters', false); syncHScrollFades($('#v-transit')); });
  if (view === 'food') requestAnimationFrame(() => { scrollActiveFilter('#foodDayFilters', false); syncHScrollFades($('#v-food')); });
  if (view === 'maps') requestAnimationFrame(() => { scrollActiveFilter('#mapDayFilters', false); syncHScrollFades($('#v-maps')); });
  if (view === 'day') requestAnimationFrame(() => { const c = $('#daypicker .daychip[aria-selected="true"]'); if (c) centerChip(c, false); syncHScrollFades($('#v-day')); });
  if (view === 'booking') requestAnimationFrame(() => syncHScrollFades($('#v-booking')));
  if (view === 'expense') requestAnimationFrame(() => syncHScrollFades($('#v-expense')));
  if (push) {
    const nextHash = '#' + view + (view === 'day' ? '-' + (state.day + 1) : '');
    const nextState = { view, day: state.day };
    if (history.state?.modal && modalStack.length === 0) history.replaceState(nextState, '', nextHash);
    else if (prevView !== view) history.pushState(nextState, '', nextHash);
    else history.replaceState(nextState, '', nextHash);
  }
  window.scrollTo({top:0});
}

/* =========================================================
   一鍵跳回「今天此刻」＆ 快速匯率彈窗 ＆ 司機大字卡 ＆ 4 大按需動線圖
   ========================================================= */
function jumpToToday(){
  const ti = todayIdx();
  state.filter = 'all';
  go('day');
  if (ti >= 0){
    selectDay(ti);
    setTimeout(() => {
      const target = $('#timeline .ev.now') || $('#timeline .ev:not(.past)');
      if (target) target.scrollIntoView({behavior:'smooth', block:'center'});
      showToast(`已跳至今天（Day ${ti+1}）目前行程`);
    }, 80);
  } else {
    selectDay(0);
    showToast('已回到 Day 1 行程');
  }
}

function openCalcModal(){
  const r = store.get('rate', 0.215);
  $('#mRateInp').value = r;
  $('#mTwdInp').value = Math.round((+$('#mJpyInp').value || 0) * r);
  openModal('#calcModal', { autoFocusSel: '#mJpyInp', desktopOnlyFocus: true, selectText: true });
  showRateNote(); autoLiveRate();
}
$('#calcBtn').addEventListener('click', openCalcModal);
bindModal('#calcModal', '#closeCalcBtn');
const syncModalCalc = src => {
  const prevR = store.get('rate', 0.215);
  const r = Math.max(0.01, +$('#mRateInp').value || 0.215);
  store.set('rate', r);
  if ($('#rateInp')) $('#rateInp').value = r;
  if (src === 'twd') $('#mJpyInp').value = Math.round((+$('#mTwdInp').value || 0) / r);
  else $('#mTwdInp').value = Math.round((+$('#mJpyInp').value || 0) * r);
  if (r !== prevR) {
    if ($('#v-expense')?.classList.contains('active')) renderExp(true);
    else dirtyViews.add('expense');
  }
};
$('#mRateInp').addEventListener('input', () => syncModalCalc('jpy'));
$('#mJpyInp').addEventListener('input', () => syncModalCalc('jpy'));
/* ===== DEMO：即時匯率（open.er-api.com，免金鑰；失敗時沿用上次／手動匯率） ===== */
function formatRateDate(raw){
  if (!raw) return '';
  if (/^\d{4}\/\d{2}\/\d{2}$/.test(String(raw))) return String(raw);
  const dt = new Date(raw);
  if (isNaN(dt.getTime())) return String(raw);
  return FMT_RATE_DATE.format(dt);
}
function showRateNote(msg, iconKey){
  const el = $('#rateNote'); if (!el) return;
  const c = store.get('rate_live', null), manual = store.get('rate_manual', false);
  el.style.color = 'var(--muted)';
  if (msg){
    el.innerHTML = iconKey ? `<span class="inline-ic">${uiIcon(iconKey)}<span>${esc(msg)}</span></span>` : esc(msg);
    return;
  }
  el.innerHTML = manual
    ? `<span class="inline-ic">${uiIcon('edit')}<span>目前使用手動匯率；按「即時匯率」可改回自動更新</span></span>`
    : c ? `<span class="inline-ic">${uiIcon('cloud')}<span>即時中間價（${esc(formatRateDate(c.date))} 更新）。實際換匯／刷卡通常再加 1–3% 手續費</span></span>` : '尚未取得即時匯率，使用預設值';
}
async function fetchLiveRate(force){
  const btn = $('#expRefreshRate');
  if (force && !navigator.onLine) {
    const cur = store.get('rate', 0.215);
    showRateNote('目前離線，沿用上次匯率', 'alert');
    showToast(`目前離線，沿用匯率 1 JPY = ${cur}`);
    return;
  }
  if (btn && force) { btn.classList.add('is-loading'); btn.setAttribute('aria-busy', 'true'); btn.disabled = true; }
  try{
    showRateNote('取得即時匯率中…', 'refresh');
    const r = await fetch('https://open.er-api.com/v6/latest/JPY', {cache:'no-store'});
    const j = await r.json(); const v = j && j.rates && j.rates.TWD;
    if (!v) throw 0;
    const rate = Math.round(v*10000)/10000;
    store.set('rate_live', {rate, ts: Date.now(), date: formatRateDate(j.time_last_update_utc || Date.now())});
    if (force || !store.get('rate_manual', false)){
      const prevRate = store.get('rate', 0.215);
      store.set('rate_manual', false); $('#mRateInp').value = rate; syncModalCalc('jpy');
      if ($('#v-expense')?.classList.contains('active')) renderExp(true);
      else if (rate !== prevRate) dirtyViews.add('expense');
    }
    showRateNote();
    if (force) showToast(`已更新即時匯率：1 JPY = ${rate} TWD`);
  }catch(e){
    showRateNote('無法取得即時匯率，沿用上次設定的匯率', 'warn');
    if (force) showToast(`無法取得即時匯率，沿用 1 JPY = ${store.get('rate', 0.215)}`);
  }finally{
    const curBtn = $('#expRefreshRate');
    if (curBtn) { curBtn.classList.remove('is-loading'); curBtn.removeAttribute('aria-busy'); curBtn.disabled = false; }
  }
}
function autoLiveRate(){
  const c = store.get('rate_live', null);
  if (store.get('rate_manual', false)) return;
  if (c && Date.now() - c.ts < 3600e3){ $('#mRateInp').value = c.rate; syncModalCalc('jpy'); return; }
  fetchLiveRate(false);
}
$('#rateLiveBtn').addEventListener('click', () => fetchLiveRate(true));
$('#mRateInp').addEventListener('input', () => { store.set('rate_manual', true); showRateNote(); });

$('#mTwdInp').addEventListener('input', () => syncModalCalc('twd'));
$('#mCalcPresets').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
  $('#mJpyInp').value = b.dataset.jpy;
  syncModalCalc('jpy');
}));

let taxiCurrentJa = '';
let taxiCurrentTel = '';
const normSpotName = s => String(s || '').normalize('NFKC').replace(/\s+/g, '').toLowerCase();

function openTaxiModal(key){
  const t = TAXI_SPOTS[key];
  if (!t) return;
  taxiCurrentJa = t.ja || t.zh || '';
  taxiCurrentTel = t.tel || '';
  $('#taxiJa').textContent = t.ja;
  const zhEl = $('#taxiZh');
  if (zhEl) {
    const sameName = normSpotName(t.ja) === normSpotName(t.zh);
    zhEl.textContent = sameName ? '' : (t.zh || '');
    zhEl.hidden = sameName || !t.zh;
  }
  $('#taxiAddr').textContent = t.addr;
  const mapBtn = $('#taxiMapBtn');
  if (mapBtn) mapBtn.href = mapUrl(t.ja || t.zh);
  const speakBtn = $('#taxiSpeakBtn');
  if (speakBtn) speakBtn.hidden = !taxiCurrentJa;
  const telRow = $('#taxiTelRow');
  const telEl = $('#taxiTel');
  const tipEl = $('#taxiModal .taxi-tip');
  if (t.tel) {
    if (telRow) telRow.hidden = false;
    if (telEl) telEl.textContent = 'TEL: ' + t.tel;
    if (tipEl) tipEl.style.display = '';
  } else {
    if (telRow) telRow.hidden = true;
    if (telEl) telEl.textContent = '';
    if (tipEl) tipEl.style.display = 'none';
  }
  openModal('#taxiModal');
}
$('#taxiCopyTelBtn')?.addEventListener('click', () => {
  if (!taxiCurrentTel) return;
  navigator.clipboard?.writeText(taxiCurrentTel).then(
    () => showToast(`已複製導航電話：${taxiCurrentTel}`),
    () => showToast('複製失敗，請手動輸入電話')
  );
});
$('#taxiSpeakBtn')?.addEventListener('click', () => {
  if (!taxiCurrentJa) return;
  speakJapanese(`${taxiCurrentJa} までお願いします`);
});
bindModal('#taxiModal', '#closeTaxiBtn', () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); });

const GUIDE_MODALS = {
  skyliner: {
    icon: 'plane',
    title: '成田 T1 橘色月台 ＆ 京成上野分流圖',
    html: () => `
      <div class="vg-subhd first">成田機場 T1 (KS42)｜B1F 剪票大廳層</div>
      <div class="vg-grid3">
        <div class="vg-box red"><b>① 特急券賣場 / 機器</b><br>認明「特」標誌購票或持兌換券劃位</div>
        <div class="vg-box orange"><b>② 入口改札（橘色）</b><br>插入 Skyliner 特急券</div>
        <div class="vg-box blue"><b>③ 搭電梯下 B2F</b><br>推大行李直接搭電梯往橘色專區</div>
      </div>
      <div class="vg-subhd accent">B2F 乘車月台層（務必認明橘色指標！）</div>
      <div class="vg-grid2">
        <div class="vg-box orange"><b>✅ 橘色區 1・4・5 號月台（Skyliner）</b><br>直達日暮里・京成上野<br><small>136 號 14:18發→15:09抵｜38 號 14:38發→15:23抵</small></div>
        <div class="vg-box blue dashed"><b>❌ 藍色區 2・3 號（勿誤入）</b><br>京成本線（普通／特急），停站多非 Skyliner</div>
      </div>
      <div class="vg-subhd">京成上野站 (KS01)｜B2F 搭電梯上 B1F 改札後分流</div>
      <div class="vg-grid2">
        <div class="vg-box blue"><b>⬅️ 左轉「正面口」</b><br>輕裝步行 15 分至 MIMARU；Day 10 由 &amp;Here 步行 10 分進站</div>
        <div class="vg-box red"><b>➡️ 往「池の端口」TAXI 乘車處</b><br><b>★ Day 1 家族推大行李首選！</b>分搭 2 台計程車直達飯店（約 5 分／約 ¥800 台）</div>
      </div>`
  },
  tokyoStation: {
    icon: 'transit',
    title: '東京站 1F → 八重洲南口 8 號站牌動線圖',
    html: () => `
      <div class="vg-grid3">
        <div class="vg-box green"><b>① 北陸新幹線 20–23 月台</b><br>10:22 抵達下車<br>走<b>「新幹線南のりかえ口」</b>(1F)</div>
        <div class="vg-box blue"><b>② 買便當 ＆ 出站</b><br>🍱 首選出口旁<b>「駅弁屋 祭 セレクト」</b>10 分買齊再出<b>「八重洲南口」</b>。<br><small>備案：<b>大丸東京 B1</b>（10:00 開）於北口／中央口側，往南步 3–4 分至南口</small></div>
        <div class="vg-box red"><b>③ JR 高速巴士總站 (1F 屋外)</b><br><div class="vg-badge-red">★ 8 番のりば（河口湖 119 號）</div><small>勿跑錯鐵鋼大樓！9 番旁有廁所，車程 2h07m 無停靠上車前先如廁</small></div>
      </div>`
  },
  solamachi: {
    icon: 'building',
    title: 'Tokyo Solamachi 晴空塔重點樓層剖面',
    html: () => `
      <div class="vg-meta-sub">營業 10–21 / 餐廳 11–23｜免費 Wi-Fi：<b>TOBU_Free_WiFi</b></div>
      <div class="vg-floor fl-navy"><div class="fl">30F–31F</div><div><b>高空景觀餐廳（搭專用電梯）</b>｜30F #1 敘敘苑燒肉・Top of Tree</div></div>
      <div class="vg-floor fl-orange"><div class="fl">6F–7F</div><div><b>美食層</b>｜6F #14 備長鰻魚三吃・#15 利久牛舌・#9 Toriton 壽司・#18 六厘舍｜7F 鼎泰豐</div></div>
      <div class="vg-floor fl-blue"><div class="fl">5F</div><div><b>晴空塔出口大廳</b>｜SKYTREE SHOP 官方紀念品・兒童樂園 Solafuru Park</div></div>
      <div class="vg-floor fl-red"><div class="fl">4F</div><div><b>晴空塔入口大廳</b>｜#48 寶可夢中心・JUMP SHOP・卡比咖啡・扭蛋・DAISO</div></div>
      <div class="vg-floor fl-green"><div class="fl">3F</div><div><b>#65 吉伊卡哇 Chiikawa Land</b>・迪士尼・LOFT・美食街（一風堂／宮武讚岐）</div></div>
      <div class="vg-floor fl-slate"><div class="fl">1–2F / B3F</div><div>2F 伴手禮｜1F 松本清・佐川行李｜<b>B3F 直通押上站都營淺草線（20:34 回程）</b></div></div>
      <div class="vg-note">🎟️ <b>晴空塔門票折扣提醒：</b>須在「點餐或購買前」先出示門票，結帳時才拿出恕不適用！</div>`
  },
  kawagoeLoop: {
    icon: 'mapFold',
    title: '川越一日無回頭路動線圖（主力分搭 2 台計程車）',
    html: () => `
      <svg class="vg-svg" viewBox="0 0 600 205" role="img" aria-label="川越一日無回頭路動線圖">
        <rect x="0" y="0" width="600" height="205" fill="var(--surface)"/>
        <polyline points="85,165 255,165 425,165 510,96 390,36 225,36 90,96 85,165" fill="none" stroke="var(--svg-orange)" stroke-width="3.5" stroke-dasharray="7,5"/>
        <rect x="18" y="142" width="132" height="44" rx="8" fill="#1e293b" stroke="var(--line)" stroke-width="1.5"/>
        <text x="84" y="161" font-size="12.5" fill="#fff" font-weight="900" text-anchor="middle">🚆 川越站</text>
        <text x="84" y="177" font-size="10.5" fill="#cbd5e1" text-anchor="middle">09:50 分搭 2 台計程車</text>
        <rect x="182" y="142" width="144" height="44" rx="8" fill="var(--surface)" stroke="var(--svg-orange)" stroke-width="2"/>
        <text x="254" y="161" font-size="12" fill="var(--svg-orange)" font-weight="900" text-anchor="middle">① 冰川神社／喜多院</text>
        <text x="254" y="177" font-size="10.5" fill="var(--muted)" text-anchor="middle">計程車直達（約 10 分）</text>
        <rect x="352" y="142" width="144" height="44" rx="8" fill="var(--surface)" stroke="var(--svg-orange)" stroke-width="2"/>
        <text x="424" y="161" font-size="12" fill="var(--svg-orange)" font-weight="900" text-anchor="middle">② 藏造一番街（北）</text>
        <text x="424" y="177" font-size="10.5" fill="var(--muted)" text-anchor="middle">11:45 鰻魚／蕎麥午餐</text>
        <rect x="444" y="72" width="142" height="44" rx="8" fill="var(--surface)" stroke="var(--svg-red)" stroke-width="2"/>
        <text x="515" y="91" font-size="12" fill="var(--svg-red)" font-weight="900" text-anchor="middle">③ 菓子屋橫丁 &amp; 吉伊</text>
        <text x="515" y="107" font-size="10.5" fill="var(--muted)" text-anchor="middle">ちいかわもぐもぐ本舗</text>
        <rect x="318" y="14" width="148" height="44" rx="8" fill="var(--surface)" stroke="var(--svg-amber)" stroke-width="2"/>
        <text x="392" y="33" font-size="12" fill="var(--svg-amber)" font-weight="900" text-anchor="middle">④ 時之鐘・鐘樓星巴克</text>
        <text x="392" y="49" font-size="10.5" fill="var(--muted)" text-anchor="middle">一番街南段午後漫步</text>
        <rect x="150" y="14" width="148" height="44" rx="8" fill="var(--surface)" stroke="var(--svg-amber)" stroke-width="2"/>
        <text x="224" y="33" font-size="12" fill="var(--svg-amber)" font-weight="900" text-anchor="middle">⑤ 大正浪漫通→熊野神社</text>
        <text x="224" y="49" font-size="10.5" fill="var(--muted)" text-anchor="middle">順遊散步收尾</text>
        <rect x="18" y="72" width="144" height="44" rx="8" fill="var(--surface)" stroke="var(--svg-blue)" stroke-width="2"/>
        <text x="90" y="91" font-size="11.5" fill="var(--svg-blue)" font-weight="900" text-anchor="middle">🚕 16:15 兩台計程車</text>
        <text x="90" y="107" font-size="10.5" fill="var(--svg-blue)" font-weight="700" text-anchor="middle">返川越站搭東武回池袋</text>
      </svg>
      <div class="vg-note warn"><span class="inline-ic">${uiIcon('warn')}<b>交通主力與公車備案提醒：</b></span><br>
        1. 6 人去回程主力分搭 <b>2 台計程車</b>（車站↔冰川神社／熊野神社皆約 8–10 分），省時免等車。<br>
        2. 若改搭公車：認明「<b>東武バス（橙藍標誌）</b>」名 03 路線（東側 <b>T2 喜多院前</b>／W5 蓮馨寺），勿搭錯橘白色 Eagle Bus；西武「喜多院入口」在西側。
      </div>`
  },
  carNavi: {
    icon: 'car',
    title: '河口湖自駕車機導航速查（電話／MapCode）',
    html: () => {
      const spots = [
        ['Day 5・8', 'Toyota 富士河口湖店（取／還車）', '0555-72-1100', '船津4657｜#99955308100｜W3 八人座含雪胎｜營業 08:00–19:00', 'トヨタレンタカー 富士河口湖店'],
        ['Day 5–8', 'Fuji View Hotel（連住 3 晚）', '0555-83-2211', '勝山511｜免費停車場', '富士ビューホテル 河口湖'],
        ['Day 6', '大石公園（河口湖自然生活館）', '0555-76-8230', 'MapCode：59 089 357｜免費停車', '大石公園 河口湖'],
        ['Day 6', '富士山景觀纜車（天上山公園）', '0555-72-0363', '停縣營免費船津浜停車場（遊覽船 0555-72-0029）', '富士山パノラマロープウェイ'],
        ['Day 6', '旅之站 kawaguchiko base', '0555-72-9955', '河口521-4｜大型免費停車場', '旅の駅 kawaguchiko base'],
        ['Day 6', '河口湖音樂盒之森美術館', '0555-20-4111', '河口3077-20｜免費停車場 300 席', '河口湖音楽と森の美術館'],
        ['Day 7', '新倉山淺間公園（忠靈塔）', '0555-21-1000', '富士吉田市浅間2-4-1｜早到車位多', '新倉山浅間公園 駐車場'],
        ['Day 7', '西湖療癒之里根場', '0555-20-4677', '西湖根場2710｜免費停車場', '西湖いやしの里根場'],
        ['Day 7', '西湖野鳥之森公園（樹冰祭）', '0555-82-2160', '西湖2068｜冬季留意結冰路面', '西湖野鳥の森公園'],
        ['Day 7', '平浜／船津浜駐車場（河口湖冬花火）', '0555-72-3168', '船津浜4037-1｜19:00 前停妥車內賞花火', '平浜駐車場 河口湖'],
        ['Day 8', 'ENEOS セルフ富士河口湖SS（加油）', '0555-72-2071', '06:00–24:00（備用：セルフRESO 0555-72-0084）', 'ENEOS セルフ富士河口湖SS']
      ];
      return `
        <div class="vg-note top"><span class="inline-ic">${uiIcon('alert')}<span>車機選「<b>電話番号検索</b>」輸入電話最準；已訂 W3 雪胎（#99955308100），清晨過橋與山區仍留意黑冰。</span></span></div>
        <div class="navi-grid">
          ${spots.map(([dy, name, tel, note, q]) => `<div class="navi-card">
            <div class="navi-card-top">
              <span class="pill area">${esc(dy)}</span>
              <a class="navi-tel" href="tel:${esc(tel)}">${uiIcon('phone')}<span>${esc(tel)}</span></a>
            </div>
            <div class="navi-name">${esc(name)}</div>
            <div class="navi-note">${esc(note)}</div>
            <div><a class="map-mini" href="${mapUrl(q)}" target="_blank" rel="noopener">${uiIcon('map')}<span>Google 地圖 ↗</span></a></div>
          </div>`).join('')}
        </div>`;
    }
  }
};

function openGuideModal(key){
  const g = GUIDE_MODALS[key];
  if (!g) return;
  const linkedMaps = (typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : []).filter(m => m.guideKey === key);
  const mapsStrip = linkedMaps.length ? `
    <div class="vg-maps-strip">
      <div class="vg-maps-hd">${uiIcon('mapFold')}<span>對應官方高解析原圖（點擊可雙指縮放）</span></div>
      <div class="vg-maps-row">
        ${linkedMaps.map(m => `<button type="button" class="vg-map-btn" onclick="openMapViewer('${esc(m.id)}')">
          <img src="${esc(m.thumb)}" width="64" height="48" alt="" loading="lazy">
          <span><b>${esc(m.title)}</b><small>${esc(m.subtitle)}</small></span>
        </button>`).join('')}
      </div>
    </div>` : '';
  $('#guideTitle').innerHTML = `${uiIcon(g.icon || 'mapFold')}<span>${esc(g.title)}</span>`;
  $('#guideBody').innerHTML = g.html() + mapsStrip;
  openModal('#guideModal');
}
bindModal('#guideModal', '#closeGuideBtn');

/* =========================================================
   🗺️ 互動縮放地圖檢視器（零依賴 Pointer Events + WCAG 單手按鈕）
   ========================================================= */
const mvState = {
  map: null, pageIdx: 0,
  scale: 1, tx: 0, ty: 0,
  minScale: 1, maxScale: 4,
  dimmed: false,
  pointers: new Map(),
  pinchStartDist: 0, pinchStartScale: 1,
  pinchMidX: 0, pinchMidY: 0, pinchStartTx: 0, pinchStartTy: 0,
  panStartX: 0, panStartY: 0, panOriginTx: 0, panOriginTy: 0,
  lastTapTime: 0, lastTapX: 0, lastTapY: 0
};

function mvClamp(){
  const stage = $('#mvStage');
  const img = $('#mvImg');
  if (!stage || !img) return;
  if (mvState.scale <= 1.01) { mvState.scale = 1; mvState.tx = 0; mvState.ty = 0; return; }
  const sw = stage.clientWidth, sh = stage.clientHeight;
  const iw = img.offsetWidth * mvState.scale, ih = img.offsetHeight * mvState.scale;
  const maxX = Math.max(0, (iw - sw) / 2 + 40);
  const maxY = Math.max(0, (ih - sh) / 2 + 40);
  mvState.tx = Math.max(-maxX, Math.min(maxX, mvState.tx));
  mvState.ty = Math.max(-maxY, Math.min(maxY, mvState.ty));
}

function mvApplyTransform(smooth = false){
  const img = $('#mvImg');
  const resetBtn = $('#mvZoomResetBtn');
  if (!img) return;
  mvClamp();
  img.style.transition = smooth ? 'transform .18s ease-out' : 'none';
  img.style.transform = `translate3d(${mvState.tx}px, ${mvState.ty}px, 0) scale(${mvState.scale})`;
  if (resetBtn) resetBtn.textContent = `${Math.round(mvState.scale * 100)}%`;
  const stage = $('#mvStage');
  if (stage) stage.classList.toggle('is-zoomed', mvState.scale > 1.02);
}

function mvZoomBy(factor, cx = null, cy = null, smooth = true){
  const stage = $('#mvStage');
  const prev = mvState.scale;
  const next = Math.max(mvState.minScale, Math.min(mvState.maxScale, +(prev * factor).toFixed(3)));
  if (next === prev) return;
  if (stage && cx !== null && cy !== null) {
    const r = stage.getBoundingClientRect();
    const ox = cx - (r.left + r.width / 2);
    const oy = cy - (r.top + r.height / 2);
    const ratio = next / prev;
    mvState.tx = ox - (ox - mvState.tx) * ratio;
    mvState.ty = oy - (oy - mvState.ty) * ratio;
  }
  mvState.scale = next;
  if (next <= 1.02) { mvState.scale = 1; mvState.tx = 0; mvState.ty = 0; }
  mvApplyTransform(smooth);
}

function mvResetZoom(smooth = true){
  mvState.scale = 1; mvState.tx = 0; mvState.ty = 0;
  mvApplyTransform(smooth);
}

function mvLoadPage(idx){
  const m = mvState.map;
  if (!m || !m.pages || !m.pages.length) return;
  mvState.pageIdx = Math.max(0, Math.min(m.pages.length - 1, idx));
  const pg = m.pages[mvState.pageIdx];
  const img = $('#mvImg');
  const loading = $('#mvLoading');
  mvResetZoom(false);
  if (loading) { loading.hidden = false; loading.classList.remove('is-error'); loading.textContent = '載入地圖中…'; }
  img.classList.remove('is-loaded');
  img.alt = `${m.title} — ${pg.label}`;
  img.onload = () => {
    if (img.naturalWidth) { img.width = img.naturalWidth; img.height = img.naturalHeight; }
    if (loading) { loading.hidden = true; loading.classList.remove('is-error'); }
    img.classList.add('is-loaded');
    mvResetZoom(false);
  };
  img.onerror = () => {
    if (loading) {
      loading.hidden = false;
      loading.classList.add('is-error');
      const hintTxt = navigator.onLine
        ? '地圖圖片載入失敗，請重試或稍後再試'
        : '尚未離線快取，請連網後點「下載離線包」';
      loading.innerHTML = `<span>${hintTxt}</span><button type="button" class="mv-retry-btn" id="mvRetryBtn">重試載入</button>`;
      $('#mvRetryBtn')?.addEventListener('click', () => mvLoadPage(mvState.pageIdx));
    }
  };
  img.src = pg.src;

  const multi = m.pages.length > 1;
  const tabsEl = $('#mvTabs');
  if (tabsEl) {
    tabsEl.hidden = !multi;
    if (multi) {
      tabsEl.innerHTML = m.pages.map((p, i) =>
        `<button type="button" role="tab" class="mv-tab" aria-selected="${i === mvState.pageIdx}" data-pg="${i}">${esc(p.label)}</button>`
      ).join('');
      tabsEl.querySelectorAll('.mv-tab').forEach(b => b.onclick = () => mvLoadPage(+b.dataset.pg));
      requestAnimationFrame(() => syncHScrollFades(tabsEl));
    }
  }
  const prevBtn = $('#mvPrevBtn'), nextBtn = $('#mvNextBtn');
  if (prevBtn) { prevBtn.hidden = !multi; prevBtn.disabled = mvState.pageIdx === 0; }
  if (nextBtn) { nextBtn.hidden = !multi; nextBtn.disabled = mvState.pageIdx === m.pages.length - 1; }
}

function openMapViewer(mapId, pageIdx = 0){
  const m = (typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : []).find(x => x.id === mapId);
  if (!m) return;
  mvState.map = m;
  mvState.pointers.clear();
  $('#mvTitle').textContent = m.title;
  $('#mvSub').textContent = `${m.dayLabel} · ${m.subtitle}`;
  const drv = $('#mvDriveLink');
  if (drv) drv.href = m.driveUrl;

  const sumWrap = $('#mvSummaryWrap');
  const sumBody = $('#mvSummaryBody');
  const sumToggle = $('#mvSummaryToggle');
  const guide = m.guideKey && GUIDE_MODALS[m.guideKey] ? GUIDE_MODALS[m.guideKey] : null;
  const tipsHtmlStr = (m.tips && m.tips.length)
    ? `<ul class="mv-tips-list">${m.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`
    : '';
  const hasSummary = !!(guide || tipsHtmlStr);
  if (sumWrap && sumBody && sumToggle) {
    sumWrap.hidden = !hasSummary;
    if (hasSummary) {
      $('#mvSummaryLabel').innerHTML = guide
        ? `${uiIcon('pin')}<span>本團重點提示與動線圖解（點擊展開）</span>`
        : `${uiIcon('pin')}<span>本團重點提示（${m.tips.length} 則）</span>`;
      sumBody.innerHTML = tipsHtmlStr + (guide ? `<div class="mv-guide-embed">${guide.html()}</div>` : '');
      sumBody.hidden = true;
      sumToggle.setAttribute('aria-expanded', 'false');
    }
  }

  const dimBtn = $('#mvDimBtn');
  if (dimBtn) {
    dimBtn.setAttribute('aria-pressed', String(mvState.dimmed));
    $('#mvStage')?.classList.toggle('is-dimmed', mvState.dimmed);
  }

  const hint = $('#mvHint');
  if (hint) {
    hint.classList.add('show');
    clearTimeout(mvState.hintTimer);
    mvState.hintTimer = setTimeout(() => hint.classList.remove('show'), 2600);
  }

  mvLoadPage(pageIdx);
  openModal('#mapViewerModal');
  requestAnimationFrame(() => syncHScrollFades($('#mapViewerModal')));
}

(function initMapViewer(){
  bindModal('#mapViewerModal', '#closeMapViewerBtn', () => { mvState.pointers.clear(); });
  const stage = $('#mvStage');
  if (!stage) return;

  $('#mvSummaryToggle')?.addEventListener('click', () => {
    const body = $('#mvSummaryBody');
    const btn = $('#mvSummaryToggle');
    if (!body || !btn) return;
    const nextOpen = body.hidden;
    body.hidden = !nextOpen;
    btn.setAttribute('aria-expanded', String(nextOpen));
  });

  $('#mvZoomInBtn')?.addEventListener('click', () => mvZoomBy(1.38));
  $('#mvZoomOutBtn')?.addEventListener('click', () => mvZoomBy(1 / 1.38));
  $('#mvZoomResetBtn')?.addEventListener('click', () => mvResetZoom(true));
  $('#mvPrevBtn')?.addEventListener('click', () => mvLoadPage(mvState.pageIdx - 1));
  $('#mvNextBtn')?.addEventListener('click', () => mvLoadPage(mvState.pageIdx + 1));
  $('#mvDimBtn')?.addEventListener('click', () => {
    mvState.dimmed = !mvState.dimmed;
    $('#mvDimBtn').setAttribute('aria-pressed', String(mvState.dimmed));
    stage.classList.toggle('is-dimmed', mvState.dimmed);
    showToast(mvState.dimmed ? '已開啟地圖護眼降亮' : '已恢復地圖原亮度', { duration: 1600 });
  });

  stage.addEventListener('wheel', e => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    mvZoomBy(factor, e.clientX, e.clientY, false);
  }, { passive: false });

  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    stage.setPointerCapture(e.pointerId);
    mvState.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stage.classList.toggle('is-interacting', mvState.pointers.size > 0);

    if (mvState.pointers.size === 1) {
      const now = Date.now();
      const dt = now - mvState.lastTapTime;
      const dist = Math.hypot(e.clientX - mvState.lastTapX, e.clientY - mvState.lastTapY);
      if (dt < 300 && dist < 36) {
        mvState.lastTapTime = 0;
        if (mvState.scale > 1.2) mvResetZoom(true);
        else mvZoomBy(2.2, e.clientX, e.clientY, true);
        return;
      }
      mvState.lastTapTime = now;
      mvState.lastTapX = e.clientX;
      mvState.lastTapY = e.clientY;
      mvState.panStartX = e.clientX;
      mvState.panStartY = e.clientY;
      mvState.panOriginTx = mvState.tx;
      mvState.panOriginTy = mvState.ty;
    } else if (mvState.pointers.size === 2) {
      const [p1, p2] = Array.from(mvState.pointers.values());
      mvState.pinchStartDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      mvState.pinchStartScale = mvState.scale;
      mvState.pinchMidX = (p1.x + p2.x) / 2;
      mvState.pinchMidY = (p1.y + p2.y) / 2;
      mvState.pinchStartTx = mvState.tx;
      mvState.pinchStartTy = mvState.ty;
    }
  });

  stage.addEventListener('pointermove', e => {
    if (!mvState.pointers.has(e.pointerId)) return;
    mvState.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (mvState.pointers.size === 1 && mvState.scale > 1.02) {
      mvState.tx = mvState.panOriginTx + (e.clientX - mvState.panStartX);
      mvState.ty = mvState.panOriginTy + (e.clientY - mvState.panStartY);
      mvApplyTransform(false);
    } else if (mvState.pointers.size === 2) {
      const [p1, p2] = Array.from(mvState.pointers.values());
      const dist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;
      const nextScale = Math.max(mvState.minScale, Math.min(mvState.maxScale, mvState.pinchStartScale * (dist / mvState.pinchStartDist)));
      const r = stage.getBoundingClientRect();
      const ox = mvState.pinchMidX - (r.left + r.width / 2);
      const oy = mvState.pinchMidY - (r.top + r.height / 2);
      const ratio = nextScale / mvState.pinchStartScale;
      mvState.scale = nextScale;
      mvState.tx = ox - (ox - mvState.pinchStartTx) * ratio + (midX - mvState.pinchMidX);
      mvState.ty = oy - (oy - mvState.pinchStartTy) * ratio + (midY - mvState.pinchMidY);
      mvApplyTransform(false);
    }
  });

  const endPtr = e => {
    mvState.pointers.delete(e.pointerId);
    stage.classList.toggle('is-interacting', mvState.pointers.size > 0);
    if (mvState.pointers.size === 1) {
      const [rem] = Array.from(mvState.pointers.values());
      mvState.panStartX = rem.x;
      mvState.panStartY = rem.y;
      mvState.panOriginTx = mvState.tx;
      mvState.panOriginTy = mvState.ty;
    }
    if (mvState.scale <= 1.03) mvResetZoom(true);
  };
  stage.addEventListener('pointerup', endPtr);
  stage.addEventListener('pointercancel', endPtr);

  document.addEventListener('keydown', e => {
    if (!$('#mapViewerModal')?.classList.contains('open')) return;
    if (e.key === '+' || e.key === '=') { e.preventDefault(); mvZoomBy(1.3); }
    else if (e.key === '-' || e.key === '_') { e.preventDefault(); mvZoomBy(1 / 1.3); }
    else if (e.key === '0') { e.preventDefault(); mvResetZoom(true); }
    else if (e.key === 'ArrowLeft' && mvState.map?.pages.length > 1) { e.preventDefault(); mvLoadPage(mvState.pageIdx - 1); }
    else if (e.key === 'ArrowRight' && mvState.map?.pages.length > 1) { e.preventDefault(); mvLoadPage(mvState.pageIdx + 1); }
  });
})();

/* =========================================================
   🗺️ 地圖圖庫 (v-maps) ＆ 獨立離線地圖包下載器
   ========================================================= */
let mapOfflineBusy = false;

function getAllMapPageUrls(){
  const urls = [];
  (typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : []).forEach(m => {
    (m.pages || []).forEach(p => { if (p.src) urls.push(p.src); });
  });
  return Array.from(new Set(urls));
}

function getAllMapAssetUrls(){
  const urls = [];
  (typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : []).forEach(m => {
    if (m.thumb) urls.push(m.thumb);
    (m.pages || []).forEach(p => { if (p.src) urls.push(p.src); });
  });
  return Array.from(new Set(urls));
}

async function getCachedMapUrlSet(){
  const set = new Set();
  if (!('caches' in window)) return set;
  try {
    const cache = await caches.open(MAP_CACHE_NAME);
    const keys = await cache.keys();
    keys.forEach(req => {
      try {
        const u = new URL(req.url);
        const idx = u.pathname.indexOf('assets/maps/');
        if (idx >= 0) set.add(u.pathname.slice(idx));
      } catch(_){}
    });
  } catch(_){}
  return set;
}

async function refreshMapOfflineStatus(){
  const txt = $('#mapOfflineTxt');
  const bar = $('#mapOfflineBar');
  const btn = $('#mapOfflineBtn');
  if (!txt || !bar || !btn) return;
  const maps = typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : [];
  const pageUrls = getAllMapPageUrls();
  const totalBytes = maps.reduce((acc, m) => acc + (m.pages || []).reduce((s, p) => s + (p.bytes || 0), 0), 0);
  const totalMB = (totalBytes / (1024 * 1024)).toFixed(1);

  if (!('caches' in window)) {
    txt.textContent = `本瀏覽器不支援離線快取，仍可線上縮放檢視（共 ${maps.length} 份・${pageUrls.length} 頁）`;
    bar.style.width = '0%';
    btn.hidden = true;
    return;
  }
  const cachedSet = await getCachedMapUrlSet();
  const readyPages = pageUrls.filter(u => cachedSet.has(u)).length;
  const readyMaps = maps.filter(m => (m.pages || []).length && (m.pages || []).every(p => cachedSet.has(p.src))).length;
  const pct = pageUrls.length ? Math.round(readyPages / pageUrls.length * 100) : 0;
  bar.style.width = `${pct}%`;

  if (readyPages >= pageUrls.length && pageUrls.length > 0) {
    txt.textContent = `✓ 已離線 ${readyMaps}/${maps.length} 份（${readyPages}/${pageUrls.length} 頁・約 ${totalMB} MB）`;
    btn.innerHTML = `${uiIcon('check')}<span>檢查更新</span>`;
  } else if (readyPages > 0) {
    txt.textContent = `已離線 ${readyMaps}/${maps.length} 份（${readyPages}/${pageUrls.length} 頁，${pct}%）`;
    btn.innerHTML = `${uiIcon('download')}<span>續載（${pageUrls.length - readyPages} 頁）</span>`;
  } else {
    txt.textContent = `已離線 0/${maps.length} 份（0/${pageUrls.length} 頁・約 ${totalMB} MB）`;
    btn.innerHTML = `${uiIcon('download')}<span>下載離線包</span>`;
  }

  document.querySelectorAll('[data-map-offline]').forEach(el => {
    const mid = el.dataset.mapOffline;
    const m = maps.find(x => x.id === mid);
    if (!m) return;
    const ready = (m.pages || []).every(p => cachedSet.has(p.src));
    el.hidden = !ready;
  });
}

async function downloadAllMapsOffline(){
  if (mapOfflineBusy) return;
  if (!('caches' in window)) { showToast('此瀏覽器不支援離線快取'); return; }
  if (!navigator.onLine) { showToast('目前處於離線狀態，請連上網路後再下載離線包'); return; }

  mapOfflineBusy = true;
  const btn = $('#mapOfflineBtn');
  const txt = $('#mapOfflineTxt');
  const bar = $('#mapOfflineBar');
  const maps = typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : [];
  const allAssets = getAllMapAssetUrls();
  const pageSet = new Set(getAllMapPageUrls());
  const pageTotal = pageSet.size;
  const cache = await caches.open(MAP_CACHE_NAME);
  const cachedSet = await getCachedMapUrlSet();
  const missingAssets = allAssets.filter(u => !cachedSet.has(u));
  const missingPagesCount = [...pageSet].filter(u => !cachedSet.has(u)).length;
  // Everything already cached → "check for updates": re-fetch all so regenerated maps replace stale copies
  const isRefresh = !missingAssets.length;
  const todo = isRefresh ? allAssets : missingAssets;

  let finishedPages = isRefresh ? 0 : (pageTotal - missingPagesCount);
  let failed = 0;
  if (btn) { btn.disabled = true; btn.textContent = `下載中 ${finishedPages}/${pageTotal}…`; }

  const CONCURRENCY = 4;
  let cursor = 0;
  async function worker(){
    while (cursor < todo.length) {
      const url = todo[cursor++];
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (res && res.ok) await cache.put(url, res.clone());
        else failed++;
      } catch(_) {
        failed++;
      }
      if (pageSet.has(url)) {
        finishedPages++;
        const pct = pageTotal ? Math.round(finishedPages / pageTotal * 100) : 0;
        if (bar) bar.style.width = `${pct}%`;
        if (txt) txt.textContent = `正在下載離線地圖包… ${finishedPages} / ${pageTotal} 頁（${pct}%）`;
        if (btn) btn.textContent = `下載中 ${pct}%…`;
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  mapOfflineBusy = false;
  if (btn) btn.disabled = false;
  await refreshMapOfflineStatus();
  showToast(failed ? `下載完成，但有 ${failed} 張失敗，請再點一次補抓` : (isRefresh ? `✓ 已檢查並更新全部 ${maps.length} 份離線地圖` : `✓ 全部 ${maps.length} 份地圖離線包下載完成！`));
}

function jumpToMapsDay(dayNum){
  state.mapDay = String(dayNum);
  state.mapCat = 'all';
  dirtyViews.add('maps');
  go('maps');
}

function renderMaps(){
  const maps = typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : [];
  if ($('#mapTotalCnt')) $('#mapTotalCnt').textContent = maps.length;
  const q = ($('#mq')?.value || '').trim().toLowerCase();

  const dayBase = state.mapDay === 'all' ? maps : maps.filter(m => m.days.includes(+state.mapDay));
  const catCounts = {};
  dayBase.forEach(m => catCounts[m.cat] = (catCounts[m.cat] || 0) + 1);
  if (state.mapCat !== 'all' && !(catCounts[state.mapCat] > 0)) state.mapCat = 'all';

  const dayOpts = [['all', '全部'], ...DAYS.map((d, i) => [String(i + 1), dayChipLabel(d, i)])];
  $('#mapDayFilters').innerHTML = dayOpts.map(([k, l]) => `<button type="button" data-md="${k}" aria-pressed="${state.mapDay === k}">${esc(l)}</button>`).join('');
  $('#mapDayFilters').querySelectorAll('button').forEach(b => b.onclick = () => { state.mapDay = b.dataset.md; renderMaps(); });
  scrollActiveFilter('#mapDayFilters');

  const catKeys = typeof MAP_CAT_UI_ICONS !== 'undefined' ? Object.keys(MAP_CAT_UI_ICONS) : (typeof MAP_CAT_ICONS !== 'undefined' ? Object.keys(MAP_CAT_ICONS) : []);
  const catOpts = [
    ['all', `<span>全部 (${dayBase.length})</span>`, dayBase.length],
    ...catKeys.map(c => [c, `${uiIcon(MAP_CAT_UI_ICONS[c] || 'mapFold')}<span>${esc(c)} (${catCounts[c] || 0})</span>`, catCounts[c] || 0])
  ];
  $('#mapCatFilters').innerHTML = catOpts
    .filter(([k, , cnt]) => k === 'all' || cnt > 0)
    .map(([k, l]) => `<button type="button" data-mc="${k}" aria-pressed="${state.mapCat === k}">${l}</button>`).join('');
  $('#mapCatFilters').querySelectorAll('button').forEach(b => b.onclick = () => { state.mapCat = b.dataset.mc; renderMaps(); });
  const mpCatEl = $('#mapCatFilters'), mpCatBtn = $('#toggleMpCatBtn');
  if (mpCatEl) mpCatEl.hidden = !state.mpCatOpen;
  if (mpCatBtn) {
    mpCatBtn.setAttribute('aria-expanded', String(state.mpCatOpen));
    mpCatBtn.classList.toggle('active', state.mapCat !== 'all' || state.mpCatOpen);
    const sp = mpCatBtn.querySelector('span:not(.u-ic)');
    if (sp) sp.textContent = state.mapCat === 'all' ? '分類' : state.mapCat;
  }

  const filtered = dayBase.filter(m => {
    if (state.mapCat !== 'all' && m.cat !== state.mapCat) return false;
    if (q) {
      const hay = `${m.title} ${m.subtitle} ${m.dayLabel} ${m.cat} ${m.keywords} ${(m.tips || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const mapCntEl = $('#mapCount');
  if (mapCntEl) {
    const isFiltered = filtered.length !== maps.length;
    mapCntEl.hidden = !isFiltered;
    mapCntEl.textContent = `篩選 ${filtered.length} / ${maps.length} 份`;
  }

  $('#mapsGrid').innerHTML = filtered.map(m => {
    const icKey = MAP_CAT_UI_ICONS[m.cat] || 'mapFold';
    return `<article class="box map-card">
      <div class="map-thumb-wrap">
        <button type="button" class="map-thumb-btn" onclick="openMapViewer('${esc(m.id)}')" aria-label="開啟 ${esc(m.title)} 縮放檢視">
          <img src="${esc(m.thumb)}" data-thumb-src="${esc(m.thumb)}" width="480" height="300" alt="${esc(m.title)}" loading="lazy">
          <span class="map-offline-badge" data-map-offline="${esc(m.id)}" hidden>✓ 已離線</span>
          ${m.pages.length > 1 ? `<span class="map-page-badge">${m.pages.length} 頁</span>` : ''}
        </button>
        <div class="map-thumb-fallback" hidden>
          ${uiIcon('map')}
          <span class="map-thumb-fallback-title">預覽縮圖暫無法載入</span>
          <span class="map-thumb-fallback-sub" data-fallback-sub>目前離線或網路不穩，可重試或下載離線包</span>
          <div class="map-thumb-fallback-acts">
            <button type="button" class="btn btn-sm" data-thumb-retry>${uiIcon('refresh')}<span>重試載入</span></button>
            <button type="button" class="btn primary btn-sm" onclick="openMapViewer('${esc(m.id)}')"><span>直接檢視</span></button>
          </div>
        </div>
      </div>
      <div class="map-card-body">
        <div class="map-card-top">
          <span class="map-meta-lbl">${uiIcon(icKey)}<span>${esc(m.dayLabel)} · ${esc(m.cat)}</span></span>
          ${m.tier === 1 ? '<span class="pill map-tier1">現場必備</span>' : ''}
        </div>
        <h3>${esc(m.title)}</h3>
        <div class="map-sub">${esc(m.subtitle)}</div>
        <div class="map-card-foot">
          <button type="button" class="btn primary btn-sm" onclick="openMapViewer('${esc(m.id)}')">${uiIcon('map')}<span>縮放檢視</span></button>
          <a class="btn btn-sm" href="${esc(m.driveUrl)}" target="_blank" rel="noopener">${uiIcon('external')}<span translate="no">Drive PDF</span></a>
        </div>
      </div>
    </article>`;
  }).join('') || emptyStateHtml({ icon: 'mapFold', message: '沒有符合篩選條件的地圖或圖表，請切換天數、分類或清除搜尋關鍵字。', actionId: 'resetMapsFilterBtn', actionLabel: '重設篩選條件' });
  $('#resetMapsFilterBtn')?.addEventListener('click', () => {
    state.mapDay = 'all'; state.mapCat = 'all';
    if ($('#mq')) $('#mq').value = '';
    renderMaps();
  });

  $('#mapsGrid').querySelectorAll('.map-thumb-wrap').forEach(wrap => {
    const img = wrap.querySelector('.map-thumb-btn img');
    const fallback = wrap.querySelector('.map-thumb-fallback');
    const retryBtn = wrap.querySelector('[data-thumb-retry]');
    const sub = wrap.querySelector('[data-fallback-sub]');
    if (!img) return;
    const clearError = () => {
      wrap.classList.remove('is-error');
      if (fallback) fallback.hidden = true;
    };
    const markError = () => {
      wrap.classList.add('is-error');
      if (fallback) fallback.hidden = false;
      if (sub) {
        sub.textContent = navigator.onLine
          ? '網路不穩或暫時無法載入縮圖，可重試或先下載離線包'
          : '目前離線且尚未快取，連網後請點上方「下載離線包」';
      }
    };
    img.addEventListener('load', clearError);
    img.addEventListener('error', markError);
    if (img.complete && img.naturalWidth === 0) markError();
    if (retryBtn) {
      retryBtn.onclick = async () => {
        const thumbSrc = img.dataset.thumbSrc;
        if (!thumbSrc) return;
        const origHtml = retryBtn.innerHTML;
        retryBtn.disabled = true;
        retryBtn.textContent = '重試中…';
        try {
          const res = await fetch(thumbSrc, { cache: 'reload' });
          if (!res || !res.ok) throw new Error('thumb fetch failed');
          if ('caches' in window) {
            const cache = await caches.open(MAP_CACHE_NAME);
            await cache.put(thumbSrc, res.clone());
          }
          clearError();
          img.src = '';
          img.src = thumbSrc;
          refreshMapOfflineStatus();
        } catch(_) {
          markError();
          showToast('縮圖仍無法載入，請確認網路連線或稍後再試');
        } finally {
          retryBtn.disabled = false;
          retryBtn.innerHTML = origHtml;
        }
      };
    }
  });

  refreshMapOfflineStatus();
  requestAnimationFrame(() => syncHScrollFades($('#v-maps')));
}

$('#mapOfflineBtn')?.addEventListener('click', downloadAllMapsOffline);
$('#toggleMpCatBtn')?.addEventListener('click', () => {
  const row = $('#mapCatFilters'), btn = $('#toggleMpCatBtn');
  state.mpCatOpen = !state.mpCatOpen;
  if (row) row.hidden = !state.mpCatOpen;
  btn?.setAttribute('aria-expanded', String(state.mpCatOpen));
  btn?.classList.toggle('active', state.mpCatOpen || state.mapCat !== 'all');
  requestAnimationFrame(() => syncHScrollFades($('#v-maps')));
});
$('#toggleMqBtn')?.addEventListener('click', () => {
  const wrap = $('#mqWrap'), btn = $('#toggleMqBtn'), inp = $('#mq');
  if (!wrap) return;
  const opening = wrap.hidden;
  wrap.hidden = !opening;
  btn?.classList.toggle('active', opening);
  btn?.setAttribute('aria-expanded', String(opening));
  if (opening) setTimeout(() => inp?.focus(), 30);
  else {
    const hadVal = !!(inp && inp.value);
    if (inp) inp.value = '';
    if (hadVal) renderMaps();
  }
});
bindSearchInput($('#mq'), renderMaps, 120);
$('#mapCarNaviBtn')?.addEventListener('click', () => openGuideModal('carNavi'));
$('#pwaGoMapsBtn')?.addEventListener('click', () => {
  closeModal('#pwaModal', { keepHistory: true });
  go('maps');
});

const hubState = { scene: 'all', q: '' };
function renderPhraseHub(){
  const scenes = [
    ['all', `全部（${ALL_PHRASES.length}）`],
    ['food', `${uiIcon('food')}<span>餐廳</span>`],
    ['hotel', `${uiIcon('hotel')}<span>飯店</span>`],
    ['transit', `${uiIcon('transit')}<span>交通</span>`],
    ['drive', `${uiIcon('car')}<span>自駕</span>`],
    ['shop', `${uiIcon('bag')}<span>購物</span>`],
    ['help', `${uiIcon('alert')}<span>求助</span>`]
  ];
  $('#hubCats').innerHTML = scenes.map(([k,l]) => `<button type="button" data-hs="${k}" aria-pressed="${hubState.scene===k}">${l}</button>`).join('');
  $('#hubCats').querySelectorAll('button').forEach(b => b.onclick = () => { hubState.scene = b.dataset.hs; renderPhraseHub(); });

  const q = hubState.q.trim().toLowerCase();
  const total = phraseState.adults + phraseState.kids;
  $('#adultCnt').textContent = phraseState.adults;
  $('#kidCnt').textContent = phraseState.kids;
  $('#partySummary').textContent = `（共 ${total} 位，即時同步候位卡）`;

  const list = ALL_PHRASES.map((p, idx) => ({p: getDynamicPhrase(p), idx})).filter(({p}) => {
    if (!q && hubState.scene !== 'all' && p.scene !== hubState.scene) return false;
    if (q && !(p.zh + ' ' + p.ja + ' ' + p.ro + ' ' + p.sceneLabel).toLowerCase().includes(q)) return false;
    return true;
  });
  const hasDynamic = list.some(({p}) => p.id === 'party' || p.id === 'together');
  $('#partyBar').style.display = ((!q && (hubState.scene === 'all' || hubState.scene === 'food')) || (q && hasDynamic)) ? 'flex' : 'none';

  const PHRASE_SCENE_ICONS = { food:'food', hotel:'hotel', transit:'transit', drive:'car', shop:'bag', help:'alert' };
  const PHRASE_SCENE_TITLES = { food:'餐廳點餐與候位', hotel:'飯店入住與寄放', transit:'車站購票與乘車', drive:'自駕租車與加油', shop:'購物與免稅結帳', help:'緊急求助與溝通' };
  const renderCard = ({p, idx}) => `
    <article class="phrase-card">
      <div class="phrase-card-top">
        <span class="scene-tag">${uiIcon(PHRASE_SCENE_ICONS[p.scene] || 'alert')}<span>${esc(p.sceneLabel.replace(/^\S+\s*/, ''))}</span></span>
        <button type="button" class="phrase-speak-btn" data-speak-hi="${idx}" aria-label="朗讀：${esc(p.zh)}">${uiIcon('volume')}<span>朗讀</span></button>
      </div>
      <button type="button" class="phrase-open-btn" data-hi="${idx}" title="點擊放大顯示">
        <span class="zh">${esc(p.zh)}</span>
        <span class="ja" lang="ja">${esc(p.ja)}</span>
        <span class="ro">${esc(p.ro)}</span>
      </button>
    </article>`;

  let wrapHtml = '';
  if (!q && hubState.scene === 'all' && list.length) {
    ['food', 'hotel', 'transit', 'drive', 'shop', 'help'].forEach(sc => {
      const grp = list.filter(({p}) => p.scene === sc);
      if (!grp.length) return;
      wrapHtml += `<div class="phrase-group-hd" role="heading" aria-level="4">${uiIcon(PHRASE_SCENE_ICONS[sc] || 'alert')}<span>${esc(PHRASE_SCENE_TITLES[sc] || sc)}（${grp.length}）</span></div>`;
      wrapHtml += grp.map(renderCard).join('');
    });
  } else {
    wrapHtml = list.map(renderCard).join('');
  }
  $('#hubWrap').innerHTML = wrapHtml || emptyStateHtml({ icon: 'search', message: '找不到符合關鍵字的日語會話，請清除搜尋或切換其他情境。', actionId: 'resetHubFilterBtn', actionLabel: '顯示全部會話' });
  $('#resetHubFilterBtn')?.addEventListener('click', () => {
    hubState.scene = 'all'; hubState.q = '';
    if ($('#hubSearch')) $('#hubSearch').value = '';
    renderPhraseHub();
  });
  $('#hubWrap').querySelectorAll('[data-speak-hi]').forEach(btn => {
    btn.onclick = () => speakJapanese(getDynamicPhrase(ALL_PHRASES[+btn.dataset.speakHi]).ja);
  });
  $('#hubWrap').querySelectorAll('.phrase-open-btn').forEach(btn => {
    btn.onclick = () => openPhraseModal(ALL_PHRASES[+btn.dataset.hi]);
  });
  requestAnimationFrame(() => {
    scrollActiveFilter('#hubCats', false);
    syncHScrollFades($('#phraseHubModal'));
  });
}
function openPhraseHub(scene = 'all'){
  hubState.scene = scene;
  hubState.q = '';
  if ($('#hubSearch')) $('#hubSearch').value = '';
  renderPhraseHub();
  openModal('#phraseHubModal');
  requestAnimationFrame(() => {
    scrollActiveFilter('#hubCats', false);
    syncHScrollFades($('#phraseHubModal'));
  });
}
$('#phraseHubBtn').addEventListener('click', () => openPhraseHub('all'));
bindModal('#phraseHubModal', '#closeHubBtn');
bindSearchInput($('#hubSearch'), e => { hubState.q = e.target.value; renderPhraseHub(); }, 80);

function openSearchModal(){
  openModal('#searchModal', { autoFocusSel: '#q', desktopOnlyFocus: true, selectText: true });
}
bindModal('#searchModal', '#closeSearchBtn');

/* =========================================================
   全域狀態
   ========================================================= */
const state = {
  day: 0, filter: 'all',
  dayFiltersOpen: false, prepDrawerOpen: false,
  bkCatOpen: false, ttCatOpen: false, fdTierOpen: false, mpCatOpen: false,
  foodDay: '0', foodTier: 'all',
  bookingStatus: 'all', bookingCat: 'all', bookingDay: 'all',
  transitCat: 'all', transitDay: '1',
  mapDay: 'all', mapCat: 'all',
  onlyUnchecked: false
};
const expandedPastKeys = new Set();
const expandedDoneBks = new Set();

/* =========================================================
   每日行程 (v-day)
   ========================================================= */
function buildPicker(){
  const ti = todayIdx();
  $('#daypicker').innerHTML = DAYS.map((d,i) => {
    const reg = DAY_REGIONS[i] || 'TYO';
    return `<button type="button" class="daychip" role="tab" aria-controls="timeline" data-i="${i}" data-reg="${reg}" aria-selected="${i===state.day}" aria-label="Day ${i+1} ${fmtDate(d)} ${d.title}">
      <span class="dn">D${String(i+1).padStart(2,'0')}${d.tag ? `<span class="lny-seal">${esc(d.tag)}</span>` : ''}</span>
      <span class="dd"><span>${+d.date.slice(5,7)}/${+d.date.slice(8,10)}(${esc(d.wd)})</span>${i===ti ? '<span class="todaydot">今天</span>' : ''}</span>
    </button>`;
  }).join('');
  $('#daypicker').querySelectorAll('.daychip').forEach(b => b.addEventListener('click', () => selectDay(+b.dataset.i)));
}

function selectDay(i, scroll=true){
  const next = Math.max(0, Math.min(DAYS.length-1, i));
  if (next !== state.day) {
    expandedPastKeys.clear();
    state.prepDrawerOpen = false;
  }
  state.day = next;
  state.foodDay = String(state.day);
  state.transitDay = String(state.day + 1);
  store.set('day', state.day);
  setRegion(state.day);
  $('#daypicker').querySelectorAll('.daychip').forEach(b => b.setAttribute('aria-selected', +b.dataset.i === state.day));
  const chip = $('#daypicker').querySelector(`[data-i="${state.day}"]`);
  if (chip && scroll) centerChip(chip, true);
  renderDay();
  markDirty('food', 'transit');
  history.replaceState({ view: 'day', day: state.day }, '', '#day-' + (state.day+1));
}

function findMatchingMeal(d, p){
  if (!d.meals || !d.meals.length) return null;
  if (p.text.includes('早餐')) return null;
  const full = p.text + ' ' + p.tips.map(t=>t.text).join(' ');
  for (const m of d.meals){
    if (m.match && full.includes(m.match)) return m;
  }
  if (p.type !== 'food' && !full.includes('便當') && !full.includes('午餐') && !full.includes('晚餐')) return null;
  if (p.start !== null && p.start < 15*60) return d.meals.find(m => m.slot.includes('午餐'));
  if (p.start !== null && p.start >= 16*60) return d.meals.find(m => m.slot.includes('晚餐'));
  return null;
}

function jumpToBooking(id){
  state.bookingStatus = 'all';
  state.bookingCat = 'all';
  expandedDoneBks.add(id);
  if ($('#bq')) $('#bq').value = '';
  dirtyViews.add('booking');
  go('booking');
  setTimeout(() => {
    const el = document.getElementById('bk-card-'+id);
    if (el) flashHighlight(el);
  }, 80);
}

function jumpToBookingDay(dayNum){
  state.bookingDay = String(dayNum);
  state.bookingStatus = 'all';
  state.bookingCat = 'all';
  if ($('#bq')) $('#bq').value = '';
  dirtyViews.add('booking');
  go('booking');
}

function jumpToTimetableDay(dayNum){
  state.transitCat = 'all';
  state.transitDay = String(dayNum);
  if ($('#tq')) $('#tq').value = '';
  dirtyViews.add('transit');
  go('transit');
}

function jumpToTimetableId(ttId){
  state.transitCat = 'all';
  state.transitDay = 'all';
  if ($('#tq')) $('#tq').value = '';
  dirtyViews.add('transit');
  go('transit');
  setTimeout(() => {
    const el = document.getElementById('tt-card-'+ttId);
    if (el) flashHighlight(el);
  }, 80);
}

function mapShortTitle(m){
  if (!m || !m.title) return '離線原圖';
  const cleaned = m.title
    .replace(/（繁中）|（2026 冬季）|（八重洲南口）|（舊輕井澤／白絲瀑布）|（輕井澤↔星野）|（冬季.*）|（含.*）/g, '')
    .replace(/^成田 T1 京成車站構內圖$/, '成田 T1 構內圖')
    .replace(/^成田機場 T1 航廈樓層指南$/, '成田 T1 樓層圖')
    .replace(/^京成上野站構內圖$/, '京成上野構內圖')
    .replace(/^東京車站構內圖$/, '東京站構內圖')
    .replace(/^JR 東京站八重洲南口.*$/, '東京站 8 番巴士站圖')
    .trim();
  return cleaned.length > 14 ? cleaned.slice(0, 13) + '…' : cleaned;
}

function bookingChipLabel(bkId){
  const bk = BOOKINGS.find(b => b.id === bkId);
  if (!bk) return `訂票 #${bkId}`;
  return bk.shortTitle ? `訂票：${bk.shortTitle}` : bk.title;
}

function timetableChipLabel(tid){
  const t = TIMETABLES.find(x => x.id === tid);
  if (!t) return `時刻表 #${tid}`;
  let s = t.title
    .replace(/^(京成電鐵|北陸新幹線|JR 東日本|東京 Metro|都營地下鐵|東武鐵道)\s*/g, '')
    .replace(/[【】]/g, '')
    .replace(/（[^）]*）/g, '')
    .trim();
  if (s.length > 15) s = s.slice(0, 14) + '…';
  return s;
}

function formatSignboardTitle(title){
  const segs = String(title || '').match(/[^・！（）]+[・！]?|（[^）]*）/g);
  if (!segs || segs.length <= 1) return esc(title);
  return segs.map(seg => seg.length <= 9 ? `<span class="dh-seg">${esc(seg)}</span>` : esc(seg)).join('');
}

function renderDay(){
  const d = DAYS[state.day];
  const dayNum = state.day + 1;
  const ti = todayIdx();
  const reg = DAY_REGIONS[state.day] || 'TYO';
  setRegion(state.day);
  const hObj = d.hotel ? HOTELS.find(h => d.hotel.includes(h.name.split(' ')[0])) : null;
  const doneMap = store.get('chk', {});
  const prepDone = d.prep.length ? d.prep.filter((_, j) => doneMap[`d${d.idx}-${j}`]).length : 0;
  const prepRemain = d.prep.length - prepDone;
  const jumpChipHtml = ti >= 0
    ? `<button type="button" class="chip-btn today-jump-chip" id="todayJumpBtn">${uiIcon('locate')}<span>${state.day === ti ? '目前行程' : `回今天 D${ti+1}`}</span></button>`
    : '';

  const dayMaps = (typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : []).filter(m => m.days.includes(dayNum));
  const showPrepBtn = d.prep.length > 0 && (prepRemain > 0 || state.prepDrawerOpen);
  const mobileQuickHtml = (d.hotel || d.prep.length || dayMaps.length) ? `
    <div class="dayhead-quick">
      ${hObj ? `<button type="button" class="dayhead-quick-btn is-hotel" onclick="openTaxiModal('${hObj.key}')">${uiIcon('taxi')}<span>司機卡</span></button>`
        : (d.hotel ? `<a class="dayhead-quick-btn is-hotel" href="${mapUrl(d.hotel)}" target="_blank" rel="noopener">${uiIcon('map')}<span>住宿定位 ↗</span></a>` : '')}
      ${dayMaps.length ? `<button type="button" class="dayhead-quick-btn is-maps" id="mobileMapsQuickBtn" aria-expanded="false" aria-controls="dayMapsBox">${uiIcon('mapFold')}<span>地圖 ${dayMaps.length}</span></button>` : ''}
      ${d.prep.length ? `<button type="button" class="dayhead-quick-btn is-prep${prepRemain > 0 ? ' is-pending' : ''}" id="mobilePrepToggle" aria-expanded="${state.prepDrawerOpen}" aria-controls="mobilePrepDrawer"${showPrepBtn ? '' : ' hidden'}>${uiIcon('check')}<span id="mobilePrepLbl">${prepRemain > 0 ? `待辦 ${prepRemain}` : '已完成'}</span></button>` : ''}
    </div>
    ${d.prep.length ? `<div class="dayhead-prep-drawer" id="mobilePrepDrawer" ${state.prepDrawerOpen ? '' : 'hidden'}>
      ${d.prep.map((x, j) => {
        const id = `d${d.idx}-${j}`;
        const checked = !!doneMap[id];
        return `<label class="check ${checked?'done':''}">
          <input type="checkbox" data-prep-id="${id}" ${checked?'checked':''}>
          <span>${prepHtml(x)}</span>
        </label>`;
      }).join('')}
    </div>` : ''}` : '';

  $('#dayhead').innerHTML = `
    <div class="dayhead-silhouette" aria-hidden="true">${REGION_SILHOUETTES[reg] || ''}</div>
    <div class="dayhead-inner">
      <div class="row1">
        <span class="reg-area-tag"><i class="reg-dot" aria-hidden="true"></i><span>${esc(d.area)}</span></span>
        ${d.tag ? `<span class="lny-seal">${esc(d.tag)}</span>` : ''}
        <span class="reg-code">${reg}</span>
        <div class="dayhead-row1-acts">
          ${jumpChipHtml}
          <button type="button" class="day-filter-toggle${state.filter !== 'all' ? ' is-active' : ''}" id="dayFilterToggle" aria-expanded="${state.dayFiltersOpen}" aria-controls="filters">${uiIcon('filter')}<span>${state.filter !== 'all' ? '篩選中' : '篩選'}</span></button>
        </div>
      </div>
      <h2>${formatSignboardTitle(d.title)}</h2>
      <div class="wx" id="wx"></div>
      ${mobileQuickHtml}
    </div>`;

  $('#todayJumpBtn')?.addEventListener('click', jumpToToday);
  $('#dayFilterToggle')?.addEventListener('click', () => {
    state.dayFiltersOpen = !state.dayFiltersOpen;
    const fEl = $('#filters'), tBtn = $('#dayFilterToggle');
    if (fEl) {
      fEl.hidden = !state.dayFiltersOpen;
      if (state.dayFiltersOpen) requestAnimationFrame(() => syncHScrollFades(fEl));
    }
    tBtn?.setAttribute('aria-expanded', String(state.dayFiltersOpen));
  });
  $('#mobilePrepToggle')?.addEventListener('click', () => {
    const drawer = $('#mobilePrepDrawer'), btn = $('#mobilePrepToggle');
    if (!drawer || !btn) return;
    state.prepDrawerOpen = drawer.hidden;
    drawer.hidden = !state.prepDrawerOpen;
    btn.setAttribute('aria-expanded', String(state.prepDrawerOpen));
    if (!state.prepDrawerOpen) {
      const curDone = d.prep.filter((_, j) => store.get('chk', {})[`d${d.idx}-${j}`]).length;
      if (curDone >= d.prep.length) btn.hidden = true;
    }
  });
  loadWeather(d);

  // 篩選（預設收合於看板右上方「篩選」按鈕內）
  const cSight = d.parsed.filter(p => p.type==='sight' || p.type==='event' || p.type==='hotel').length;
  const cTransit = d.parsed.filter(p => p.type==='transit' || p.type==='flight').length;
  const cFood = d.parsed.filter(p => p.type==='food').length;
  if (state.filter === 'sight' && !cSight) state.filter = 'all';
  if (state.filter === 'transit' && !cTransit) state.filter = 'all';
  if (state.filter === 'food' && !cFood) state.filter = 'all';
  const fl = [
    ['all', `全部 (${d.parsed.length})`, d.parsed.length],
    ['sight', `${uiIcon('map')}<span>景點 (${cSight})</span>`, cSight],
    ['transit', `<span class="u-ic" aria-hidden="true">${NAV_ICONS.transit}</span><span>交通 (${cTransit})</span>`, cTransit],
    ['food', `<span class="u-ic" aria-hidden="true">${NAV_ICONS.food}</span><span>餐食 (${cFood})</span>`, cFood]
  ];
  const filtersEl = $('#filters');
  if (filtersEl) {
    filtersEl.hidden = !state.dayFiltersOpen;
    filtersEl.innerHTML = fl.map(([k,l,cnt]) => {
      const dis = cnt === 0 && k !== 'all';
      return `<button type="button" data-f="${k}" class="${dis?'is-zero':''}" ${dis?'disabled aria-disabled="true"':''} aria-pressed="${state.filter===k}">${l}</button>`;
    }).join('');
    filtersEl.querySelectorAll('button').forEach(b => b.onclick = () => { if (b.disabled) return; state.filter = b.dataset.f; renderDay(); });
  }

  // 一次性可點擊地名小提示（長輩防迷路；若有上方倒數/當日橫幅則延後至第 2 筆行程後插入，避免首屏雙條堆疊）
  const tipBar = $('#placeTipBar');
  const showPlaceTip = !store.get('place_tip_seen', false);
  const hasBanner = !!$('#banner')?.childElementCount;
  const placeTipHtml = `<div class="place-tip">
    <span class="place-tip-txt">${uiIcon('alert')}<span>點底線地名看<b>日文與地圖</b></span></span>
    <button type="button" id="dismissPlaceTipBtn">知道了</button>
  </div>`;

  // 今日地圖與圖表快捷列（手機預設隱藏於看板「地圖 N」按鈕後方，點擊展開）
  const dayMapsBar = $('#dayMapsBar');
  if (dayMapsBar) {
    if (dayMaps.length) {
      dayMapsBar.innerHTML = `<div class="day-maps-bar" id="dayMapsBox" data-collapsed="true" data-mob-hidden="true">
        <div class="day-maps-hd">
          <button type="button" class="day-maps-toggle" id="dayMapsToggleBtn" aria-expanded="false" aria-controls="dayMapsChips">
            ${uiIcon('map')}
            <span class="day-maps-lbl"><b>今日地圖</b>（${dayMaps.length} 份）</span>
            <span class="day-maps-chev" aria-hidden="true">${UI_ICONS.chevDown}</span>
          </button>
          <button type="button" class="day-maps-all" onclick="jumpToMapsDay(${dayNum})">全部圖庫 →</button>
        </div>
        <div class="day-maps-chips hscroll" id="dayMapsChips">
          ${dayMaps.map(m => `<button type="button" class="day-map-chip" onclick="openMapViewer('${esc(m.id)}')">
            ${uiIcon(MAP_CAT_UI_ICONS[m.cat] || 'mapFold')}
            <span>${esc(mapShortTitle(m))}</span>
          </button>`).join('')}
        </div>
      </div>`;
      $('#mobileMapsQuickBtn')?.addEventListener('click', () => {
        const box = $('#dayMapsBox'), qBtn = $('#mobileMapsQuickBtn'), tBtn = $('#dayMapsToggleBtn');
        if (!box) return;
        const opening = box.dataset.mobHidden === 'true';
        box.dataset.mobHidden = String(!opening);
        box.dataset.collapsed = String(!opening);
        qBtn?.setAttribute('aria-expanded', String(opening));
        tBtn?.setAttribute('aria-expanded', String(opening));
        if (opening) {
          requestAnimationFrame(() => syncHScrollFades(box));
          box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
      $('#dayMapsToggleBtn')?.addEventListener('click', () => {
        const box = $('#dayMapsBox'), btn = $('#dayMapsToggleBtn'), qBtn = $('#mobileMapsQuickBtn');
        if (!box || !btn) return;
        const nextOpen = box.dataset.collapsed === 'true';
        box.dataset.collapsed = String(!nextOpen);
        if (!nextOpen && window.innerWidth < 900) box.dataset.mobHidden = 'true';
        btn.setAttribute('aria-expanded', String(nextOpen));
        qBtn?.setAttribute('aria-expanded', String(nextOpen && box.dataset.mobHidden !== 'true'));
        if (nextOpen) requestAnimationFrame(() => syncHScrollFades(box));
      });
    } else {
      dayMapsBar.innerHTML = '';
    }
  }

  // JR 幾何鐵道時間軸
  const isToday = jstNow().date === d.date, nowMin = jstNow().min;
  let nowIdx = -1;
  if (isToday){
    d.parsed.forEach((p,i) => {
      if (p.start === null) return;
      const nextStart = d.parsed.slice(i+1).find(x => x.start !== null)?.start ?? p.start + 60;
      const end = p.end ?? nextStart;
      if (nowMin >= p.start && nowMin < Math.max(end, p.start + 1)) nowIdx = i;
    });
  }
  const list = d.parsed.map((p,i) => ({p,i})).filter(({p}) => state.filter==='all' || p.type===state.filter ||
     (state.filter==='transit' && p.type==='flight') || (state.filter==='sight' && (p.type==='event' || p.type==='hotel')));

  let nextIdx = -1;
  if (isToday) nextIdx = d.parsed.findIndex((x,i) => x.start !== null && i !== nowIdx && x.start > nowMin && i > nowIdx);
  let firstActivePlaceIdx = -1;
  const evHtmlItems = list.map(({p,i}, listIdx) => {
    const past = isToday && p.start !== null && i !== nowIdx && (nowIdx >= 0 ? i < nowIdx : p.start <= nowMin);
    const isNext = isToday && i === nextIdx;
    const evKey = `d${d.idx}-i${i}`;

    if (past && !expandedPastKeys.has(evKey)) {
      const plainTxt = p.text.replace(/[【】]/g, '').trim();
      return `<li class="ev ${p.type} past is-collapsed" id="ev-${evKey}">
        <span class="dot" aria-hidden="true"></span>
        <button type="button" class="past-row" data-toggle-past="${evKey}" aria-expanded="false" aria-label="展開已過行程：${esc(p.time)} ${esc(plainTxt)}">
          <span class="past-time">${esc(p.time.replace(/-/g, '–'))}</span>
          <span class="past-txt">${esc(plainTxt)}</span>
          <span class="past-chev" aria-hidden="true">${UI_ICONS.chevDown}</span>
        </button>
      </li>`;
    }

    const matchedMeal = findMatchingMeal(d, p);
    const pills = [];
    if (dayNum === 1 && p.text.includes('成田機場第一航廈')) pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('narita-t1', 0)">${uiIcon('map')}<span>成田 T1 樓層圖</span></button>`);
    if (dayNum === 1 && p.text.includes('Skyliner 136')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openGuideModal('skyliner')">${uiIcon('route')}<span>成田 T1／京成上野動線圖</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('narita-keisei')">${uiIcon('map')}<span>京成車站構內圖</span></button>`);
    }
    if (dayNum === 1 && p.text.includes('MIMARU 東京 上野 NORTH')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openTaxiModal('mimaru')">${uiIcon('taxi')}<span>司機卡（飯店）</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('keisei-ueno')">${uiIcon('map')}<span>京成上野構內圖</span></button>`);
    }
    if (dayNum === 2 && p.text.includes('鶴岡八幡宮')) pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('kamakura-map')">${uiIcon('map')}<span>鎌倉觀光地圖</span></button>`);
    if (dayNum === 2 && p.text.includes('江之島弁天橋')) pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('enoshima-map')">${uiIcon('map')}<span>江之島手繪地圖</span></button>`);
    if (dayNum === 2 && p.text.includes('Sea Candle')) pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('shonan-jewel')">${uiIcon('map')}<span>湘南寶石點燈地圖</span></button>`);
    if (dayNum === 3 && p.text.includes('輕井澤王子大飯店西館') && p.text.includes('Check-in')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('karuizawa-prince-resort')">${uiIcon('map')}<span>王子渡假村全圖</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('karuizawa-prince-shuttle')">${uiIcon('map')}<span>王子接駁車時刻表</span></button>`);
    }
    if (dayNum === 3 && p.text.includes('棕線接駁車')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('karuizawa-prince-shuttle')">${uiIcon('map')}<span>王子接駁車時刻表</span></button>`);
    }
    if (dayNum === 3 && p.text.includes('星野榆樹街小鎮')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('hoshino-map')">${uiIcon('map')}<span>星野區域地圖</span></button>`);
    }
    if (dayNum === 3 && p.text.includes('輕井澤王子購物廣場')) pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('karuizawa-outlet')">${uiIcon('map')}<span>王子 Outlet 樓層圖</span></button>`);
    if (dayNum === 4 && (p.text.includes('Snow Park') || p.text.includes('滑雪'))) pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('karuizawa-prince-resort')">${uiIcon('map')}<span>王子渡假村／滑雪場圖</span></button>`);
    if (dayNum === 4 && p.text.includes('舊輕井澤')) {
      if (p.text.includes('計程車')) pills.push(`<button type="button" class="chip-btn" onclick="openTaxiModal('kyukaruizawa')">${uiIcon('taxi')}<span>司機卡（舊輕井澤）</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('karuizawa-sightseeing')">${uiIcon('map')}<span>輕井澤觀光地圖</span></button>`);
    }
    if (dayNum === 4 && p.text.includes('輕井澤王子購物廣場') && p.text.includes('計程車')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openTaxiModal('karuizawaOutlet')">${uiIcon('taxi')}<span>司機卡（Outlet）</span></button>`);
    }
    if (dayNum === 5 && p.text.includes('119號')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openGuideModal('tokyoStation')">${uiIcon('route')}<span>八重洲南口動線</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('tokyo-station')">${uiIcon('map')}<span>東京站構內圖</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('tokyo-bus-terminal')">${uiIcon('map')}<span>8 番乘車處圖</span></button>`);
    }
    if (dayNum === 5 && p.text.includes('Toyota 富士河口湖店')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openTaxiModal('toyota')">${uiIcon('taxi')}<span>司機卡（租車站）</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openGuideModal('carNavi')">${uiIcon('route')}<span>車機 MapCode</span></button>`);
    }
    if (dayNum === 6 && p.text.includes('大石公園')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openGuideModal('carNavi')">${uiIcon('route')}<span>車機 MapCode</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('fuji-five-lakes')">${uiIcon('map')}<span>富士五湖區域全圖</span></button>`);
    }
    if (dayNum === 7 && p.text.includes('新倉山淺間公園') && p.time.includes('08:30')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('arakurayama-map')">${uiIcon('map')}<span>忠靈塔＆停車場圖</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openGuideModal('carNavi')">${uiIcon('route')}<span>車機 MapCode</span></button>`);
    }
    if (dayNum === 8 && p.text.includes('計程車') && p.text.includes('&Here')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openTaxiModal('andhere')">${uiIcon('taxi')}<span>司機卡（&amp;Here）</span></button>`);
    }
    if (dayNum === 8 && p.text.includes('ENEOS')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openPhraseModal(GAS_PHRASES[0])">${uiIcon('fuel')}<span>加油溝通卡</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openGuideModal('carNavi')">${uiIcon('route')}<span>車機 MapCode</span></button>`);
    }
    if (dayNum === 8 && p.text.includes('東京晴空塔') && p.time.includes('16:30')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openGuideModal('solamachi')">${uiIcon('route')}<span>晴空塔樓層圖</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('solamachi-floor')">${uiIcon('map')}<span>官方平面圖</span></button>`);
    }
    if (dayNum === 9 && p.text.includes('川越冰川神社') && p.text.includes('計程車')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openTaxiModal('kawagoeHikawa')">${uiIcon('taxi')}<span>司機卡（冰川神社）</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openTaxiModal('kawagoeKitain')">${uiIcon('taxi')}<span>司機卡（喜多院）</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openGuideModal('kawagoeLoop')">${uiIcon('route')}<span>川越環線圖</span></button>`);
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('kawagoe-map')">${uiIcon('map')}<span>川越觀光地圖</span></button>`);
    }
    if (dayNum === 9 && p.text.includes('計程車') && p.text.includes('川越站')) {
      pills.push(`<button type="button" class="chip-btn" onclick="openTaxiModal('kawagoeStation')">${uiIcon('taxi')}<span>司機卡（川越站）</span></button>`);
    }
    if (dayNum === 10 && p.text.includes('成田') && (p.text.includes('報到') || p.text.includes('BR197'))) {
      pills.push(`<button type="button" class="chip-btn" onclick="openMapViewer('narita-t1', 1)">${uiIcon('map')}<span>成田 T1 4F 出發圖</span></button>`);
    }

    if (p.bkId) pills.push(`<button type="button" class="chip-btn" onclick="jumpToBooking(${p.bkId})">${uiIcon('ticket')}<span>${esc(bookingChipLabel(p.bkId))}</span></button>`);
    if (p.ttIds && p.ttIds.length) {
      const dedupTt = p.ttIds.filter(tid => {
        if (!p.bkId) return true;
        const tObj = TIMETABLES.find(x => x.id === tid);
        return !(tObj && /線上購票|e-ticket/i.test(tObj.title));
      });
      dedupTt.slice(0, 2).forEach(tid => pills.push(`<button type="button" class="chip-btn" onclick="jumpToTimetableId(${tid})">${uiIcon('clock')}<span>${esc(timetableChipLabel(tid))}</span></button>`));
    }

    const MAX_CHIPS = 3;
    let pillsHtml = '';
    if (pills.length) {
      if (pills.length <= MAX_CHIPS) {
        pillsHtml = `<div class="quick-actions">${pills.join('')}</div>`;
      } else {
        const extraHtml = pills.slice(MAX_CHIPS).map(h => h.replace('class="chip-btn"', 'class="chip-btn chip-extra" hidden')).join('');
        pillsHtml = `<div class="quick-actions">${pills.slice(0, MAX_CHIPS).join('')}${extraHtml}<button type="button" class="chip-btn chip-more-btn" data-expand-chips aria-expanded="false">+${pills.length - MAX_CHIPS} 更多</button></div>`;
      }
    }

    const stateTag = i===nowIdx ? '<span class="nowtag">現在進行</span>' : isNext ? '<span class="nexttag">下一站</span>' : '';
    const pastBtn = past ? `<button type="button" class="past-collapse-btn" data-toggle-past="${evKey}" aria-label="收合已過行程">收合</button>` : '';
    const renderedTxt = renderText(p.text, d);
    if (firstActivePlaceIdx === -1 && renderedTxt.includes('class="place"')) firstActivePlaceIdx = listIdx;
    return `<li class="ev ${p.type} ${i===nowIdx?'now':''} ${past?'past':''} ${isNext?'next':''}" id="ev-${evKey}">
      <span class="dot" aria-hidden="true"></span>
      <div class="card">
        <div class="time">${esc(p.time.replace(/-/g, '–'))}<span class="cat">${TYPES[p.type].label}</span>${stateTag}${pastBtn}</div>
        <div class="txt">${renderedTxt}</div>
        ${tipsHtml(p)}
        ${pillsHtml}
        ${matchedMeal ? `<details class="meal-drawer">
          <summary><span class="inline-ic"><span class="u-ic" aria-hidden="true">${NAV_ICONS.food}</span><span>查看 ${esc(matchedMeal.slot.replace(/^(?:🌞|\u2600\uFE0F?|🌙)\s*/,''))} 推薦清單</span></span></summary>
          <div class="meal-drawer-body">${renderMealTiersHTML(matchedMeal, d.map)}</div>
        </details>` : ''}
      </div></li>`;
  });
  if (tipBar) tipBar.innerHTML = (showPlaceTip && !hasBanner && firstActivePlaceIdx >= 0) ? placeTipHtml : '';
  if (showPlaceTip && hasBanner && firstActivePlaceIdx >= 0) {
    evHtmlItems.splice(firstActivePlaceIdx, 0, `<li class="place-tip-li">${placeTipHtml}</li>`);
  }
  $('#timeline').innerHTML = evHtmlItems.join('') || '<li class="exp-empty">此類別今天沒有項目</li>';
  $('#dismissPlaceTipBtn')?.addEventListener('click', () => {
    store.set('place_tip_seen', true);
    if (tipBar) tipBar.innerHTML = '';
    $('#timeline .place-tip-li')?.remove();
  });

  $('#timeline').querySelectorAll('[data-toggle-past]').forEach(btn => {
    btn.onclick = () => {
      const key = btn.dataset.togglePast;
      if (expandedPastKeys.has(key)) expandedPastKeys.delete(key);
      else expandedPastKeys.add(key);
      renderDay();
    };
  });

  $('#timeline').querySelectorAll('[data-expand-chips]').forEach(btn => {
    btn.onclick = () => {
      const box = btn.closest('.quick-actions');
      if (!box) return;
      box.querySelectorAll('.chip-extra').forEach(el => { el.hidden = false; });
      btn.remove();
    };
  });

  $('#daynavBottom').innerHTML = `
    <button type="button" id="prevDay" ${state.day===0?'disabled':''} aria-label="前一天"><span class="u-ic chev-left" aria-hidden="true">${UI_ICONS.chevRight}</span><span>前一天</span></button>
    <button type="button" id="nextDay" ${state.day===DAYS.length-1?'disabled':''} aria-label="後一天"><span>後一天</span><span class="u-ic" aria-hidden="true">${UI_ICONS.chevRight}</span></button>`;
  $('#prevDay').onclick = () => { selectDay(state.day-1); window.scrollTo({top:0,behavior:'smooth'}); };
  $('#nextDay').onclick = () => { selectDay(state.day+1); window.scrollTo({top:0,behavior:'smooth'}); };

  // 桌機側欄（住宿＋可勾選當日行前提醒＋當日跳轉列與即時天氣）
  let side = '';
  if (d.hotel){
    side += `<div class="box desktop-only-side"><h3><span class="card-hd-ic">${uiIcon('hotel')}</span><span>今晚住宿</span></h3>
      <div class="hotelname">${esc(d.hotel)}</div>
      <div class="hotel-side-btns">
        <a class="btn primary" href="${mapUrl(d.hotel)}" target="_blank" rel="noopener">${uiIcon('map')}<span>Google 地圖 ↗</span></a>
        ${hObj ? `<button type="button" class="btn" onclick="openTaxiModal('${hObj.key}')">${uiIcon('taxi')}<span>秀給司機看</span></button>` : ''}
      </div></div>`;
  } else {
    side += `<div class="box desktop-only-side"><h3><span class="card-hd-ic">${uiIcon('hotel')}</span><span>溫暖的家</span></h3><div>返抵國門，旅程圓滿結束！</div></div>`;
  }

  if (d.prep.length){
    side += `<div class="box desktop-only-side">
      <div class="prep-hd">
        <h3><span class="card-hd-ic">${uiIcon('check')}</span><span>行前提醒與準備</span></h3>
        <span class="pill ${prepDone===d.prep.length?'done':''}" id="dayPrepProg">${prepDone} / ${d.prep.length}</span>
      </div>
      <div class="pbar" aria-hidden="true"><i id="dayPrepBar" style="width:${Math.round(prepDone/d.prep.length*100)}%"></i></div>
      <div>${d.prep.map((x, j) => {
        const id = `d${d.idx}-${j}`;
        const checked = !!doneMap[id];
        return `<label class="check ${checked?'done':''}">
          <input type="checkbox" data-prep-id="${id}" ${checked?'checked':''}>
          <span>${prepHtml(x)}</span>
        </label>`;
      }).join('')}</div>
    </div>`;
  }

  const dayBookings = BOOKINGS.filter(b => b.days.includes(dayNum));
  const dayTimetables = TIMETABLES.filter(t => t.days.includes(dayNum));
  const wxLink = (dayNum === 3 || dayNum === 4)
    ? `<a class="btn btn-sm" href="https://tenki.jp/forecast/3/23/4820/20321/" target="_blank" rel="noopener">${uiIcon('snow')}<span>輕井澤天氣 ↗</span></a>`
    : (dayNum >= 5 && dayNum <= 7)
      ? `<a class="btn btn-sm" href="https://tenki.jp/forecast/3/22/4920/19430/" target="_blank" rel="noopener">${uiIcon('mountain')}<span>河口湖天氣 ↗</span></a>
         <a class="btn btn-sm" href="https://fujisantotomoni.jp/livecamera/" target="_blank" rel="noopener">${uiIcon('camera')}<span>富士山即時影像 ↗</span></a>`
      : `<a class="btn btn-sm" href="https://tenki.jp/forecast/3/16/4410/13106/" target="_blank" rel="noopener">${uiIcon('sun')}<span>東京天氣 ↗</span></a>`;

  side += `<div class="box side-jump-box">
    ${dayTimetables.length ? `<button type="button" class="btn btn-sm" onclick="jumpToTimetableDay(${dayNum})">${uiIcon('clock')}<span>Day ${dayNum} 交通時刻表（${dayTimetables.length}）→</span></button>` : ''}
    ${dayBookings.length ? `<button type="button" class="btn btn-sm" onclick="jumpToBookingDay(${dayNum})">${uiIcon('ticket')}<span>今日相關預訂（${dayBookings.length}）→</span></button>` : ''}
    ${wxLink}
  </div>`;
  $('#side').innerHTML = side;
  requestAnimationFrame(() => syncHScrollFades($('#v-day')));

  if (d.prep.length){
    const bindPrepSync = container => {
      container?.querySelectorAll('input[data-prep-id]').forEach(inp => inp.onchange = () => {
        const pid = inp.dataset.prepId;
        const checked = inp.checked;
        const s = store.get('chk', {});
        s[pid] = checked;
        store.set('chk', s);
        document.querySelectorAll(`input[data-prep-id="${pid}"]`).forEach(other => {
          other.checked = checked;
          other.closest('.check')?.classList.toggle('done', checked);
        });
        const cnt = d.prep.filter((_, j) => s[`d${d.idx}-${j}`]).length;
        const remain = d.prep.length - cnt;
        const prog = $('#dayPrepProg');
        const bar = $('#dayPrepBar'); if (bar) bar.style.width = Math.round(cnt/d.prep.length*100)+'%';
        if (prog){
          prog.textContent = `${cnt} / ${d.prep.length}`;
          prog.classList.toggle('done', cnt === d.prep.length);
        }
        const mBtn = $('#mobilePrepToggle'), mLbl = $('#mobilePrepLbl');
        if (mBtn && mLbl){
          mBtn.classList.toggle('is-pending', remain > 0);
          mLbl.textContent = remain > 0 ? `待辦 ${remain}` : '已完成';
          if (remain > 0 || state.prepDrawerOpen) mBtn.hidden = false;
        }
      });
    };
    bindPrepSync($('#side'));
    bindPrepSync($('#mobilePrepDrawer'));
  }
  requestAnimationFrame(() => syncHScrollFades($('#v-day')));
}

// 滑動切換日期
(() => {
  let sx=0, sy=0, ignoreSwipe=false;
  const el = $('#timeline');
  el.addEventListener('touchstart', e => {
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    ignoreSwipe = !!e.target.closest('button,a,input,select,textarea,summary,details,.hscroll,.quick-actions');
  }, {passive:true});
  el.addEventListener('touchend', e => {
    if (ignoreSwipe) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 75 && Math.abs(dy) < 45 && Math.abs(dx) > Math.abs(dy) * 1.8) {
      selectDay(state.day + (dx < 0 ? 1 : -1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, {passive:true});
})();

/* =========================================================
   橫幅（精簡單行：倒數 / 今日進行中，僅顯示於每日行程頁）
   ========================================================= */
function renderBanner(){
  const now = jstNow(), ti = todayIdx();
  const [sy, sm, sd] = APP_CONFIG.tripStart;
  const start = Date.UTC(sy, sm - 1, sd), today = Date.UTC(...now.date.split('-').map((v,i)=> i===1 ? v-1 : +v));
  let html = '';
  if (today < start){
    const days = Math.round((start - today) / 864e5);
    html += `<div class="banner">
      <span class="big" aria-hidden="true">${uiIcon('calendar')}</span>
      <div class="btxt" title="2/1 05:30 桃園 T2（BR198 08:50 起飛）"><b>倒數 ${days} 天</b>｜2/1 BR198 08:50 出發</div>
    </div>`;
  } else if (ti >= 0){
    const d = DAYS[ti];
    const next = d.parsed.find(p => p.start !== null && p.start > now.min);
    html += `<div class="banner">
      <span class="big" aria-hidden="true">${uiIcon('locate')}</span>
      <div class="btxt"><b>Day ${ti+1}</b>｜${next ? `下一站 ${esc(next.time.split(/[-或／]/)[0].trim())} ${esc(next.text.replace(/[【】「」]/g,' ').replace(/\s+/g,' ').trim())}` : '今日行程已完成，好好休息！'}</div>
    </div>`;
  }
  $('#banner').innerHTML = html;
}

/* =========================================================
   訂票與預訂提醒功能 (v-booking) & 行事曆匯出
   ========================================================= */
function gcalUrl(ev, bk){
  const details = `${bk.title}\n對應行程：${bk.dayLabel}\n台灣時間：${bk.openTwt}\n日本時間：${bk.openJst}\n注意事項：${bk.note}\n訂票網址：${bk.url}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${ev.start}/${ev.end}&ctz=Asia/Taipei&details=${encodeURIComponent(details)}&location=${encodeURIComponent(bk.url)}`;
}

function downloadAllBookingICS(){
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//2027 Kanto Family Trip//Booking Reminders//ZH',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:2027關東家族旅行-訂票搶票提醒',
    'X-WR-TIMEZONE:Asia/Taipei'
  ];
  BOOKINGS.forEach(bk => {
    (bk.cal || []).forEach((ev, idx) => {
      const desc = `${bk.title}\\n對應行程：${bk.dayLabel.replace(/\n/g,' ')}\\n最早可訂(台灣)：${bk.openTwt.replace(/\n/g,' ')}\\n注意事項：${bk.note.replace(/\n/g,' ')}\\n訂票官網：${bk.url}`;
      lines.push(
        'BEGIN:VEVENT',
        `UID:kanto2027-bk-${bk.id}-${idx}@trip.local`,
        `DTSTAMP:20261118T000000Z`,
        `DTSTART;TZID=Asia/Taipei:${ev.start}`,
        `DTEND;TZID=Asia/Taipei:${ev.end}`,
        `SUMMARY:${ev.title}`,
        `DESCRIPTION:${desc}`,
        `URL:${bk.url}`,
        'BEGIN:VALARM',
        'TRIGGER:-PT30M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${ev.title}（30分鐘後開放）`,
        'END:VALARM',
        'END:VEVENT'
      );
    });
  });
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], {type:'text/calendar;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '2027關東家族旅行_訂票搶票提醒.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast('📅 已下載訂票提醒行事曆（.ics）');
}

async function toggleBookingDone(chkKey){
  const bk = BOOKINGS.find(b => b.chkKey === chkKey);
  const s = store.get('chk', {});
  const cur = Object.prototype.hasOwnProperty.call(s, chkKey) ? !!s[chkKey] : isBookingDefaultDone(bk);
  if (cur) {
    const ok = await openConfirmDialog({
      title: '取消已預訂標記',
      message: `確定要將「${bk ? bk.title : '此項目'}」改回待訂狀態嗎？`,
      confirmText: '改回待訂',
      danger: true
    });
    if (!ok) return;
  }
  const latestS = store.get('chk', {});
  latestS[chkKey] = !cur;
  store.set('chk', latestS);
  cloudSync.recordState('chk', chkKey, latestS[chkKey]);
  renderBanner();
  markDirty('booking', 'packing', 'day');
  updateNavBadges();
  if (cur) {
    showToast(`已改回待訂：${bk ? bk.title : chkKey}`, {
      duration: 5000,
      actionLabel: '復原',
      onAction: () => {
        const curChk = store.get('chk', {});
        curChk[chkKey] = true;
        store.set('chk', curChk);
        cloudSync.recordState('chk', chkKey, true);
        renderBanner();
        markDirty('booking', 'packing', 'day');
        updateNavBadges();
        showToast('已復原為已預訂');
      }
    });
  } else {
    showToast(`✓ 已標記預訂：${bk ? bk.title : chkKey}`, {
      duration: 5000,
      actionLabel: '復原',
      onAction: () => {
        const curChk = store.get('chk', {});
        curChk[chkKey] = false;
        store.set('chk', curChk);
        cloudSync.recordState('chk', chkKey, false);
        renderBanner();
        markDirty('booking', 'packing', 'day');
        updateNavBadges();
        showToast('已復原為待訂');
      }
    });
  }
}

async function toggleBookingSkip(id){
  const m = store.get('bk_skip', {});
  const bk = BOOKINGS.find(b => b.id === id);
  const willSkip = !m[id];
  if (willSkip) {
    const ok = await openConfirmDialog({
      title: '標記為免預訂',
      message: `確定將「${bk ? bk.title : '此項目'}」移出訂票提醒清單？（隨時可在「免預訂」篩選分頁恢復）`,
      confirmText: '確認免預訂',
      danger: true
    });
    if (!ok) return;
  }
  const latestM = store.get('bk_skip', {});
  if (willSkip) latestM[id] = true;
  else delete latestM[id];
  store.set('bk_skip', latestM);
  cloudSync.recordState('bk_skip', String(id), willSkip);
  if (state.bookingStatus === 'skipped' && !Object.keys(latestM).length) state.bookingStatus = 'all';
  markDirty('booking');
  updateNavBadges();
  if (willSkip) {
    showToast(`已移入免預訂：${bk ? bk.title : id}`, {
      duration: 5000,
      actionLabel: '復原',
      onAction: () => {
        const curSkip = store.get('bk_skip', {});
        delete curSkip[id];
        store.set('bk_skip', curSkip);
        cloudSync.recordState('bk_skip', String(id), false);
        if (state.bookingStatus === 'skipped' && !Object.keys(curSkip).length) state.bookingStatus = 'all';
        markDirty('booking');
        updateNavBadges();
        showToast('已恢復訂票提醒');
      }
    });
  } else {
    showToast(`已恢復訂票提醒：${bk ? bk.title : id}`, {
      duration: 5000,
      actionLabel: '復原',
      onAction: () => {
        const curSkip = store.get('bk_skip', {});
        curSkip[id] = true;
        store.set('bk_skip', curSkip);
        cloudSync.recordState('bk_skip', String(id), true);
        markDirty('booking');
        updateNavBadges();
        showToast('已復原為免預訂');
      }
    });
  }
}

function handleSyncPillClick(el){
  if (el?.dataset?.syncSetup) {
    go('info');
    setTimeout(() => {
      const card = $('#cloudSyncCard');
      if (card) flashHighlight(card);
    }, 80);
    return;
  }
  cloudSync.syncNow(false);
}

function renderBookings(){
  const q = ($('#bq')?.value || '').trim().toLowerCase();
  const notesMap = store.get('bk_notes', {});
  const subChkMap = store.get('bk_sub', {});

  let doneCnt = 0, openWaitCnt = 0, upcomingCnt = 0, skippedCnt = 0;
  BOOKINGS.forEach(b => {
    const st = getBookingStatus(b);
    if (st.isSkipped) skippedCnt++;
    else if (st.isDone) doneCnt++;
    else if (st.isOpen) openWaitCnt++;
    else upcomingCnt++;
  });
  const activeTotal = BOOKINGS.length - skippedCnt;
  const pct = activeTotal > 0 ? Math.round(doneCnt / activeTotal * 100) : 100;
  if (state.bookingStatus === 'skipped' && skippedCnt === 0) state.bookingStatus = 'all';

  const bqOpen = $('#bqWrap') && !$('#bqWrap').hidden;
  const bqActive = bqOpen || !!q;

  $('#bookingDash').innerHTML = `
    <div class="page-hero bk-hero">
      <div class="bk-hero-top">
        <div>
          <h2 class="bk-hero-title">${uiIcon('ticket')}<span>訂票進度 · <b>${doneCnt} / ${activeTotal}</b>（${pct}%）</span></h2>
          <div class="bk-hero-sub"><span>待訂 ${openWaitCnt} · 即將 ${upcomingCnt}${skippedCnt ? ` · 免訂 ${skippedCnt}` : ''} · 點開卡片查看日本時間與備忘錄</span>${cloudSync.pillHtml()}</div>
        </div>
        <div class="bk-hero-actions">
          <button type="button" class="hero-pill-btn ${state.bkCatOpen || state.bookingCat !== 'all' ? 'active' : ''}" id="toggleBkCatBtn" aria-expanded="${state.bkCatOpen}" aria-controls="bookingCatFilters">${uiIcon('filter')}<span>${esc(state.bookingCat === 'all' ? '分類' : state.bookingCat)}</span></button>
          <button type="button" class="hero-pill-btn ${bqActive ? 'active' : ''}" id="toggleBqBtn" aria-expanded="${bqOpen}" aria-controls="bqWrap">${uiIcon('search')}<span>搜本頁</span></button>
          <button type="button" class="hero-pill-btn" id="exportIcsBtn">${uiIcon('download')}<span>匯出 .ics</span></button>
        </div>
      </div>
      <div class="bk-hero-prog" aria-hidden="true"><i style="width:${pct}%"></i></div>
    </div>`;

  const bkSyncPill = $('#bookingDash .sync-pill');
  bkSyncPill?.addEventListener('click', () => handleSyncPillClick(bkSyncPill));
  $('#toggleBkCatBtn').onclick = () => {
    const row = $('#bookingCatFilters'), btn = $('#toggleBkCatBtn');
    state.bkCatOpen = !state.bkCatOpen;
    if (row) row.hidden = !state.bkCatOpen;
    btn?.setAttribute('aria-expanded', String(state.bkCatOpen));
    btn?.classList.toggle('active', state.bkCatOpen || state.bookingCat !== 'all');
    requestAnimationFrame(() => syncHScrollFades($('#v-booking')));
  };
  $('#exportIcsBtn').onclick = downloadAllBookingICS;
  $('#toggleBqBtn').onclick = () => {
    const wrap = $('#bqWrap'), inp = $('#bq'), btn = $('#toggleBqBtn');
    if (!wrap || !inp || !btn) return;
    const opening = wrap.hidden;
    wrap.hidden = !opening;
    btn.setAttribute('aria-expanded', String(opening));
    if (opening){
      btn.classList.add('active');
      setTimeout(() => inp.focus(), 30);
    } else {
      const hadVal = !!inp.value;
      inp.value = '';
      btn.classList.remove('active');
      if (hadVal) renderBookings();
    }
  };

  const stOpts = [
    ['all', `<span>全部 (${activeTotal})</span>`, activeTotal],
    ['open', `${uiIcon('flame')}<span>待訂 (${openWaitCnt})</span>`, openWaitCnt],
    ['upcoming', `${uiIcon('clock')}<span>即將 (${upcomingCnt})</span>`, upcomingCnt],
    ['done', `${uiIcon('check')}<span>已訂 (${doneCnt})</span>`, doneCnt]
  ];
  if (skippedCnt > 0) stOpts.push(['skipped', `${uiIcon('ban')}<span>免預訂 (${skippedCnt})</span>`, skippedCnt]);
  $('#bookingStatusFilters').innerHTML = stOpts.map(([k,l,cnt]) => {
    const dis = cnt === 0 && k !== 'all';
    return `<button type="button" data-bs="${k}" class="${dis?'is-zero':''}" ${dis?'disabled aria-disabled="true"':''} aria-pressed="${state.bookingStatus===k}">${l}</button>`;
  }).join('');
  $('#bookingStatusFilters').querySelectorAll('button').forEach(b => b.onclick = () => { if (b.disabled) return; state.bookingStatus = b.dataset.bs; renderBookings(); });

  const statusBase = BOOKINGS.filter(b => {
    if (state.bookingDay !== 'all' && !b.days.includes(+state.bookingDay)) return false;
    const st = getBookingStatus(b);
    if (state.bookingStatus === 'skipped') return st.isSkipped;
    if (st.isSkipped) return false;
    if (state.bookingStatus === 'open' && (st.isDone || !st.isOpen)) return false;
    if (state.bookingStatus === 'upcoming' && (st.isDone || st.isOpen)) return false;
    if (state.bookingStatus === 'done' && !st.isDone) return false;
    return true;
  });
  const bkCatCounts = {};
  statusBase.forEach(b => bkCatCounts[b.cat] = (bkCatCounts[b.cat] || 0) + 1);
  if (state.bookingCat !== 'all' && !(bkCatCounts[state.bookingCat] > 0)) state.bookingCat = 'all';

  const cats = ['all', '鐵道車票', '高速巴士', '交通／租車', '交通／包車', '景點門票', '餐飲預約'];
  const bkCatEl = $('#bookingCatFilters'), bkCatBtn = $('#toggleBkCatBtn');
  if (bkCatEl) {
    bkCatEl.hidden = !state.bkCatOpen;
    bkCatEl.innerHTML = cats
      .filter(c => c === 'all' || (bkCatCounts[c] || 0) > 0)
      .map(c => {
        const cnt = c === 'all' ? statusBase.length : (bkCatCounts[c] || 0);
        const lbl = c === 'all' ? `全部類別 (${cnt})` : `${c} (${cnt})`;
        return `<button type="button" data-bc="${c}" aria-pressed="${state.bookingCat===c}">${esc(lbl)}</button>`;
      }).join('');
    bkCatEl.querySelectorAll('button').forEach(b => b.onclick = () => { state.bookingCat = b.dataset.bc; renderBookings(); });
  }
  if (bkCatBtn) {
    bkCatBtn.setAttribute('aria-expanded', String(state.bkCatOpen));
    bkCatBtn.classList.toggle('active', state.bkCatOpen || state.bookingCat !== 'all');
    const lblSpan = bkCatBtn.querySelector('span:not(.u-ic)');
    if (lblSpan) lblSpan.textContent = state.bookingCat === 'all' ? '分類' : state.bookingCat;
  }

  const bkRank = st => (st.isSkipped ? 3 : st.isDone ? 2 : st.isOpen ? 0 : 1);
  const filtered = statusBase.filter(b => {
    if (state.bookingCat !== 'all' && b.cat !== state.bookingCat) return false;
    if (q){
      const hay = `${b.id} ${b.title} ${b.dayLabel} ${b.openTwt} ${b.openJst} ${b.note} ${b.cat} ${(b.subItems||[]).join(' ')} ${notesMap[b.id]||''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => {
    const sa = getBookingStatus(a), sb = getBookingStatus(b);
    const diff = bkRank(sa) - bkRank(sb);
    if (diff !== 0) return diff;
    if (!sa.isSkipped && !sa.isDone && !sa.isOpen) {
      const da = (sa.daysUntilOpen ?? 9999) - (sb.daysUntilOpen ?? 9999);
      if (da !== 0) return da;
    }
    return a.id - b.id;
  });

  const topUrgentItem = filtered.find(b => {
    const s = getBookingStatus(b);
    return !s.isSkipped && !s.isDone && s.isOpen;
  }) || filtered.find(b => {
    const s = getBookingStatus(b);
    return !s.isSkipped && !s.isDone;
  });
  const topUrgentId = topUrgentItem ? topUrgentItem.id : null;

  if (state.bookingDay !== 'all'){
    $('#bookingDayBar').innerHTML = `<div class="bk-day-bar">
      <span class="card-hd-ic">${uiIcon('calendar')}<span>僅看「<b>Day ${esc(state.bookingDay)}</b>」相關預訂（共 ${filtered.length} 項）</span></span>
      <button type="button" id="clearBookingDayBtn">${uiIcon('close')}<span>顯示全部</span></button>
    </div>`;
    $('#clearBookingDayBtn').onclick = () => { state.bookingDay = 'all'; renderBookings(); };
  } else {
    $('#bookingDayBar').innerHTML = '';
  }

  $('#bookingGrid').innerHTML = filtered.map(b => {
    const st = getBookingStatus(b);
    const isTopUrgent = b.id === topUrgentId;
    const cardStateCls = st.isSkipped ? 'is-skipped' : st.isDone ? 'is-done' : st.isOpen ? 'is-open' : '';
    const statusBadge = st.isSkipped
      ? `<span class="pill">${uiIcon('ban')}<span>免預訂</span></span>`
      : st.isDone
        ? `<span class="pill done">${uiIcon('check')}<span>已完成</span></span>`
        : st.isOpen
          ? `<span class="pill urgent">${uiIcon('flame')}<span>已開放預訂</span></span>`
          : `<span class="pill upcoming">${uiIcon('clock')}<span>倒數 ${st.daysUntilOpen} 天（${esc(b.openDate.replace(/-/g,'/'))}）</span></span>`;

    const subHtml = b.subItems ? `
      <div class="sub-chk-grid">
        ${b.subItems.map((si, idx) => {
          const sk = `${b.id}-${idx}`;
          return `<label><input type="checkbox" data-sub="${sk}" ${subChkMap[sk]?'checked':''}> <span class="${subChkMap[sk]?'sub-chk-done':''}">${esc(si)}</span></label>`;
        }).join('')}
      </div>` : '';

    const confTxt = (notesMap[b.id] || '').trim() || b.confSummary || '';
    const openFirstLine = (b.openTwt || '').split('\n')[0];
    const isPrebookedText = /已預訂|已訂妥/.test(openFirstLine);
    const canCollapse = st.isDone || st.isSkipped;
    const autoExpandList = state.bookingStatus === 'done' || state.bookingStatus === 'skipped' || state.bookingDay !== 'all' || !!q;

    if (canCollapse && !autoExpandList && !expandedDoneBks.has(b.id)) {
      return `<div class="box bk-card ${cardStateCls} is-bk-collapsed" id="bk-card-${b.id}">
        <button type="button" class="bk-collapsed-btn" data-toggle-bk-expand="${b.id}" aria-expanded="false" aria-label="展開預訂詳情：${esc(b.title)}">
          ${statusBadge}
          <span class="bk-col-body">
            <span class="bk-col-title">${esc(b.title)}</span>
            <span class="bk-col-meta">${esc(confTxt || b.dayLabel)}</span>
          </span>
          <span class="bk-col-chev" aria-hidden="true">${UI_ICONS.chevDown}</span>
        </button>
      </div>`;
    }

    const metaLineHtml = st.isDone
      ? (confTxt
        ? `<div class="bk-open-twt is-confirmed card-hd-ic">${uiIcon('check')}<span>確認資訊：<b>${esc(confTxt)}</b></span></div>`
        : `<div class="bk-open-twt is-confirmed card-hd-ic">${uiIcon('check')}<span>預訂狀態：<b>已完成預訂</b>${!isPrebookedText && openFirstLine ? `（原開放：${esc(openFirstLine)}）` : ''}</span></div>`)
      : (isPrebookedText
        ? `<div class="bk-open-twt card-hd-ic">${uiIcon('clock')}<span>狀態備註：<b>原標記已預訂（目前手動改為待確認）</b></span></div>`
        : `<div class="bk-open-twt card-hd-ic">${uiIcon('clock')}<span>最早可訂：<b>${esc(openFirstLine)}</b></span></div>`);
    const detailsSummary = (b.cal && b.cal.length)
      ? '詳情、備註與行事曆'
      : '詳情、注意事項與備忘';
    const showJstRow = b.openJst && !/^(已預訂|已訂妥)$/.test(b.openJst.trim());

    return `<div class="box bk-card ${cardStateCls}${isTopUrgent ? ' is-top-urgent' : ''}" id="bk-card-${b.id}">
      <div class="bk-card-top">
        ${statusBadge}
        <span class="bk-meta-tag">${esc(b.cat)} · ${esc(b.dayLabel)}</span>
      </div>

      <h3>${esc(b.title)}</h3>
      ${metaLineHtml}

      <div class="bk-perf" aria-hidden="true"></div>

      <div class="bk-actions">
        ${st.isSkipped ? `
          <button type="button" class="btn primary btn-sm" data-skip-bk="${b.id}">${uiIcon('undo')}<span>恢復提醒</span></button>
        ` : `
          <a class="btn ${st.isDone ? '' : 'primary '}btn-sm" href="${esc(b.url)}" target="_blank" rel="noopener">${uiIcon('external')}<span>${st.isDone ? '查看官網 ↗' : '前往預訂 ↗'}</span></a>
          <button type="button" class="btn btn-sm ${st.isDone?'done-soft':'pending-soft'}" data-toggle-bk="${b.chkKey}">
            ${st.isDone ? `${uiIcon('check')}<span>已預訂</span>` : `${uiIcon('pin')}<span>標記已訂</span>`}
          </button>
        `}
        ${canCollapse && !autoExpandList ? `<button type="button" class="bk-collapse-btn" data-toggle-bk-expand="${b.id}" aria-expanded="true">收合</button>` : ''}
      </div>

      <details class="collapsible">
        <summary class="bk-details-summary">${detailsSummary}</summary>
        <div class="bk-details-body">
          ${showJstRow ? `<div class="bk-open-jst card-hd-ic">${uiIcon('clock')}<span>日本時間：${esc(b.openJst)}</span></div>` : ''}
          <div class="tip"><span class="tip-lbl">${uiIcon('alert')}<b>提醒：</b></span><span>${esc(b.note)}</span></div>
          ${subHtml}
          <div class="bk-note-wrap"><input type="text" class="bk-note-inp" data-note-id="${b.id}" value="${esc(notesMap[b.id]||'')}" placeholder="填寫預約編號、訂位時間或備忘錄（自動儲存）…" aria-label="${esc(b.title)} 預約備忘錄" autocomplete="off"><span class="bk-note-saved" aria-live="polite"></span></div>
          <div class="bk-actions">
            ${b.days.slice(0,4).map(dNum => `<button type="button" class="chip-btn" onclick="go('day');selectDay(${dNum-1})">Day ${dNum} →</button>`).join('')}
            ${(b.cal || []).map(ev => `<a class="btn btn-sm" href="${gcalUrl(ev, b)}" target="_blank" rel="noopener">${uiIcon('calendar')}<span>行事曆（${esc(ev.label)}）↗</span></a>`).join('')}
            ${(b.ttIds || []).map(tid => `<button type="button" class="chip-btn" onclick="jumpToTimetableId(${tid})">${uiIcon('clock')}<span>${esc(timetableChipLabel(tid))} →</span></button>`).join('')}
            ${!st.isSkipped && b.tel ? `<a class="btn btn-sm" href="tel:${esc(b.tel)}">${uiIcon('phone')}<span>電話</span></a>` : ''}
            ${!st.isSkipped && !st.isDone ? `<button type="button" class="btn btn-sm" data-skip-bk="${b.id}" title="確定不需預訂此項目，移出提醒清單">${uiIcon('ban')}<span>免預訂</span></button>` : ''}
          </div>
        </div>
      </details>
    </div>`;
  }).join('') || emptyStateHtml({ icon: 'ticket', message: '沒有符合篩選條件的預訂項目。', actionId: 'resetBookingFilterBtn', actionLabel: '顯示全部預訂' });
  $('#resetBookingFilterBtn')?.addEventListener('click', () => {
    state.bookingStatus = 'all'; state.bookingCat = 'all'; state.bookingDay = 'all';
    if ($('#bq')) $('#bq').value = '';
    $('#toggleBqBtn')?.classList.toggle('active', !$('#bqWrap')?.hidden);
    renderBookings();
  });

  $('#bookingGrid').querySelectorAll('[data-toggle-bk-expand]').forEach(btn => {
    btn.onclick = () => {
      const id = +btn.dataset.toggleBkExpand;
      if (expandedDoneBks.has(id)) expandedDoneBks.delete(id);
      else expandedDoneBks.add(id);
      renderBookings();
    };
  });
  $('#bookingGrid').querySelectorAll('[data-toggle-bk]').forEach(btn => {
    btn.onclick = () => toggleBookingDone(btn.dataset.toggleBk);
  });
  $('#bookingGrid').querySelectorAll('[data-skip-bk]').forEach(btn => {
    btn.onclick = () => toggleBookingSkip(+btn.dataset.skipBk);
  });
  const syncNoteDebounced = debounce((id, val, statusEl) => {
    cloudSync.recordState('bk_notes', id, val);
    if (statusEl) {
      statusEl.textContent = '✓ 已儲存';
      clearTimeout(statusEl._saveTimer);
      statusEl._saveTimer = setTimeout(() => { statusEl.textContent = ''; }, 2500);
    }
  }, 500);
  $('#bookingGrid').querySelectorAll('[data-note-id]').forEach(inp => {
    inp.oninput = () => {
      const m = store.get('bk_notes', {});
      m[inp.dataset.noteId] = inp.value;
      store.set('bk_notes', m);
      const statusEl = inp.parentElement?.querySelector('.bk-note-saved');
      if (statusEl) {
        clearTimeout(statusEl._saveTimer);
        statusEl.textContent = '儲存中…';
      }
      syncNoteDebounced(inp.dataset.noteId, inp.value, statusEl);
    };
  });
  $('#bookingGrid').querySelectorAll('[data-sub]').forEach(chk => {
    chk.onchange = () => {
      const m = store.get('bk_sub', {});
      m[chk.dataset.sub] = chk.checked;
      store.set('bk_sub', m);
      cloudSync.recordState('bk_sub', chk.dataset.sub, chk.checked);
      chk.nextElementSibling?.classList.toggle('sub-chk-done', chk.checked);
    };
  });
  requestAnimationFrame(() => syncHScrollFades($('#v-booking')));
}
bindSearchInput($('#bq'), () => {
  const btn = $('#toggleBqBtn');
  if (btn) btn.classList.toggle('active', !$('#bqWrap')?.hidden || !!$('#bq').value.trim());
  renderBookings();
}, 100);

/* =========================================================
   交通時刻表與常用連結查詢功能 (v-transit)
   ========================================================= */
function quickScheduleDayNum(s){
  const m = String(s?.day || '').match(/Day\s*(\d+)/i);
  return m ? +m[1] : null;
}

function buildQuickScheduleTable(dayFilter = state.transitDay){
  const wrap = $('#quickTtWrap');
  if (!wrap) return;
  const targetDay = dayFilter && dayFilter !== 'all' ? +dayFilter : null;
  const rows = targetDay
    ? QUICK_SCHEDULES.filter(s => quickScheduleDayNum(s) === targetDay)
    : QUICK_SCHEDULES;
  const titleEl = $('#quickTtTitle');
  const subEl = $('#quickTtSub');
  if (titleEl) titleEl.innerHTML = targetDay ? `${uiIcon('bolt')}<span>Day ${targetDay} 離線班次速查</span>` : `${uiIcon('bolt')}<span>10 天離線班次速查表</span>`;
  if (subEl) subEl.textContent = targetDay ? '主班次・備案・月台（無網路可查）' : '主班次・備案・月台（無網路可查）';

  if (!rows.length) {
    wrap.innerHTML = `<div class="quick-tt-empty">Day ${targetDay} 為河口湖自駕日（無固定鐵道／巴士班次）。<button type="button" class="chip-btn" onclick="openGuideModal('carNavi')">${uiIcon('route')}<span>河口湖車機導航速查</span></button></div>`;
    return;
  }

  function formatQuickLines(str){
    const s = String(str || '').trim();
    if (!s || s === '—') return esc(s);
    const icMap = { '✈':'plane', '🚆':'transit', '🚅':'transit', '🚃':'transit', '🚌':'bus', '🚐':'bus', '🚕':'taxi', '🚗':'car' };
    return s.split('\n').map(line => {
      const t = line.trim();
      const m = t.match(/^(\u2708\uFE0F?|🚆|🚅|🚃|🚌|🚐|🚕|🚗)\s*(.+)$/);
      if (!m) return `<span class="qt-line"><span>${esc(t)}</span></span>`;
      const key = icMap[m[1].replace(/\uFE0F/g, '')] || 'transit';
      return `<span class="qt-line">${uiIcon(key)}<span>${esc(m[2])}</span></span>`;
    }).join('');
  }

  wrap.innerHTML = `
    <table class="quick-tt-table">
      <thead>
        <tr><th>行程日</th><th>區間／路線</th><th>主班次（時刻與月台）</th><th>備案班次</th><th>購票／IC卡注意事項</th></tr>
      </thead>
      <tbody>
        ${rows.map(s => `<tr>
          <td class="quick-tt-day">${esc(s.day)}</td>
          <td class="quick-tt-route">${esc(s.route)}</td>
          <td class="quick-tt-pre">${formatQuickLines(s.main)}</td>
          <td class="quick-tt-backup">${formatQuickLines(s.backup)}</td>
          <td>${esc(s.note)}</td>
        </tr>`).join('')}
      </tbody>
    </table>
    <div class="quick-tt-cards">
      ${rows.map(s => `<div class="quick-tt-card">
        <div class="quick-tt-card-hd"><b>${esc(s.day)}</b><span class="quick-tt-card-route">${esc(s.route)}</span></div>
        <div class="quick-tt-card-main">${formatQuickLines(s.main)}</div>
        ${s.backup && s.backup !== '—' ? `<div class="quick-tt-card-sub">備案：${formatQuickLines(s.backup)}</div>` : ''}
        ${s.note ? `<div class="quick-tt-card-sub">備註：${esc(s.note)}</div>` : ''}
      </div>`).join('')}
    </div>`;
}
$('#toggleQuickTtBtn').onclick = () => {
  const el = $('#quickTtWrap'), btn = $('#toggleQuickTtBtn');
  if (!el || !btn) return;
  const opening = el.hidden;
  el.hidden = !opening;
  btn.innerHTML = `<span>${opening ? '收合' : '展開'}</span><span class="u-ic toggle-chev" aria-hidden="true">${UI_ICONS.chevDown}</span>`;
  btn.setAttribute('aria-expanded', String(opening));
  btn.classList.toggle('active', opening);
};

const TT_CAT_ICONS = {
  '國際航班': 'plane',
  '新幹線': 'transit',
  '鐵道電車': 'transit',
  '高速／接駁巴士': 'bus',
  '觀光／路線公車': 'bus',
  '自駕／景點設施': 'car'
};

function scrollActiveFilter(sel, smooth = true){
  requestAnimationFrame(() => {
    const box = $(sel);
    if (!box || typeof box.scrollTo !== 'function' || !box.clientWidth) return;
    const active = box.querySelector('[aria-pressed="true"]');
    if (!active) return;
    const br = box.getBoundingClientRect();
    const ar = active.getBoundingClientRect();
    const targetLeft = box.scrollLeft + (ar.left - br.left) - (box.clientWidth - ar.width) / 2;
    box.scrollTo({left: Math.max(0, targetLeft), behavior: smooth ? 'smooth' : 'auto'});
  });
}

function renderTimetables(){
  const q = ($('#tq')?.value || '').trim().toLowerCase();
  buildQuickScheduleTable(state.transitDay);

  const dayBase = state.transitDay === 'all' ? TIMETABLES : TIMETABLES.filter(t => t.days.includes(+state.transitDay));
  const catCounts = {};
  dayBase.forEach(t => catCounts[t.cat] = (catCounts[t.cat]||0) + 1);
  if (state.transitCat !== 'all' && !(catCounts[state.transitCat] > 0)) state.transitCat = 'all';

  const catOpts = [
    ['all', `<span>全部 (${dayBase.length})</span>`, dayBase.length],
    ...Object.keys(TT_CAT_ICONS).map(c => [c, `${uiIcon(TT_CAT_ICONS[c])}<span>${esc(c)} (${catCounts[c]||0})</span>`, catCounts[c]||0])
  ];
  const ttCatActive = !!(state.ttCatOpen || state.transitCat !== 'all');
  const ttCatEl = $('#transitCatFilters');
  if (ttCatEl) {
    ttCatEl.hidden = !state.ttCatOpen;
    ttCatEl.innerHTML = catOpts
      .filter(([k, , cnt]) => k === 'all' || cnt > 0)
      .map(([k,l]) => `<button type="button" data-tc="${k}" aria-pressed="${state.transitCat===k}">${l}</button>`).join('');
    ttCatEl.querySelectorAll('button').forEach(b => b.onclick = () => { state.transitCat = b.dataset.tc; renderTimetables(); });
  }
  const ttCatBtn = $('#toggleTtCatBtn');
  if (ttCatBtn) {
    ttCatBtn.setAttribute('aria-expanded', String(state.ttCatOpen));
    ttCatBtn.classList.toggle('active', ttCatActive);
    const lblSpan = ttCatBtn.querySelector('span:not(.u-ic)');
    if (lblSpan) lblSpan.textContent = state.transitCat === 'all' ? '分類' : state.transitCat;
  }

  const dayOpts = [['all','全部'], ...DAYS.map((d,i) => [String(i+1), dayChipLabel(d, i)])];
  $('#transitDayFilters').innerHTML = dayOpts.map(([k,l]) => `<button type="button" data-td="${k}" aria-pressed="${state.transitDay===k}">${esc(l)}</button>`).join('');
  $('#transitDayFilters').querySelectorAll('button').forEach(b => b.onclick = () => { state.transitDay = b.dataset.td; renderTimetables(); });
  scrollActiveFilter('#transitDayFilters');

  const filtered = dayBase.filter(t => {
    if (state.transitCat !== 'all' && t.cat !== state.transitCat) return false;
    if (q){
      const hay = `#${t.id} ${t.id} ${t.cat} ${t.title} ${t.dayLabel} ${t.note} ${t.url}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if ($('#transitCount')) $('#transitCount').textContent = `顯示 ${filtered.length} / ${TIMETABLES.length} 條路線`;

  $('#transitGrid').innerHTML = filtered.map(t => {
    const isPdf = /\.pdf($|\?)/i.test(t.url);
    const bk = t.bkId ? BOOKINGS.find(b => b.id === t.bkId) : null;
    const ic = TT_CAT_ICONS[t.cat] || 'transit';
    const linkedMaps = (typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : []).filter(m => (m.ttIds || []).includes(t.id));

    return `<div class="box tt-card" id="tt-card-${t.id}">
      <div class="tt-card-top">
        <span class="tt-meta-lbl">${uiIcon(ic)}<span>${esc(t.cat)} · ${esc(t.dayLabel)}</span></span>
        ${isPdf ? `<span class="pill urgent">${uiIcon('download')}<span>PDF 時刻表</span></span>` : ''}
      </div>

      <h3>${esc(t.title)}</h3>
      <div class="tt-note">${esc(t.note)}</div>

      <div class="tt-card-foot">
        <a class="btn btn-sm" href="${esc(t.url)}" target="_blank" rel="noopener">${uiIcon('external')}<span>時刻表／官網 ↗</span></a>
        <div class="tt-card-links">
          ${linkedMaps.slice(0, 2).map(m => `<button type="button" class="chip-btn" onclick="openMapViewer('${esc(m.id)}')">${uiIcon('map')}<span>${esc(mapShortTitle(m))}</span></button>`).join('')}
          ${t.days.map(dNum => `<button type="button" class="chip-btn" onclick="go('day');selectDay(${dNum-1})">Day ${dNum} →</button>`).join('')}
          ${bk ? `<button type="button" class="chip-btn" onclick="jumpToBooking(${bk.id})">${uiIcon('ticket')}<span>${esc(bookingChipLabel(bk.id))}</span></button>` : ''}
        </div>
      </div>
    </div>`;
  }).join('') || emptyStateHtml({ icon: 'transit', message: '沒有符合篩選條件的交通時刻表，請嘗試切換天數、分類或清除搜尋關鍵字。', actionId: 'resetTransitFilterBtn', actionLabel: '重設篩選條件' });
  $('#resetTransitFilterBtn')?.addEventListener('click', () => {
    state.transitDay = 'all'; state.transitCat = 'all';
    if ($('#tq')) $('#tq').value = '';
    renderTimetables();
  });
  requestAnimationFrame(() => syncHScrollFades($('#v-transit')));
}
bindSearchInput($('#tq'), renderTimetables, 100);

/* =========================================================
   推薦餐廳指南 (v-food) & 點餐溝通卡
   ========================================================= */
const phraseState = { adults: 4, kids: 2, currentJa: '' };

function getDynamicPhrase(p){
  const a = phraseState.adults, k = phraseState.kids, total = a + k;
  if (p.id === 'party') {
    const zhSub = k > 0 ? `大人 ${a} 位、小孩 ${k} 位` : `大人 ${a} 位`;
    const jaSub = k > 0 ? `大人${a}名、子ども${k}名` : `大人${a}名`;
    const roSub = k > 0 ? `otona ${a}-mei, kodomo ${k}-mei` : `otona ${a}-mei`;
    return {
      ...p,
      zh: `我們共 ${total} 位（${zhSub}），請問可以安排座位嗎？`,
      ja: `全部で${total}名です（${jaSub}）。座れますか？`,
      ro: `Zenbu de ${total}-mei desu (${roSub}). Suwaremasu ka?`
    };
  }
  if (p.id === 'together') {
    return {
      ...p,
      zh: `我們有 ${total} 位，請問可以安排相鄰座位或併桌嗎？`,
      ja: `${total}名なのですが、近くの席かテーブルをくっつけることはできますか？`,
      ro: `${total}-mei nano desu ga, chikaku no seki ka teeburu wo kuttsukeru koto wa dekimasu ka?`
    };
  }
  return p;
}

function openPhraseModal(p){
  if (!p) return;
  const item = getDynamicPhrase(p);
  phraseState.currentJa = item.ja;
  $('#mZh').textContent = item.zh;
  $('#mJa').textContent = item.ja;
  $('#mRo').textContent = item.ro || '';
  $('#mRo').style.display = item.ro ? 'block' : 'none';
  openModal('#phraseModal');
}

function speakJapanese(text){
  if (!text) return;
  if (!('speechSynthesis' in window)) { showToast('此瀏覽器不支援語音朗讀'); return; }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch (e) {
    showToast('語音播放失敗，可直接出示畫面給店員看');
  }
}

$('#adultMinus').onclick = () => { phraseState.adults = Math.max(1, phraseState.adults - 1); renderPhraseHub(); };
$('#adultPlus').onclick = () => { phraseState.adults = Math.min(12, phraseState.adults + 1); renderPhraseHub(); };
$('#kidMinus').onclick = () => { phraseState.kids = Math.max(0, phraseState.kids - 1); renderPhraseHub(); };
$('#kidPlus').onclick = () => { phraseState.kids = Math.min(10, phraseState.kids + 1); renderPhraseHub(); };
$('#speakPhraseBtn').onclick = () => speakJapanese(phraseState.currentJa);
bindModal('#phraseModal', '#closeModalBtn', () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); });

function renderFood(){
  const q = ($('#fq')?.value || '').trim().toLowerCase();
  const dayOpts = [['all','全部'], ...DAYS.map((d,i) => [String(i), dayChipLabel(d, i)])];
  $('#foodDayFilters').innerHTML = dayOpts.map(([k,l]) => `<button type="button" data-fd="${k}" aria-pressed="${state.foodDay===k}">${esc(l)}</button>`).join('');
  $('#foodDayFilters').querySelectorAll('button').forEach(b => b.onclick = () => { state.foodDay = b.dataset.fd; renderFood(); });
  scrollActiveFilter('#foodDayFilters');

  const totalMealsAll = DAYS.reduce((acc, d) => acc + (d.meals ? d.meals.length : 0), 0);
  const tierCounts = { all: 0, A: 0, B: 0, C: 0, tablet: 0 };
  DAYS.forEach((d,i) => {
    if (state.foodDay !== 'all' && +state.foodDay !== i) return;
    (d.meals || []).forEach(m => {
      m.tiers.forEach(tb => {
        const blockTiers = mealBlockTiers(tb);
        tb.list.forEach(r => {
          const hay = (r.name + ' ' + r.note + ' ' + m.slot + ' ' + tb.label).toLowerCase();
          if (q && !hay.includes(q)) return;
          tierCounts.all++;
          if (blockTiers.includes('A')) tierCounts.A++;
          if (blockTiers.includes('B')) tierCounts.B++;
          if (blockTiers.includes('C')) tierCounts.C++;
          if (/(中文|繁中|中英|三語|平板|多語|觸控|售票機)/.test(hay)) tierCounts.tablet++;
        });
      });
    });
  });
  if (state.foodTier !== 'all' && !(tierCounts[state.foodTier] > 0)) state.foodTier = 'all';

  const tierOpts = [
    ['all', `全部 (${tierCounts.all})`, tierCounts.all],
    ['A', `A 級名店 (${tierCounts.A})`, tierCounts.A],
    ['B', `B 級連鎖 (${tierCounts.B})`, tierCounts.B],
    ['C', `C 級快餐 (${tierCounts.C})`, tierCounts.C],
    ['tablet', `${uiIcon('tablet')}<span>中文點餐 (${tierCounts.tablet})</span>`, tierCounts.tablet]
  ];
  const fdTierActive = !!(state.fdTierOpen || state.foodTier !== 'all');
  const fdTierEl = $('#foodTierFilters');
  if (fdTierEl) {
    fdTierEl.hidden = !state.fdTierOpen;
    fdTierEl.innerHTML = tierOpts
      .filter(([k, , cnt]) => k === 'all' || cnt > 0)
      .map(([k,l]) => `<button type="button" data-ft="${k}" aria-pressed="${state.foodTier===k}">${l}</button>`).join('');
    fdTierEl.querySelectorAll('button').forEach(b => b.onclick = () => { state.foodTier = b.dataset.ft; renderFood(); });
  }
  const fdTierBtn = $('#toggleFdTierBtn');
  if (fdTierBtn) {
    fdTierBtn.setAttribute('aria-expanded', String(state.fdTierOpen));
    fdTierBtn.classList.toggle('active', fdTierActive);
    const fdTierLbl = { A: 'A 級名店', B: 'B 級連鎖', C: 'C 級快餐', tablet: '中文點餐' }[state.foodTier] || '分級';
    const lblSpan = fdTierBtn.querySelector('span:not(.u-ic)');
    if (lblSpan) lblSpan.textContent = fdTierLbl;
  }

  const cards = [];
  DAYS.forEach((d,i) => {
    if (state.foodDay !== 'all' && +state.foodDay !== i) return;
    (d.meals || []).forEach(m => {
      const filteredTiers = m.tiers.map(tb => {
        const blockTiers = mealBlockTiers(tb);
        if ((state.foodTier === 'A' || state.foodTier === 'B' || state.foodTier === 'C') && !blockTiers.includes(state.foodTier)) return null;
        const list = tb.list.filter(r => {
          const hay = (r.name + ' ' + r.note + ' ' + m.slot + ' ' + tb.label).toLowerCase();
          if (state.foodTier === 'tablet' && !/(中文|繁中|中英|三語|平板|多語|觸控|售票機)/.test(hay)) return false;
          if (q && !hay.includes(q)) return false;
          return true;
        });
        return list.length ? {...tb, list} : null;
      }).filter(Boolean);

      if (filteredTiers.length){
        cards.push(`<div class="box food-card">
          <div class="food-card-top">
            <span class="food-day-lbl">Day ${i+1}・${fmtDate(d)}</span>
            <button type="button" class="chip-btn" onclick="go('day');selectDay(${i})">Day ${i+1} 行程 →</button>
          </div>
          <h3>${esc(m.slot.replace(/^(?:🌞|\u2600\uFE0F?|🌙)\s*/,''))}</h3>
          ${renderMealTiersHTML({tiers: filteredTiers}, d.map)}
        </div>`);
      }
    });
  });

  if ($('#foodCount')) $('#foodCount').textContent = `顯示 ${cards.length} / ${totalMealsAll} 餐推薦`;
  $('#foodGrid').classList.toggle('food-single', cards.length === 1);
  $('#foodGrid').innerHTML = cards.join('') || emptyStateHtml({ icon: 'food', message: '沒有符合篩選條件的推薦餐廳，請嘗試切換篩選或清除關鍵字。', actionId: 'resetFoodFilterBtn', actionLabel: '顯示全部餐廳' });
  $('#resetFoodFilterBtn')?.addEventListener('click', () => {
    state.foodDay = 'all'; state.foodTier = 'all';
    if ($('#fq')) $('#fq').value = '';
    renderFood();
  });
  requestAnimationFrame(() => syncHScrollFades($('#v-food')));
}
bindSearchInput($('#fq'), renderFood, 100);

/* =========================================================
   全站搜尋彈窗（涵蓋行程、訂票提醒、時刻表與推薦餐廳）
   ========================================================= */
bindSearchInput($('#q'), e => {
  const q = e.target.value.trim();
  if (!q){ $('#results').innerHTML=''; $('#searchHint').style.display=''; return; }
  const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), 'gi');
  const dayTypeIcon = { flight:'plane', transit:'transit', sight:'map', food:'food', hotel:'hotel', event:'pin' };
  const hits = [];
  DAYS.forEach((d,i) => {
    d.parsed.forEach((p, itemIdx) => {
      const fullTxt = p.text + ' ' + p.tips.map(t=>t.text).join(' ');
      if (re.test(fullTxt)) hits.push({kind:'day', i, itemIdx, label:`Day ${i+1}・${fmtDate(d)}・${p.time}`, iconKey: dayTypeIcon[p.type] || 'pin', txt:p.text.replace(/[【】]/g,'') + (p.tips.length ? '（' + p.tips.map(t=>t.text).join('；') + '）' : '')});
      re.lastIndex=0;
    });
    (d.meals || []).forEach(m => m.tiers.forEach(tb => tb.list.forEach(r => {
      const rTxt = `${m.slot.replace(/^(?:☀️|🌙)\s*/, '')}｜${r.name}（${r.note}）`;
      if (re.test(rTxt)) hits.push({kind:'food', i, name:r.name, label:`Day ${i+1}・${fmtDate(d)}・推薦餐廳`, iconKey:'food', txt:rTxt});
      re.lastIndex=0;
    })));
  });
  BOOKINGS.forEach(b => {
    const bTxt = `訂票提醒 #${b.id}｜${b.title}（最早可訂：${b.openTwt}｜${b.note}）`;
    if (re.test(bTxt)) hits.push({kind:'booking', id:b.id, label:`訂票與預訂清單 #${b.id}・${b.dayLabel}`, iconKey:'ticket', txt:bTxt});
    re.lastIndex=0;
  });
  TIMETABLES.forEach(t => {
    const tTxt = `時刻表 #${t.id} [${t.cat}]｜${t.title}（${t.note}）`;
    if (re.test(tTxt)) hits.push({kind:'transit', id:t.id, label:`交通時刻表 #${t.id}・${t.dayLabel}`, iconKey:'transit', txt:tTxt});
    re.lastIndex=0;
  });
  (typeof TRIP_MAPS !== 'undefined' ? TRIP_MAPS : []).forEach(m => {
    const mTxt = `${m.title}｜${m.subtitle}（${m.keywords}）`;
    if (re.test(mTxt)) hits.push({kind:'map', id:m.id, label:`地圖與圖表・${m.dayLabel}・${m.cat}`, iconKey:'mapFold', txt:`${m.title} — ${m.subtitle}`});
    re.lastIndex=0;
  });
  const highlight = txt => {
    let out = '', last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(txt)) !== null) {
      out += esc(txt.slice(last, m.index)) + `<mark>${esc(m[0])}</mark>`;
      last = m.index + m[0].length;
      if (!m[0].length) re.lastIndex++;
    }
    return out + esc(txt.slice(last));
  };
  $('#searchHint').style.display = 'none';
  if (!hits.length) {
    $('#results').innerHTML = emptyStateHtml({ icon: 'search', message: `找不到包含「${q}」的行程、餐廳、訂票、時刻表或地圖。`, actionId: 'clearGlobalSearchBtn', actionLabel: '清除關鍵字' });
    $('#clearGlobalSearchBtn')?.addEventListener('click', () => {
      if ($('#q')) $('#q').value = '';
      $('#results').innerHTML = '';
      $('#searchHint').style.display = '';
      $('#q')?.focus();
    });
    return;
  }
  $('#results').innerHTML = `<p class="search-count">找到 ${hits.length} 筆結果</p>` + hits.map((h, idx) =>
    `<button type="button" class="r" data-hit="${idx}"><small>${esc(h.label)}</small><span class="search-r-row">${uiIcon(h.iconKey)}<span>${highlight(h.txt)}</span></span></button>`).join('');
  $('#results').querySelectorAll('.r').forEach(b => b.onclick = () => {
    const h = hits[+b.dataset.hit];
    closeModal('#searchModal', { keepHistory: true });
    if (h.kind === 'booking') jumpToBooking(h.id);
    else if (h.kind === 'transit') jumpToTimetableId(h.id);
    else if (h.kind === 'map') openMapViewer(h.id);
    else if (h.kind === 'food') {
      state.foodDay = String(h.i);
      state.foodTier = 'all';
      if ($('#fq')) $('#fq').value = '';
      renderFood();
      go('food');
      setTimeout(() => {
        const items = [...document.querySelectorAll('#foodGrid .meal-item')];
        const targetName = String(h.name || '').trim();
        const firstSeg = targetName.split(/[／/]/)[0].trim();
        const matchItem = items.find(li => {
          const btns = [...li.querySelectorAll('.meal-place-btn')];
          return btns.some(btn => {
            const pn = (btn.dataset.placeName || '').trim();
            return pn === targetName || pn === firstSeg || (pn && targetName.includes(pn));
          }) || li.textContent.includes(targetName);
        });
        if (matchItem) flashHighlight(matchItem);
      }, 90);
    } else {
      state.filter = 'all';
      go('day');
      selectDay(h.i);
      if (typeof h.itemIdx === 'number') {
        expandedPastKeys.add(`d${h.i}-i${h.itemIdx}`);
        renderDay();
        setTimeout(() => {
          const el = document.getElementById(`ev-d${h.i}-i${h.itemIdx}`);
          const card = el?.querySelector('.card') || el;
          if (card) flashHighlight(card);
        }, 90);
      }
    }
  });
}, 100);

/* =========================================================
   住宿 ＆ 大行李動線
   ========================================================= */
function renderHotels(){
  const hotelCards = HOTELS.map(h => `
    <div class="box hotel-card">
      <div class="hotel-top">
        <span class="pill area">${uiIcon('hotel')}<span>${esc(h.nights)}</span></span>
        <span class="hotel-dates">${esc(h.dates)} · ${esc(h.area)}</span>
      </div>
      <div class="hotelname">${esc(h.name)}</div>
      <div class="hotel-meta">
        ${h.address ? `<div class="hotel-meta-row"><span class="card-hd-ic">${uiIcon('map')}<span>${esc(h.address).replace(/\d+(?:-\d+)+/g, m => `<span class="nowrap-num">${m}</span>`)}</span></span><button type="button" class="hotel-copy" data-copy="${esc(h.address)}" title="複製地址">${uiIcon('copy')}<span>複製</span></button></div>` : ''}
        ${h.tel ? `<div class="hotel-meta-row"><a class="card-hd-ic" href="tel:${esc(h.tel.replace(/[^+\d]/g,''))}">${uiIcon('phone')}<span>${esc(h.tel)}</span></a></div>` : ''}
      </div>
      <div class="hotel-note">${esc(h.note)}</div>
      <div class="hotel-btns">
        <a class="btn primary" href="${mapUrl(h.name)}" target="_blank" rel="noopener">${uiIcon('map')}<span>Google 地圖 ↗</span></a>
        <button type="button" class="btn" onclick="openTaxiModal('${h.key}')">${uiIcon('taxi')}<span>秀給司機看</span></button>
      </div>
    </div>`).join('');

  const luggageCard = `
    <div class="box luggage-card">
      <h3><span class="card-hd-ic">${uiIcon('bag')}</span><span>大行李寄送與轉乘動線</span></h3>
      <ul>
        <li><b>Day 1（2/1）</b>：京成上野「池の端口」分搭 2 台計程車至 MIMARU（約 5 分，¥800／台）。</li>
        <li><b>Day 2 晚（2/2）第一段黑貓</b>：MIMARU 櫃檯寄大行李直送 <b>Fuji View Hotel</b>（指定 2/5），只留 2 晚輕裝。</li>
        <li><b>Day 3（2/3）</b>：08:30 舒適 10 座包車（<code>#26KK222674165</code>）輕裝直赴輕井澤、15:30–16:00 西館 Check-in。</li>
        <li><b>Day 5（2/5）</b>：輕裝搭新幹線＋東京站八重洲南口 8 番富士急巴士 119 號（行動電源一律隨身）。</li>
        <li><b>Day 7 早（2/7）第二段黑貓</b>：Fuji View 櫃檯寄大行李直送 <b>&amp;Here TOKYO UENO</b>（指定 2/8）。</li>
        <li><b>Day 8（2/8）</b>：08:15 送家人至河口湖站 → 駕駛 ENEOS 加油、08:45 Toyota（船津4657）還車步行 7 分會合（若有大行李，東京站日本橋口搭 2 台計程車至 &amp;Here）。</li>
      </ul>
    </div>`;

  $('#hotels').innerHTML = hotelCards + luggageCard;
  $('#hotels').querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
    navigator.clipboard?.writeText(b.dataset.copy).then(() => showToast('已複製飯店地址'), () => showToast('複製失敗'));
  });
}

/* =========================================================
   旅遊建議攜帶物品 ＆ 自訂清單（住宿＆資訊子分頁）
   ========================================================= */
function loadCustomChecks(){
  const raw = store.get('custom_chk', []);
  if (!Array.isArray(raw)) return [];
  let changed = false;
  let chkChanged = false;
  const done = store.get('chk', {});
  const items = raw.map((it, j) => {
    if (typeof it === 'string'){
      changed = true;
      const id = `c_${Date.now().toString(36)}_${j}_${Math.random().toString(36).slice(2, 6)}`;
      const oldKey = `c-${j}`;
      if (oldKey in done){
        done[id] = !!done[oldKey];
        delete done[oldKey];
        chkChanged = true;
      }
      return { id, text: it };
    }
    if (it && typeof it === 'object' && it.text){
      if (!it.id || !/^c_[a-zA-Z0-9_-]+$/.test(it.id)){
        changed = true;
        return { id: `c_${Date.now().toString(36)}_${j}_${Math.random().toString(36).slice(2, 6)}`, text: String(it.text) };
      }
      return { id: it.id, text: String(it.text) };
    }
    changed = true;
    return null;
  }).filter(Boolean);
  if (changed) store.set('custom_chk', items);
  if (chkChanged) store.set('chk', done);
  return items;
}

function renderChecks(){
  const custom = loadCustomChecks();
  const done = store.get('chk', {});
  const groups = [];

  groups.push({
    icon: uiIcon('backpack'),
    title: '建議攜帶物品',
    open: true,
    items: PACKING.map((t,j) => ({id:`p${j}`, t}))
  });
  if (custom.length){
    groups.push({
      icon: uiIcon('bag'),
      title: '自訂攜帶與待辦項目',
      open: true,
      items: custom.map(it => ({id: it.id, t: it.text, customId: it.id}))
    });
  }

  $('#filterUncheckedBtn').textContent = state.onlyUnchecked ? '顯示全部' : '僅看未完成';
  $('#filterUncheckedBtn').classList.toggle('active', state.onlyUnchecked);

  $('#checks').innerHTML = groups.map(g => {
    const visibleItems = state.onlyUnchecked ? g.items.filter(it => !done[it.id]) : g.items;
    if (!visibleItems.length) return '';
    const doneCnt = g.items.filter(it => done[it.id]).length;
    const isOpen = g.open || state.onlyUnchecked;
    return `<div class="box"><details class="pack-details" ${isOpen ? 'open' : ''}>
      <summary>
        <span class="inline-ic">${g.icon || ''}<span>${esc(g.title)}</span></span>
        <span class="pill ${doneCnt===g.items.length?'done':''}">${doneCnt} / ${g.items.length}</span>
      </summary>
      <div class="pack-list">${visibleItems.map(it =>
        `<label class="check ${done[it.id]?'done':''}">
          <input type="checkbox" data-id="${esc(it.id)}" ${done[it.id]?'checked':''}>
          <span>${esc(it.t)}</span>
          ${it.customId ? `<button type="button" class="del-btn" data-del-id="${esc(it.customId)}" aria-label="刪除此自訂項目" title="刪除此自訂項目">${uiIcon('trash')}</button>` : ''}
        </label>`).join('')}</div>
    </details></div>`;
  }).join('') || emptyStateHtml({ icon: 'check', message: '太棒了！所有攜帶物品皆已打包完成！', actionId: 'showAllPackBtn', actionLabel: '顯示全部清單' });
  $('#showAllPackBtn')?.addEventListener('click', () => { state.onlyUnchecked = false; renderChecks(); });

  const allIds = groups.flatMap(g => g.items.map(it => it.id));
  const total = allIds.length;
  const upd = () => {
    const s = store.get('chk', {});
    const c = allIds.filter(id => s[id]).length;
    const pct = total ? Math.round(c / total * 100) : 0;
    $('#progtxt').textContent = `${c} / ${total}`;
    if ($('#progpct')) $('#progpct').textContent = `${pct}%`;
    $('#progbar').style.width = `${pct}%`;
  };
  $('#checks').querySelectorAll('input[type=checkbox]').forEach(inp => inp.onchange = () => {
    const s = store.get('chk', {}); s[inp.dataset.id] = inp.checked; store.set('chk', s);
    if (state.onlyUnchecked) renderChecks();
    else { inp.closest('.check').classList.toggle('done', inp.checked); upd(); }
  });
  $('#checks').querySelectorAll('[data-del-id]').forEach(btn => btn.onclick = e => {
    e.preventDefault();
    const delId = btn.dataset.delId;
    const arr = loadCustomChecks();
    const pos = arr.findIndex(x => x.id === delId);
    if (pos < 0) return;
    const [removed] = arr.splice(pos, 1);
    const s = store.get('chk', {});
    const wasDone = !!s[delId];
    delete s[delId];
    store.set('custom_chk', arr);
    store.set('chk', s);
    renderChecks();
    showToast(`已刪除「${removed.text}」`, {
      duration: 5000,
      actionLabel: '復原',
      onAction: () => {
        const curArr = loadCustomChecks();
        if (!curArr.some(x => x.id === removed.id)){
          curArr.splice(Math.min(pos, curArr.length), 0, removed);
          store.set('custom_chk', curArr);
        }
        if (wasDone){
          const curChk = store.get('chk', {});
          curChk[removed.id] = true;
          store.set('chk', curChk);
        }
        renderChecks();
        showToast('已復原自訂項目');
      }
    });
  });
  upd();
}

$('#addCustomChkBtn').onclick = () => {
  const inp = $('#customChkInput');
  const v = inp.value.trim();
  if (!v) return;
  const arr = loadCustomChecks();
  const id = `c_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  arr.push({ id, text: v });
  store.set('custom_chk', arr);
  inp.value = '';
  renderChecks();
};
$('#customChkInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('#addCustomChkBtn').click(); });
$('#filterUncheckedBtn').onclick = () => { state.onlyUnchecked = !state.onlyUnchecked; renderChecks(); };
$('#resetChk').onclick = async () => {
  const ok = await openConfirmDialog({
    title: '重設攜帶物品',
    message: '確定要清除所有攜帶物品的勾選紀錄嗎？',
    confirmText: '確認清除',
    danger: true
  });
  if (ok){
    const s = store.get('chk', {});
    const removed = {};
    Object.keys(s).forEach(k => {
      if (/^(p\d+|c[-_][a-zA-Z0-9_-]+)$/.test(k)) {
        removed[k] = s[k];
        delete s[k];
      }
    });
    store.set('chk', s);
    renderChecks();
    showToast('已重設攜帶物品勾選紀錄', {
      duration: 5000,
      actionLabel: '復原',
      onAction: () => {
        const cur = store.get('chk', {});
        Object.assign(cur, removed);
        store.set('chk', cur);
        renderChecks();
        showToast('已復原攜帶物品勾選紀錄');
      }
    });
  }
};

/* =========================================================
   Firebase Firestore 雲端同步引擎（REST API，離線優先＋逐筆合併）
   ========================================================= */
const cloudSync = (() => {
  let syncing = false;
  let lastStatus = 'idle'; // idle | syncing | ok | err
  let lastErrMsg = '';
  let lastSyncTs = store.get('sync_last_ts', 0);

  const getCfg = () => {
    const saved = store.get('fb_cfg', {});
    const savedProj = (saved.projectId || '').trim();
    return {
      projectId: (savedProj && savedProj !== '2027springtrip' ? savedProj : APP_CONFIG.firebase.projectId || '').trim(),
      apiKey: (saved.apiKey || APP_CONFIG.firebase.apiKey || '').trim(),
      room: (saved.room || '').trim().replace(/[^a-zA-Z0-9_-]/g, '')
    };
  };
  const isReady = () => { const c = getCfg(); return !!(c.projectId && c.room); };
  const getPending = () => store.get('sync_pending', { stateKeys: [], expIds: [] });
  const setPending = p => store.set('sync_pending', p);
  const getMeta = () => store.get('sync_meta', {});
  const setMeta = m => store.set('sync_meta', m);

  const baseUrl = () => {
    const { projectId } = getCfg();
    return `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents`;
  };
  const qsKey = () => {
    const { apiKey } = getCfg();
    return apiKey ? `key=${encodeURIComponent(apiKey)}` : '';
  };

  function toFsVal(v){
    if (v === null || v === undefined) return { nullValue: null };
    if (typeof v === 'boolean') return { booleanValue: v };
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    if (typeof v === 'string') return { stringValue: v };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(toFsVal) } };
    if (typeof v === 'object') {
      const fields = {};
      Object.entries(v).forEach(([k, val]) => { if (val !== undefined) fields[k] = toFsVal(val); });
      return { mapValue: { fields } };
    }
    return { stringValue: String(v) };
  }
  function fromFsVal(fv){
    if (!fv || typeof fv !== 'object') return undefined;
    if ('nullValue' in fv) return null;
    if ('booleanValue' in fv) return fv.booleanValue;
    if ('integerValue' in fv) return Number(fv.integerValue);
    if ('doubleValue' in fv) return Number(fv.doubleValue);
    if ('stringValue' in fv) return fv.stringValue;
    if ('arrayValue' in fv) return (fv.arrayValue.values || []).map(fromFsVal);
    if ('mapValue' in fv) {
      const out = {};
      Object.entries(fv.mapValue.fields || {}).forEach(([k, val]) => { out[k] = fromFsVal(val); });
      return out;
    }
    return undefined;
  }

  const encodeField = k => k.replace(/[^a-zA-Z0-9_]/g, c => '_' + c.charCodeAt(0).toString(16) + '_');
  const syncPillContent = (pendCnt) => syncing ? `${uiIcon('refresh')}<span>同步中</span>`
    : lastStatus === 'err' ? `<span>⚠️ 同步失敗</span>`
    : pendCnt > 0 ? `${uiIcon('clock')}<span>待上傳 (${pendCnt})</span>`
    : `${uiIcon('cloud')}<span>已同步</span>`;

  const refreshPills = () => {
    document.querySelectorAll('.sync-pill:not(.is-local)').forEach(el => {
      const p = getPending();
      const pendCnt = p.stateKeys.length + p.expIds.length;
      el.classList.toggle('pending', pendCnt > 0 && lastStatus !== 'err');
      el.classList.toggle('err', lastStatus === 'err');
      el.innerHTML = syncPillContent(pendCnt);
    });
    const stEl = $('#cloudStatusText');
    if (stEl) stEl.textContent = statusSummary();
  };

  function statusSummary(){
    const c = getCfg();
    if (!c.projectId) return '尚未設定 Firebase Project ID';
    if (!c.room) return '尚未加入家族同步房間';
    const p = getPending();
    const pendCnt = p.stateKeys.length + p.expIds.length;
    const tStr = lastSyncTs ? new Date(lastSyncTs).toLocaleTimeString('zh-TW', {hour:'2-digit', minute:'2-digit'}) : '尚未';
    if (syncing) return `正在同步房間「${c.room}」…`;
    if (lastStatus === 'err') return `⚠️ 同步失敗：${lastErrMsg || '連線異常'}（待上傳 ${pendCnt} 項）`;
    if (pendCnt > 0) return `房間「${c.room}」· 待上傳 ${pendCnt} 項`;
    return `已連線房間「${c.room}」· 上次同步：${tStr}`;
  }

  async function parseFsErr(res, label){
    let detail = `HTTP ${res.status}`;
    try {
      const j = await res.json();
      if (j?.error?.message) detail = `${res.status}: ${j.error.message}`;
    } catch (e) {}
    return new Error(`${label} (${detail})`);
  }

  function pillHtml(){
    if (!isReady()) {
      return `<button type="button" class="sync-pill is-local" data-sync-setup="1" title="目前資料僅儲存於此裝置，點擊設定家族雲端同步">${uiIcon('cloud')}<span>僅存此裝置 · 開啟同步 →</span></button>`;
    }
    const p = getPending();
    const pendCnt = p.stateKeys.length + p.expIds.length;
    const cls = lastStatus === 'err' ? 'err' : pendCnt > 0 ? 'pending' : '';
    return `<button type="button" class="sync-pill ${cls}" title="點擊立即與家族雲端同步">${syncPillContent(pendCnt)}</button>`;
  }

  const pushDebounced = debounce(() => { if (navigator.onLine && isReady()) syncNow(true); }, 600);

  function recordState(group, subKey, val){
    const fullKey = `${group}:${subKey}`;
    const meta = getMeta();
    meta[fullKey] = Date.now();
    setMeta(meta);
    if (!isReady()) return;
    const p = getPending();
    if (!p.stateKeys.includes(fullKey)) p.stateKeys.push(fullKey);
    setPending(p);
    refreshPills();
    pushDebounced();
  }

  function recordKey(key, val){
    const meta = getMeta();
    meta[key] = Date.now();
    setMeta(meta);
    if (!isReady()) return;
    const p = getPending();
    if (!p.stateKeys.includes(key)) p.stateKeys.push(key);
    setPending(p);
    refreshPills();
    pushDebounced();
  }

  function recordExpense(entry){
    if (!isReady()) return;
    const id = String(entry.id);
    const p = getPending();
    if (!p.expIds.includes(id)) p.expIds.push(id);
    setPending(p);
    refreshPills();
    pushDebounced();
  }

  function readLocalStateVal(fullKey){
    if (fullKey.includes(':')) {
      const [group, ...rest] = fullKey.split(':');
      const subKey = rest.join(':');
      const obj = store.get(group, {});
      return obj[subKey];
    }
    return store.get(fullKey, null);
  }

  function writeLocalStateVal(fullKey, val){
    if (fullKey.includes(':')) {
      const [group, ...rest] = fullKey.split(':');
      const subKey = rest.join(':');
      const obj = store.get(group, {});
      if (val === false && group === 'chk') delete obj[subKey];
      else obj[subKey] = val;
      store.set(group, obj);
    } else {
      store.set(fullKey, val);
    }
  }

  async function ensureParentDoc(){
    const { room } = getCfg();
    const k = qsKey();
    const url = `${baseUrl()}/trips/${encodeURIComponent(room)}${k ? '?' + k : ''}`;
    await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: { updatedAt: toFsVal(Date.now()) } })
    });
  }

  const isLocalOnlyStateKey = fk => fk === 'custom_chk' || /^chk:(p\d+|c[-_][a-zA-Z0-9_-]+|d\d+-\d+)$/.test(fk);

  async function pushPending(){
    const { room } = getCfg();
    const p = getPending();
    const k = qsKey();
    p.stateKeys = p.stateKeys.filter(fk => !isLocalOnlyStateKey(fk));
    if (p.stateKeys.length) {
      await ensureParentDoc();
      const meta = getMeta();
      const fields = {};
      const mask = [];
      p.stateKeys.forEach(fullKey => {
        const fName = encodeField(fullKey);
        const val = readLocalStateVal(fullKey);
        fields[fName] = toFsVal({ k: fullKey, v: JSON.stringify(val ?? null), t: meta[fullKey] || Date.now() });
        mask.push(`updateMask.fieldPaths=${encodeURIComponent(fName)}`);
      });
      const url = `${baseUrl()}/trips/${encodeURIComponent(room)}/meta/state?${mask.join('&')}${k ? '&' + k : ''}`;
      const r = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields })
      });
      if (!r.ok) throw await parseFsErr(r, '狀態寫入');
      p.stateKeys = [];
      setPending(p);
    }

    if (p.expIds.length) {
      await ensureParentDoc();
      const rawList = EXP.rawList();
      const remaining = [];
      for (const id of p.expIds) {
        const entry = rawList.find(e => String(e.id) === id);
        if (!entry) continue;
        const url = `${baseUrl()}/trips/${encodeURIComponent(room)}/expenses/${encodeURIComponent(id)}${k ? '?' + k : ''}`;
        const r = await fetch(url, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: toFsVal(entry).mapValue.fields })
        });
        if (!r.ok) { remaining.push(id); throw await parseFsErr(r, '記帳寫入'); }
      }
      p.expIds = remaining;
      setPending(p);
    }
  }

  async function pullAndMerge(){
    const { room } = getCfg();
    const k = qsKey();
    let changedViews = new Set();

    // 1. Pull meta/state
    const metaUrl = `${baseUrl()}/trips/${encodeURIComponent(room)}/meta/state${k ? '?' + k : ''}`;
    const mr = await fetch(metaUrl, { cache: 'no-store' });
    if (mr.ok) {
      const doc = await mr.json();
      const localMeta = getMeta();
      const toPushBack = [];
      Object.values(doc.fields || {}).forEach(fv => {
        const item = fromFsVal(fv);
        if (!item || !item.k || isLocalOnlyStateKey(item.k)) return;
        const localT = localMeta[item.k] || 0;
        if (item.t > localT) {
          try {
            const val = JSON.parse(item.v);
            writeLocalStateVal(item.k, val);
            localMeta[item.k] = item.t;
            if (item.k.startsWith('chk:') || item.k.startsWith('bk_')) {
              changedViews.add('booking');
            } else {
              changedViews.add('expense');
            }
          } catch (e) {}
        } else if (localT > item.t) {
          toPushBack.push(item.k);
        }
      });
      setMeta(localMeta);
      if (toPushBack.length) {
        const p = getPending();
        toPushBack.forEach(fk => { if (!p.stateKeys.includes(fk)) p.stateKeys.push(fk); });
        setPending(p);
      }
    } else if (mr.status !== 404) {
      throw await parseFsErr(mr, '狀態讀取');
    }

    // 2. Pull expenses subcollection
    const expUrl = `${baseUrl()}/trips/${encodeURIComponent(room)}/expenses?pageSize=300${k ? '&' + k : ''}`;
    const er = await fetch(expUrl, { cache: 'no-store' });
    if (er.ok) {
      const data = await er.json();
      const remoteDocs = (data.documents || []).map(d => fromFsVal({ mapValue: { fields: d.fields || {} } }));
      const localRaw = EXP.rawList();
      const mergedMap = new Map(localRaw.map(e => [String(e.id), e]));
      let expChanged = false;
      const toPushExp = [];

      remoteDocs.forEach(re => {
        if (!re || !re.id) return;
        const id = String(re.id);
        const le = mergedMap.get(id);
        const rT = Number(re.updatedAt) || 0;
        const lT = Number(le?.updatedAt) || 0;
        if (!le || rT > lT) {
          mergedMap.set(id, re);
          expChanged = true;
        } else if (lT > rT) {
          toPushExp.push(id);
        }
      });
      // Push local-only expenses not yet on server
      const remoteIds = new Set(remoteDocs.map(r => String(r.id)));
      localRaw.forEach(le => { if (!remoteIds.has(String(le.id))) toPushExp.push(String(le.id)); });

      if (expChanged) {
        EXP.saveRaw([...mergedMap.values()].sort((a, b) => Number(a.id) - Number(b.id)));
        changedViews.add('expense');
      }
      if (toPushExp.length) {
        const p = getPending();
        toPushExp.forEach(id => { if (!p.expIds.includes(id)) p.expIds.push(id); });
        setPending(p);
      }
    } else if (er.status !== 404) {
      throw await parseFsErr(er, '記帳讀取');
    }

    if (changedViews.size) {
      renderBanner();
      markDirty(...changedViews);
      updateNavBadges();
    }
    return changedViews.size > 0;
  }

  async function syncNow(silent = true){
    if (!isReady() || !navigator.onLine || syncing) return;
    syncing = true;
    lastStatus = 'syncing';
    lastErrMsg = '';
    refreshPills();
    try {
      await pushPending();
      const hasChanges = await pullAndMerge();
      if (getPending().stateKeys.length || getPending().expIds.length) await pushPending();
      lastStatus = 'ok';
      lastErrMsg = '';
      lastSyncTs = Date.now();
      store.set('sync_last_ts', lastSyncTs);
      if (!silent) showToast(hasChanges ? '☁️ 已同步並更新最新資料' : '☁️ 雲端資料已是最新');
      else if (hasChanges) showToast('☁️ 已同步家人最新變更');
    } catch (e) {
      lastStatus = 'err';
      lastErrMsg = e?.message || '網路或權限錯誤';
      if (!silent) showToast('⚠️ ' + lastErrMsg);
    } finally {
      syncing = false;
      refreshPills();
    }
  }

  function setConfig(partial){
    const cur = store.get('fb_cfg', {});
    store.set('fb_cfg', { ...cur, ...partial });
    refreshPills();
  }

  async function probeRoom(room){
    const clean = String(room || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
    if (!clean) return { status: 'invalid' };
    if (!navigator.onLine) return { status: 'skip', room: clean };
    const cfg = getCfg();
    if (!cfg.projectId) return { status: 'skip', room: clean };
    const k = qsKey();
    const metaUrl = `${baseUrl()}/trips/${encodeURIComponent(clean)}/meta/state${k ? '?' + k : ''}`;
    try {
      const mr = await fetch(metaUrl, { cache: 'no-store' });
      if (mr.ok) return { status: 'exists', room: clean };
      if (mr.status !== 404) return { status: 'error', room: clean, msg: (await parseFsErr(mr, '查詢房間')).message };
      const expUrl = `${baseUrl()}/trips/${encodeURIComponent(clean)}/expenses?pageSize=1${k ? '&' + k : ''}`;
      const er = await fetch(expUrl, { cache: 'no-store' });
      if (er.ok) {
        const data = await er.json().catch(() => ({}));
        if ((data.documents || []).length > 0) return { status: 'exists', room: clean };
        return { status: 'not_found', room: clean };
      }
      if (er.status !== 404) return { status: 'error', room: clean, msg: (await parseFsErr(er, '查詢房間')).message };
      return { status: 'not_found', room: clean };
    } catch (e) {
      return { status: 'error', room: clean, msg: e?.message || '網路或權限錯誤' };
    }
  }

  function joinRoom(room){
    const clean = String(room || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
    if (!clean) return false;
    setConfig({ room: clean });
    // Queue all current local booking & expense data for initial merge (exclude personal packing & daily prep checklists)
    const p = getPending();
    const chk = store.get('chk', {});
    const skip = store.get('bk_skip', {});
    const notes = store.get('bk_notes', {});
    const sub = store.get('bk_sub', {});
    const meta = getMeta();
    const now = Date.now();
    Object.keys(chk).forEach(k => { const fk = 'chk:' + k; if (isLocalOnlyStateKey(fk)) return; if (!meta[fk]) meta[fk] = now; if (!p.stateKeys.includes(fk)) p.stateKeys.push(fk); });
    Object.keys(skip).forEach(k => { const fk = 'bk_skip:' + k; if (!meta[fk]) meta[fk] = now; if (!p.stateKeys.includes(fk)) p.stateKeys.push(fk); });
    Object.keys(notes).forEach(k => { const fk = 'bk_notes:' + k; if (!meta[fk]) meta[fk] = now; if (!p.stateKeys.includes(fk)) p.stateKeys.push(fk); });
    Object.keys(sub).forEach(k => { const fk = 'bk_sub:' + k; if (!meta[fk]) meta[fk] = now; if (!p.stateKeys.includes(fk)) p.stateKeys.push(fk); });
    if (store.get('exp_members', null)) { if (!meta.exp_members) meta.exp_members = now; if (!p.stateKeys.includes('exp_members')) p.stateKeys.push('exp_members'); }
    if (Array.isArray(store.get('exp_adults', null))) { if (!meta.exp_adults) meta.exp_adults = now; if (!p.stateKeys.includes('exp_adults')) p.stateKeys.push('exp_adults'); }
    if (Object.keys(store.get('exp_settled', {})).length) { if (!meta.exp_settled) meta.exp_settled = now; if (!p.stateKeys.includes('exp_settled')) p.stateKeys.push('exp_settled'); }
    EXP.rawList().forEach(e => { const id = String(e.id); if (!p.expIds.includes(id)) p.expIds.push(id); });
    setMeta(meta);
    setPending(p);
    syncNow(false);
    return true;
  }

  function leaveRoom(){
    setConfig({ room: '' });
    setPending({ stateKeys: [], expIds: [] });
    lastStatus = 'idle';
    refreshPills();
  }

  return { getCfg, isReady, setConfig, probeRoom, joinRoom, leaveRoom, recordState, recordKey, recordExpense, syncNow, pillHtml, statusSummary, refreshPills };
})();

/* =========================================================
   家族進度離線同步（免帳號／LINE 群組貼上同步）
   ========================================================= */
function encodeSyncCode(){
  const rawChk = store.get('chk', {});
  const sharedChk = {};
  Object.keys(rawChk).forEach(k => { if (/^b\d+$/.test(k)) sharedChk[k] = rawChk[k]; });
  const payload = {
    v: 2,
    chk: sharedChk,
    bk_skip: store.get('bk_skip', {}),
    bk_notes: store.get('bk_notes', {}),
    bk_sub: store.get('bk_sub', {}),
    exp_list: EXP.rawList(),
    exp_members: store.get('exp_members', null),
    exp_adults: store.get('exp_adults', null),
    exp_settled: EXP.settled()
  };
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  let bin = '';
  bytes.forEach(b => bin += String.fromCharCode(b));
  return 'KANTO2027:' + btoa(bin);
}

function applySyncCode(raw){
  const s = (raw || '').trim();
  const m = s.match(/KANTO2027:([A-Za-z0-9+/=]+)/);
  if (!m) return {ok:false, msg:'代碼格式不正確，請確認有完整貼上「KANTO2027:…」代碼'};
  try {
    const bin = atob(m[1]);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data || typeof data !== 'object') throw new Error('invalid');
    if (data.chk && typeof data.chk === 'object') {
      const curChk = store.get('chk', {});
      const nextChk = {};
      // Preserve personal local packing (p*, c-*) and daily prep (d*-*) items; only merge booking (b*) items
      Object.keys(curChk).forEach(k => { if (!/^b\d+$/.test(k)) nextChk[k] = curChk[k]; });
      Object.keys(data.chk).forEach(k => { if (/^b\d+$/.test(k)) nextChk[k] = data.chk[k]; });
      store.set('chk', nextChk);
    }
    if (data.bk_skip && typeof data.bk_skip === 'object') store.set('bk_skip', { ...store.get('bk_skip', {}), ...data.bk_skip });
    if (data.bk_notes && typeof data.bk_notes === 'object') store.set('bk_notes', { ...store.get('bk_notes', {}), ...data.bk_notes });
    if (data.bk_sub && typeof data.bk_sub === 'object') store.set('bk_sub', { ...store.get('bk_sub', {}), ...data.bk_sub });
    if (Array.isArray(data.exp_members) && data.exp_members.length) store.set('exp_members', data.exp_members);
    if (Array.isArray(data.exp_adults)) store.set('exp_adults', data.exp_adults);
    if (data.exp_settled && typeof data.exp_settled === 'object') EXP.saveSettled({ ...EXP.settled(), ...data.exp_settled });
    if (Array.isArray(data.exp_list)) {
      const merged = new Map(EXP.rawList().map(e => [String(e.id), e]));
      data.exp_list.forEach(re => {
        if (!re || !re.id) return;
        const id = String(re.id);
        const le = merged.get(id);
        if (!le || (Number(re.updatedAt) || 0) >= (Number(le.updatedAt) || 0)) merged.set(id, re);
      });
      EXP.saveRaw([...merged.values()].sort((a, b) => Number(a.id) - Number(b.id)));
    }
    renderBanner();
    markDirty('booking', 'expense');
    updateNavBadges();
    return {ok:true, msg:'✅ 已成功合併家人訂票與記帳進度！'};
  } catch (e) {
    return {ok:false, msg:'代碼解析失敗，請確認未遺漏任何字元'};
  }
}

/* =========================================================
   緊急聯絡、工具與離線設定（v-info）
   ========================================================= */
function renderInfo(){
  const isDark = document.documentElement.dataset.theme === 'dark';
  const fb = cloudSync.getCfg();
  $('#infoGrid').innerHTML = `
  <div class="box"><h3><span class="card-hd-ic">${uiIcon('phone')}</span><span>日本緊急聯絡 ＆ 實用連結</span></h3>
    <div class="sos-pills">
      <a class="sos-pill" href="tel:110"><span>${uiIcon('shield')}<span>警察局</span></span><b>110</b></a>
      <a class="sos-pill" href="tel:119"><span>${uiIcon('alert')}<span>救護／消防</span></span><b>119</b></a>
      <a class="sos-pill wide" href="tel:+81-3-3280-7811"><span>${uiIcon('phone')}<span>駐日代表處緊急電話</span></span><b>03-3280-7811</b></a>
    </div>
    <div class="info-links">
      <a class="btn btn-sm" href="https://www.vjw.digital.go.jp/" target="_blank" rel="noopener">${uiIcon('external')}<span><span translate="no">Visit Japan Web</span><span class="nowrap-num">（入境官網）↗</span></span></a>
      <a class="btn btn-sm" href="https://docs.google.com/spreadsheets/d/1vtYwFh8HCuyi-NK5nKBQ1AQyYui49a9xOxsQALGGbRw/edit" target="_blank" rel="noopener">${uiIcon('external')}<span>原始行程表（<span translate="no">Google</span> 試算表）↗</span></a>
    </div>
    <div class="info-btn-row">
      <button type="button" class="btn btn-sm" id="printTripBtn">${uiIcon('print')}<span>列印行程表</span></button>
      <button type="button" class="btn btn-sm" id="shareAppBtn">${uiIcon('share')}<span>分享給家人</span></button>
    </div></div>

  <div class="box"><h3><span class="card-hd-ic">${uiIcon('sun')}</span><span>當地即時天氣 ＆ 富士山影像</span></h3>
    <div class="info-desc">出發前與河口湖自駕清晨快速確認氣溫、降雪與能見度：</div>
    <div class="info-btn-row">
      <a class="btn btn-sm" href="https://tenki.jp/forecast/3/16/4410/13106/" target="_blank" rel="noopener">${uiIcon('sun')}<span>東京（上野）↗</span></a>
      <a class="btn btn-sm" href="https://tenki.jp/forecast/3/23/4820/20321/" target="_blank" rel="noopener">${uiIcon('snow')}<span>輕井澤 ↗</span></a>
      <a class="btn btn-sm" href="https://tenki.jp/forecast/3/22/4920/19430/" target="_blank" rel="noopener">${uiIcon('mountain')}<span>富士河口湖 ↗</span></a>
      <a class="btn btn-sm" href="https://fujisantotomoni.jp/livecamera/" target="_blank" rel="noopener">${uiIcon('camera')}<span>富士山即時影像 ↗</span></a>
      <a class="btn btn-sm" href="https://fujisan.ne.jp/" target="_blank" rel="noopener">${uiIcon('mapFold')}<span>河口湖觀光網 ↗</span></a>
      <button type="button" class="btn btn-sm" id="openCarNaviFromInfoBtn">${uiIcon('taxi')}<span>河口湖車機導航</span></button>
    </div></div>

  <div class="box" id="cloudSyncCard"><h3><span class="card-hd-ic">${uiIcon('cloud')}</span><span>家族雲端同步（訂票與記帳）</span></h3>
    <div class="cloud-box">
      <div id="cloudStatusText" class="cloud-status-txt">${esc(cloudSync.statusSummary())}</div>
      <div class="cloud-scope-note">同步範圍：<b>訂票進度・備忘錄・記帳與分帳</b>；個人「攜帶物品」與「每日準備提醒」僅留在本機裝置。</div>
      ${fb.projectId ? '' : '<div class="cloud-dev-hint">需先於下方「顯示設定 ＆ 離線狀態」底部開啟開發者設定填入 Firebase Project ID，即可啟用多人即時雲端同步；無網路時可用下方離線代碼與家人手動傳送。</div>'}
    </div>
    ${fb.room ? `
      <div class="info-btn-row">
        <button type="button" class="btn primary btn-sm" id="cloudSyncNowBtn">${uiIcon('refresh')}<span>立即同步</span></button>
        <button type="button" class="btn btn-sm" id="copySyncLinkBtn">${uiIcon('copy')}<span>複製邀請連結</span></button>
        <button type="button" class="btn btn-sm" id="leaveRoomBtn">退出房間</button>
      </div>
    ` : `
      <div class="cloud-row">
        <input id="cloudRoomInp" class="cloud-inp" type="text" value="${esc(fb.room)}" placeholder="輸入家族房間碼（例：kanto2027）…" aria-label="家族同步房間碼" autocomplete="off" spellcheck="false">
        <button type="button" class="btn primary btn-sm" id="joinRoomBtn">${uiIcon('cloud')}<span>加入／建立</span></button>
      </div>
    `}
    <details class="collapsible info-collapse">
      <summary><span class="inline-ic">${uiIcon('copy')}<span>無網路離線代碼備援（LINE 貼上同步）</span></span></summary>
      <div class="info-collapse-body">
        <div class="info-btn-row">
          <button type="button" class="btn btn-sm" id="exportSyncBtn">${uiIcon('copy')}<span>複製離線代碼</span></button>
          <button type="button" class="btn btn-sm" id="toggleImportSyncBtn">${uiIcon('upload')}<span>匯入離線代碼</span></button>
        </div>
        <div id="syncImportWrap" class="sync-wrap" hidden>
          <textarea id="syncCodeInp" rows="3" placeholder="貼上家人分享的 KANTO2027:… 代碼…" aria-label="離線同步代碼" autocomplete="off" spellcheck="false"></textarea>
          <div class="info-btn-row">
            <button type="button" class="btn primary btn-sm" id="applySyncBtn">${uiIcon('check')}<span>確認套用</span></button>
            <button type="button" class="btn btn-sm" id="cancelSyncBtn">取消</button>
          </div>
        </div>
      </div>
    </details></div>

  <div class="box"><h3><span class="card-hd-ic">${uiIcon('settings')}</span><span>顯示設定 ＆ 離線狀態</span></h3>
    <div class="seg-ctrl" id="themeSeg" role="group" aria-label="色彩主題">
      <button type="button" data-theme="light" aria-pressed="${!isDark}">${uiIcon('sun')}<span>冬雪淺色</span></button>
      <button type="button" data-theme="dark" aria-pressed="${isDark}">${uiIcon('moon')}<span>冬花火深色</span></button>
    </div>
    <div class="font-seg" id="fontSeg" role="group" aria-label="字級大小">
      ${FS_LBL.map((lbl, idx) => `<button type="button" data-fs-idx="${idx}" aria-pressed="${curFs === idx}">${lbl}</button>`).join('')}
    </div>
    <div class="pwa-mini-list">
      <div><span>版本</span><b>${APP_VERSION}</b></div>
      <div><span>網路</span><b id="infoNetStatus">${navigator.onLine ? '已連線（在線）' : '離線模式'}</b></div>
      <div><span>模式</span><b>${(window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) ? '獨立 App（PWA）' : '瀏覽器分頁'}</b></div>
      <div><span>快取</span><span id="infoSwStatus">${esc(pwaState.swText)}</span></div>
    </div>
    <div class="info-btn-row">
      <button type="button" class="btn primary btn-sm" id="infoInstallBtn">${uiIcon('install')}<span>安裝 App</span></button>
      <button type="button" class="btn btn-sm" id="refreshCacheBtn">${uiIcon('refresh')}<span>檢查更新</span></button>
    </div>
    <button type="button" class="dev-adv-trigger" id="toggleDevFbBtn" aria-expanded="false">${uiIcon('settings')}<span>開發者進階設定（選填 Firebase）</span></button>
    <div class="dev-fb-wrap" id="devFbWrap" hidden>
      <div class="cloud-row">
        <input id="fbProjInp" class="cloud-inp" type="text" value="${esc(fb.projectId)}" placeholder="Firebase Project ID（必填）…" aria-label="Firebase Project ID" autocomplete="off" spellcheck="false">
        <input id="fbKeyInp" class="cloud-inp" type="text" value="${esc(fb.apiKey)}" placeholder="Web API Key（選填）…" aria-label="Firebase Web API Key" autocomplete="off" spellcheck="false">
        <button type="button" class="btn btn-sm" id="saveFbCfgBtn">${uiIcon('check')}<span>儲存</span></button>
      </div>
    </div></div>`;

  $('#toggleDevFbBtn')?.addEventListener('click', async () => {
    const wrap = $('#devFbWrap'), btn = $('#toggleDevFbBtn');
    if (!wrap || !btn) return;
    const opening = wrap.hidden;
    if (opening) {
      const ok = await openConfirmDialog({
        title: '開啟開發者進階設定',
        message: '一般家族使用無需修改 Firebase 設定（系統已內建預設連線）。確定要展開並編輯進階參數嗎？',
        confirmText: '展開設定'
      });
      if (!ok) return;
    }
    wrap.hidden = !opening;
    btn.setAttribute('aria-expanded', String(opening));
  });
  $('#saveFbCfgBtn')?.addEventListener('click', () => {
    cloudSync.setConfig({ projectId: $('#fbProjInp').value.trim(), apiKey: $('#fbKeyInp').value.trim() });
    showToast('✅ 已儲存 Firebase 設定');
    renderInfo();
    if (cloudSync.isReady()) cloudSync.syncNow(false);
  });
  $('#joinRoomBtn')?.addEventListener('click', async () => {
    const btn = $('#joinRoomBtn');
    const r = $('#cloudRoomInp')?.value;
    const clean = String(r || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
    if (!clean) return showToast('請輸入英文或數字房間碼');
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.textContent = '檢查中…'; }
    try {
      const res = await cloudSync.probeRoom(clean);
      if (res.status === 'error') { showToast('⚠️ ' + (res.msg || '無法檢查房間，請稍後再試')); return; }
      if (res.status === 'not_found') {
        const ok = await openConfirmDialog({
          title: '查無此雲端房間',
          message: `雲端找不到「${clean}」房間的資料。若要加入家人既有房間，請取消並檢查是否拼錯字元；確定要以此名稱新建家族房間並上傳本機進度嗎？`,
          confirmText: '建立新房間'
        });
        if (!ok) return;
      }
      cloudSync.joinRoom(clean);
      renderInfo();
      markDirty('booking', 'expense');
    } finally {
      if (btn && btn.isConnected) { btn.disabled = false; btn.innerHTML = origHtml; }
    }
  });
  $('#cloudSyncNowBtn')?.addEventListener('click', () => cloudSync.syncNow(false));
  $('#copySyncLinkBtn')?.addEventListener('click', () => {
    const c = cloudSync.getCfg();
    const url = `${location.href.split('#')[0]}#sync=${encodeURIComponent(c.room)}`;
    navigator.clipboard?.writeText(url).then(() => showToast('已複製家族同步連結，請貼給家人點擊'), () => showToast('複製失敗'));
  });
  $('#leaveRoomBtn')?.addEventListener('click', async () => {
    const ok = await openConfirmDialog({
      title: '退出雲端同步房間',
      message: '確定退出雲端同步房間？（本機資料仍會保留）',
      confirmText: '退出房間',
      danger: true
    });
    if (ok) {
      cloudSync.leaveRoom();
      renderInfo();
      markDirty('booking', 'expense');
      showToast('已退出雲端同步房間');
    }
  });
  $('#themeSeg')?.querySelectorAll('button').forEach(b => {
    b.onclick = () => setTheme(b.dataset.theme);
  });
  $('#fontSeg')?.querySelectorAll('button').forEach(b => {
    b.onclick = () => { setFont(+b.dataset.fsIdx); showToast('字級已切換為：' + FS_LBL[curFs]); };
  });
  $('#openCarNaviFromInfoBtn').onclick = () => openGuideModal('carNavi');
  $('#exportSyncBtn').onclick = async () => {
    const code = encodeSyncCode();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(code);
        showToast('✅ 已複製進度代碼！請貼到 LINE 群組給家人');
        return;
      } catch (e) {}
    }
    const wrap = $('#syncImportWrap');
    if (wrap) {
      wrap.hidden = false;
      $('#syncCodeInp').value = code;
      $('#syncCodeInp').focus();
      $('#syncCodeInp').select();
      showToast('已產生進度代碼，請長按全選複製');
    }
  };
  $('#toggleImportSyncBtn').onclick = () => {
    const wrap = $('#syncImportWrap');
    const opening = wrap.hidden;
    wrap.hidden = !opening;
    if (opening) { $('#syncCodeInp').value = ''; $('#syncCodeInp').focus(); }
  };
  $('#cancelSyncBtn').onclick = () => { $('#syncImportWrap').hidden = true; };
  $('#applySyncBtn').onclick = () => {
    const res = applySyncCode($('#syncCodeInp').value);
    showToast(res.msg);
    if (res.ok) {
      $('#syncCodeInp').value = '';
      $('#syncImportWrap').hidden = true;
    }
  };
  $('#infoInstallBtn').onclick = () => {
    if (pwaState.deferredPrompt) {
      pwaState.deferredPrompt.prompt();
      pwaState.deferredPrompt.userChoice.finally(() => { pwaState.deferredPrompt = null; });
    } else {
      openPwaModal();
    }
  };
  const printBtn = $('#printTripBtn');
  if (printBtn) printBtn.onclick = () => { flushAllViewsForPrint(); window.print(); };
  $('#shareAppBtn').onclick = async () => {
    const shareData = {
      title: '2027 日本關東 10天9夜 家族旅行助理',
      text: '2027/2/1–2/10 關東家族旅行每日行程、訂票提醒、交通時刻表查詢、推薦餐廳與攜帶清單',
      url: location.href.split('#')[0]
    };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch(e){}
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareData.url);
        showToast('📋 已複製網址，可直接貼到 LINE 群組分享給家人！');
      } catch (e) {
        showToast('複製連結失敗，請手動複製網址');
      }
    }
  };
  $('#refreshCacheBtn').onclick = async () => {
    if (!navigator.onLine) { showToast('目前處於離線狀態，請連上網路後再檢查（離線快取已保留）'); return; }
    const btn = $('#refreshCacheBtn');
    const origHtml = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.classList.add('is-loading'); }
    showToast('🔄 正在檢查伺服器是否有更新版本…');
    let timer = null;
    let updTimer = null;
    try {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      if (ctrl) timer = setTimeout(() => ctrl.abort(), 6000);
      const probe = await fetch('./sw.js?chk=' + Date.now(), { cache: 'no-store', signal: ctrl?.signal });
      if (!probe || !probe.ok) throw new Error('offline');
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          await Promise.race([
            reg.update(),
            new Promise((_, rej) => { updTimer = setTimeout(() => rej(new Error('timeout')), 8000); })
          ]);
          if (reg.waiting) {
            pwaState.userRequestedSwUpdate = true;
            reg.waiting.postMessage({ type: 'SKIP_WAITING' });
            return;
          }
          if (reg.installing) {
            pwaState.userRequestedSwUpdate = true;
            showToast('✨ 偵測到新版行程資料，下載完成後將自動提示更新');
            return;
          }
          showToast(`✓ 目前已是最新版本（${APP_VERSION}）`);
          return;
        }
      }
      location.replace(location.pathname + '?u=' + Date.now() + (location.hash || ''));
    } catch (e) {
      showToast('無法連線至更新伺服器，已保留現有離線快取');
    } finally {
      if (timer) clearTimeout(timer);
      if (updTimer) clearTimeout(updTimer);
      if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); btn.innerHTML = origHtml; }
    }
  };
}

/* =========================================================
   PWA 安裝與離線 Service Worker 管理
   ========================================================= */
if (location.search.includes('u=')) {
  const sp = new URLSearchParams(location.search);
  sp.delete('u');
  const qs = sp.toString();
  history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
}
const pwaState = {
  deferredPrompt: null,
  swText: '尚未啟用（需透過網站伺服器或 HTTPS 開啟）',
  userRequestedSwUpdate: false
};
function updateSwUI(msg){
  pwaState.swText = msg;
  if ($('#pwaSwStatus')) $('#pwaSwStatus').textContent = msg;
  if ($('#infoSwStatus')) $('#infoSwStatus').textContent = msg;
}

function updateNetUI(){
  const online = navigator.onLine;
  $('#netPill').classList.toggle('offline', !online);
  if ($('#infoNetStatus')) {
    $('#infoNetStatus').textContent = online ? '已連線（自動同步最新快取）' : '離線模式（使用本機快取）';
  }
}
window.addEventListener('online', updateNetUI);
window.addEventListener('offline', updateNetUI);

function openPwaModal(){
  $('#nativeInstallWrap').hidden = !pwaState.deferredPrompt;
  $('#pwaSwStatus').textContent = pwaState.swText;
  openModal('#pwaModal');
}
bindModal('#pwaModal', '#closePwaModalBtn');
$('#triggerNativeInstallBtn').onclick = () => {
  if (!pwaState.deferredPrompt) return;
  pwaState.deferredPrompt.prompt();
  pwaState.deferredPrompt.userChoice.then(() => {
    pwaState.deferredPrompt = null;
    $('#nativeInstallWrap').hidden = true;
    closeModal('#pwaModal');
  });
};
$('#pwaOkBtn')?.addEventListener('click', () => closeModal('#pwaModal'));

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  pwaState.deferredPrompt = e;
  $('#nativeInstallWrap').hidden = false;
});

window.addEventListener('appinstalled', () => {
  pwaState.deferredPrompt = null;
  closeModal('#pwaModal');
});

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  let swReloaded = false;
  let pendingSwWorker = null;
  const hadController = !!navigator.serviceWorker.controller;

  const showSwUpdateBar = worker => {
    pendingSwWorker = worker;
    updateSwUI('✨ 有新版行程資料已就緒，點選通知即可套用');
    const bar = $('#swUpdateBar');
    if (!bar) return;
    bar.innerHTML = `<span class="sw-upd-msg">${uiIcon('refresh')}<span>有新版行程與功能可套用</span></span>
      <div class="sw-upd-actions">
        <button type="button" class="sw-upd-btn primary" id="swApplyUpdateBtn">立即更新</button>
        <button type="button" class="sw-upd-btn ghost" id="swDismissUpdateBtn">稍後</button>
      </div>`;
    bar.hidden = false;
    $('#swApplyUpdateBtn').onclick = () => {
      pwaState.userRequestedSwUpdate = true;
      bar.hidden = true;
      if (pendingSwWorker) pendingSwWorker.postMessage({ type: 'SKIP_WAITING' });
      else location.reload();
    };
    $('#swDismissUpdateBtn').onclick = () => { bar.hidden = true; };
  };

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || swReloaded || !pwaState.userRequestedSwUpdate) return;
    swReloaded = true;
    location.reload();
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
      updateSwUI('⏳ 正在建立離線快取…');
      navigator.serviceWorker.ready.then(() => {
        if (!pendingSwWorker) updateSwUI(`✅ 已完成行程離線快取（${APP_VERSION}）· 地圖需至地圖頁另行下載離線包`);
      });
      if (reg.waiting && navigator.serviceWorker.controller) showSwUpdateBar(reg.waiting);
      reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (nw) nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            showSwUpdateBar(nw);
          }
        });
      });
    }).catch(() => {
      updateSwUI('⚠️ 離線快取註冊失敗');
    });
  });
} else if (location.protocol === 'file:') {
  updateSwUI('💡 目前為本機單檔直接開啟（本身即可離線使用；若部署至 GitHub Pages / Netlify 等 HTTPS 網址即可啟用手機 PWA 主畫面安裝與自動離線快取）');
}

/* =========================================================
   浮動回到頂端按鈕
   ========================================================= */
const backTopBtn = $('#backTopBtn');
if (backTopBtn){
  let btIdleTimer = null;
  const syncBackTop = () => {
    const show = window.scrollY > 400;
    backTopBtn.classList.toggle('show', show);
    backTopBtn.classList.remove('is-idle');
    clearTimeout(btIdleTimer);
    if (show) btIdleTimer = setTimeout(() => backTopBtn.classList.add('is-idle'), 1300);
  };
  window.addEventListener('scroll', syncBackTop, {passive:true});
  backTopBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  syncBackTop();
}

/* =========================================================
   啟動
   ========================================================= */
/* ===== DEMO 新增：行前提醒標籤、天氣、頂欄捲動收合 ===== */
function prepHtml(x){
  const m = String(x).replace(/^📝\s*/,'').match(/^【([^】]+)】\s*([\s\S]*)$/);
  return m ? `<em class="ptag">${esc(m[1])}</em>${esc(m[2])}` : esc(String(x).replace(/^📝\s*/,''));
}
const WX_PLACES = [['輕井澤',36.34,138.63],['河口湖',35.5,138.77],['富士',35.5,138.77],['神奈川',35.33,139.5],['鎌倉',35.32,139.55]];
const WX_CODE = c => c===0?'☀️':c<=3?'⛅':c<=48?'🌫️':c<=67?'🌧️':c<=77?'❄️':c<=82?'🌦️':c<=86?'🌨️':'⛈️';
async function loadWeather(d){
  const el = document.getElementById('wx'); if (!el) return;
  const diff = (Date.parse(d.date) - Date.now()) / 864e5;
  if (diff < -1 || diff > 14){
    el.innerHTML = ''; return;
  }
  const hit = WX_PLACES.find(p => (d.area + d.title + d.map).includes(p[0]));
  const [lat,lon] = hit ? [hit[1],hit[2]] : [35.68,139.77];
  try{
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=Asia%2FTokyo&start_date=${d.date}&end_date=${d.date}`);
    const j = (await r.json()).daily;
    const t = x => x.slice(11,16);
    if (document.getElementById('wx') !== el) return;
    el.innerHTML = `<span>${WX_CODE(j.weathercode[0])} ${Math.round(j.temperature_2m_min[0])}–${Math.round(j.temperature_2m_max[0])}°C</span><span>☔ ${j.precipitation_probability_max[0]}%</span><span>🌅 ${t(j.sunrise[0])}</span><span>🌇 ${t(j.sunset[0])}</span>`;
  }catch(e){ el.innerHTML = ''; }
}
(function(){
  let last = window.scrollY;
  window.addEventListener('scroll', () => {
    if (innerWidth >= 900 && innerHeight >= 600) return;
    const y = window.scrollY, h = document.querySelector('header.top');
    if (y > last + 8 && y > 120) h.classList.add('hide');
    else if (y < last - 8 || y < 60) h.classList.remove('hide');
    last = y;
  }, {passive:true});

  let rotTimer = null;
  const onRotate = () => {
    clearTimeout(rotTimer);
    rotTimer = setTimeout(() => {
      document.querySelector('header.top')?.classList.remove('hide');
      syncSheetViewport();
      if ($('#v-day')?.classList.contains('active')) {
        const c = $('#daypicker .daychip[aria-selected="true"]');
        if (c) centerChip(c, false);
      } else if ($('#v-transit')?.classList.contains('active')) {
        scrollActiveFilter('#transitDayFilters', false);
      } else if ($('#v-food')?.classList.contains('active')) {
        scrollActiveFilter('#foodDayFilters', false);
      }
      syncHScrollFades();
    }, 120);
  };
  window.addEventListener('orientationchange', onRotate);
  window.addEventListener('resize', onRotate);
})();

/* ===== DEMO：長交通項目「重點＋展開」、記帳分帳 ===== */
function tipsHtml(p){
  if (!p.tips.length) return '';
  return p.tips.map(t => {
    const k = t.kind || (t.warn ? 'warn' : 'tip');
    const cls = k === 'warn' ? 'warn' : k === 'alt' ? 'alt' : '';
    const ic = k === 'warn' ? 'warn' : k === 'alt' ? 'refresh' : 'alert';
    const lbl = k === 'warn' ? '注意：' : k === 'alt' ? '備案：' : '提醒：';
    return `<div class="tip ${cls}"><span class="tip-lbl">${uiIcon(ic)}<b>${lbl}</b></span><span>${esc(t.text)}</span></div>`;
  }).join('');
}

const EXP_CATS = ['🍜 餐飲','🚆 交通','🚖 計程車','🎟️ 門票','🛍️ 購物','🎁 伴手禮','🏨 住宿','⛽ 油資/ETC','🅿️ 停車','☕ 飲料零食','💊 藥妝','📦 其他'];
const EXP_CAT_COLORS = {
  '🍜 餐飲': ['#e07a2f','#fff1e6'],
  '🚆 交通': ['#2f6f9f','#e7f2fa'],
  '🚖 計程車': ['#c99214','#fef7df'],
  '🎟️ 門票': ['#b23a48','#fdebed'],
  '🛍️ 購物': ['#8b4ea6','#f4ebf9'],
  '🎁 伴手禮': ['#d4526e','#fdecf0'],
  '🏨 住宿': ['#3d7d4a','#eaf6ec'],
  '⛽ 油資/ETC': ['#c8553d','#fcece8'],
  '🅿️ 停車': ['#4a6fa5','#ebf1f9'],
  '☕ 飲料零食': ['#9b6b43','#f6efe8'],
  '💊 藥妝': ['#2a9d8f','#e6f7f5'],
  '📦 其他': ['#6c7585','#eff1f4']
};
function expCatColor(c){ return EXP_CAT_COLORS[c] || ['#6c7585','#eff1f4']; }
const EXP_METHODS = ['現金','刷卡','IC'];
const EXP_METHOD_ICONS = {
  '現金': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5h.01M18 14.5h.01"/></svg>',
  '刷卡': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6.5 14.5h4"/></svg>',
  'IC': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M7.5 12a3.5 3.5 0 0 1 1-2.5M10.5 12a1 1 0 0 1 .3-.7M13.5 9.5a3.5 3.5 0 0 1 0 5M16 7.8a6 6 0 0 1 0 8.4"/></svg>'
};
function normMethod(m){ if (!m) return '現金'; if (m.includes('刷卡')) return '刷卡'; if (m.includes('IC') || m.includes('Suica')) return 'IC'; return '現金'; }
function normCat(c){
  const s = String(c || '').trim();
  if (!s) return '📦 其他';
  const hit = EXP_CATS.find(x => x === s || x.endsWith(s) || x.replace(/^\S+\s*/, '') === s.replace(/^\S+\s*/, ''));
  return hit || '📦 其他';
}
function parseCsvRows(text){
  const src = String(text || '').replace(/^\uFEFF/, '');
  const rows = []; let row = [], cell = '', inQ = false;
  for (let i = 0; i < src.length; i++){
    const ch = src[i];
    if (inQ){
      if (ch === '"' && src[i+1] === '"'){ cell += '"'; i++; }
      else if (ch === '"') inQ = false;
      else cell += ch;
    } else {
      if (ch === '"') inQ = true;
      else if (ch === ','){ row.push(cell); cell = ''; }
      else if (ch === '\r'){ if (src[i+1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (ch === '\n'){ row.push(cell); rows.push(row); row = []; cell = ''; }
      else cell += ch;
    }
  }
  if (cell.length || row.length){ row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim() !== ''));
}
function parseExpCsvDay(raw){
  const s = String(raw || '').trim();
  if (!s || s.includes('行前') || s === '0') return 0;
  const dm = s.match(/Day\s*(\d+)/i);
  if (dm) return Math.min(DAYS.length, Math.max(0, +dm[1]));
  const iso = s.match(/(\d{4}-\d{2}-\d{2})/);
  if (iso){ const idx = DAYS.findIndex(d => d.date === iso[1]); if (idx >= 0) return idx + 1; }
  const md = s.match(/(\d{1,2})\s*\/\s*(\d{1,2})/);
  if (md){
    const m = +md[1], day = +md[2];
    const idx = DAYS.findIndex(d => +d.date.slice(5,7) === m && +d.date.slice(8,10) === day);
    if (idx >= 0) return idx + 1;
  }
  return 1;
}
function parseExpCsv(text, rate, curMembers){
  const rows = parseCsvRows(text);
  if (!rows.length) return {items: [], extraMembers: []};
  const num = v => parseFloat(String(v ?? '').replace(/[^\d.-]/g, '')) || 0;
  const hasHeader = rows[0].some(c => /日期|項目|日幣|付款人/.test(String(c)));
  const hdr = hasHeader ? rows[0].map(c => String(c).trim()) : null;
  const dataRows = hasHeader ? rows.slice(1) : rows;
  const idxOf = (re, fallback) => {
    if (!hdr) return fallback;
    const i = hdr.findIndex(h => re.test(h));
    return i >= 0 ? i : fallback;
  };
  const iDay = idxOf(/日期/, 0), iCat = idxOf(/類別/, 1), iDesc = idxOf(/項目/, 2),
        iJpy = idxOf(/日幣|JPY/i, 3), iTwd = idxOf(/台幣|TWD/i, 4),
        iCur = idxOf(/原幣別/, 5), iOrig = idxOf(/原金額/, 6),
        iMethod = idxOf(/付款方式/, 7), iPayer = idxOf(/付款人/, 8), iSplit = idxOf(/分攤/, 9);

  const items = [];
  const extraSet = new Set();
  const baseId = Date.now();
  dataRows.forEach((r, idx) => {
    const cat = normCat(r[iCat]);
    const desc = String(r[iDesc] ?? '').trim() || cat.replace(/^\S+\s*/, '');
    const origCur = String(r[iCur] ?? '').trim().toUpperCase() === 'TWD' ? 'TWD' : 'JPY';
    const origAmtRaw = num(r[iOrig]);
    let jpy = Math.round(num(r[iJpy]));
    if (jpy <= 0){
      const twdRaw = origCur === 'TWD' && origAmtRaw > 0 ? origAmtRaw : num(r[iTwd]);
      if (twdRaw > 0) jpy = Math.round(twdRaw / rate);
    }
    if (jpy <= 0) return;
    const origAmt = origAmtRaw > 0 ? origAmtRaw : (origCur === 'TWD' ? Math.round(jpy * rate) : jpy);
    const payer = String(r[iPayer] ?? '').trim() || curMembers[0] || '全';
    const rawSplit = String(r[iSplit] ?? '').trim();
    let split = (!rawSplit || rawSplit === '全員' || rawSplit === '全員分攤')
      ? curMembers.slice()
      : rawSplit.split(/[、,，;；\s]+/).map(x => x.trim()).filter(Boolean);
    if (!split.length) split = [payer];
    if (!curMembers.includes(payer)) extraSet.add(payer);
    split.forEach(n => { if (!curMembers.includes(n)) extraSet.add(n); });
    items.push({
      id: baseId + idx,
      desc,
      cat,
      jpy,
      origAmt,
      origCur,
      method: normMethod(r[iMethod]),
      day: parseExpCsvDay(r[iDay]),
      payer,
      split
    });
  });
  return {items, extraMembers: [...extraSet]};
}
function fmtMD(d){ return d ? `${+d.date.slice(5,7)}/${+d.date.slice(8,10)}（${d.wd}）` : ''; }
function fmtShortMD(d){ return d ? `${+d.date.slice(5,7)}/${+d.date.slice(8,10)}` : ''; }
function expDayLabel(dayNum){
  if (+dayNum === 0) return '🗓️ 行前預付';
  const d = DAYS[dayNum - 1];
  return d ? fmtMD(d) : '';
}
function expDayShort(dayNum){
  if (+dayNum === 0) return '行前';
  const d = DAYS[dayNum - 1];
  return d ? fmtShortMD(d) : '';
}

const expState = {
  tab: 'ledger',
  editId: null,
  activeRowId: null,
  day: 'all',
  cat: 'all',
  payer: 'all',
  filterMethod: 'all',
  filterCur: 'all',
  member: 'all',
  q: '',
  filterOpen: false,
  cur: 'JPY',
  method: '現金',
  selectedCat: '🍜 餐飲',
  lastDay: null,
  selectedPayer: null,
  selectedSplit: null,
  prefillJpy: null
};

const isExpTwdOrig = e => !!(e && e.origCur === 'TWD' && Number(e.origAmt) > 0);
const EXP = {
  members(){ return store.get('exp_members', APP_CONFIG.defaultMembers); },
  rawList(){ return store.get('exp_list', []); },
  saveRaw(l){ store.set('exp_list', l); },
  list(){ return EXP.rawList().filter(e => !e.deleted); },
  save(l){ store.set('exp_list', l); },
  settled(){ return store.get('exp_settled', {}); },
  saveSettled(s){ store.set('exp_settled', s); },
  twdOf(e, rate){
    const r = rate || store.get('rate', 0.215);
    if (isExpTwdOrig(e)) return Math.round(Number(e.origAmt));
    return Math.round((Number(e?.jpy) || 0) * r);
  },
  settle(rate){
    const r = rate || store.get('rate', 0.215);
    const m = EXP.members();
    const paid = Object.fromEntries(m.map(n => [n, 0]));
    const share = Object.fromEntries(m.map(n => [n, 0]));
    const bal = Object.fromEntries(m.map(n => [n, 0]));
    EXP.list().forEach(e => {
      const who = (e.split || []).filter(n => n in bal);
      if (!who.length || !(e.payer in bal)) return;
      const amtTwd = EXP.twdOf(e, r);
      paid[e.payer] += amtTwd;
      bal[e.payer] += amtTwd;
      const each = amtTwd / who.length;
      who.forEach(n => { share[n] += each; bal[n] -= each; });
    });
    const cr = [], db = [];
    Object.entries(bal).forEach(([n,v]) => { if (v > 0.5) cr.push([n,v]); else if (v < -0.5) db.push([n,-v]); });
    cr.sort((a,b) => b[1] - a[1]);
    db.sort((a,b) => b[1] - a[1]);
    const tx = []; let i = 0, j = 0;
    while (i < cr.length && j < db.length){
      const amt = Math.min(cr[i][1], db[j][1]);
      const twd = Math.round(amt);
      tx.push({from: db[j][0], to: cr[i][0], twd, jpy: Math.round(twd / r), key: `${db[j][0]}->${cr[i][0]}:${twd}`});
      cr[i][1] -= amt; db[j][1] -= amt;
      if (cr[i][1] < .5) i++;
      if (db[j][1] < .5) j++;
    }
    return {paid, share, bal, tx};
  }
};

function expDetectCat(e){
  if (e.cat) return e.cat;
  const hit = EXP_CATS.find(c => String(e.desc || '').startsWith(c.split(' ')[0]));
  return hit || '📦 其他';
}
function expOrderedCats(){
  const freq = {};
  EXP.list().forEach(e => { const c = expDetectCat(e); freq[c] = (freq[c] || 0) + 1; });
  return EXP_CATS.map((c, idx) => ({c, idx, n: freq[c] || 0}))
    .sort((a, b) => (b.n - a.n) || (a.idx - b.idx))
    .map(x => x.c);
}

function syncSheetViewport(){
  const m = document.querySelector('.sheet-wrap.open');
  if (!m) return;
  const card = m.querySelector('.sheet-card');
  if (window.visualViewport && card){
    const vv = window.visualViewport;
    m.style.height = vv.height + 'px';
    m.style.top = vv.offsetTop + 'px';
    m.style.bottom = 'auto';
    card.style.maxHeight = Math.max(220, Math.floor(vv.height * 0.94)) + 'px';
  }
}
if (window.visualViewport){
  window.visualViewport.addEventListener('resize', syncSheetViewport);
  window.visualViewport.addEventListener('scroll', syncSheetViewport);
}
let expModalInitSnap = '';
let expDiscardPromptOpen = false;
function getExpFormSnapshot(){
  const form = $('#expForm');
  if (!form) return '';
  const cat = form.querySelector('#expChips button[data-v][aria-pressed="true"]')?.dataset.v || '';
  const payer = form.querySelector('#expPayerGroup button[data-p][aria-pressed="true"]')?.dataset.p || '';
  const split = [...form.querySelectorAll('#expWho button[aria-pressed="true"]')].map(b => b.dataset.s).join(',');
  const method = form.querySelector('#expMethodGroup button[data-m][aria-pressed="true"]')?.dataset.m || '';
  return JSON.stringify({
    amt: ($('#expJpy')?.value || '').trim(),
    desc: ($('#expDesc')?.value || '').trim(),
    cur: expState.cur,
    day: $('#expDay')?.value || '',
    cat, payer, split, method
  });
}
function isExpFormDirty(){
  return !!($('#expFormModal')?.classList.contains('open') && expModalInitSnap && getExpFormSnapshot() !== expModalInitSnap);
}
window.addEventListener('beforeunload', ev => {
  if (isExpFormDirty()) {
    ev.preventDefault();
    ev.returnValue = '';
  }
});
function resetExpModalState(){
  expState.editId = null;
  expModalInitSnap = '';
}
function closeExpModal(){
  closeModal('#expFormModal', { force: true });
}
bindModal('#expFormModal', '#closeExpModalBtn', resetExpModalState, () => {
  if (!isExpFormDirty()) return true;
  if (expDiscardPromptOpen) return false;
  expDiscardPromptOpen = true;
  openConfirmDialog({
    title: '捨棄未儲存的記帳？',
    message: '表單內容尚未儲存，確定要關閉嗎？',
    confirmText: '捨棄並關閉',
    cancelText: '繼續編輯',
    danger: true
  }).then(ok => {
    expDiscardPromptOpen = false;
    if (ok) closeExpModal();
  });
  return false;
});
$('#expModalSaveBtn')?.addEventListener('click', () => {
  const f = $('#expForm');
  if (f) f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event('submit', {cancelable:true}));
});

function openExpModal(editId = null, dupSource = null){
  const body = $('#expFormBody'); if (!body) return;
  const m = EXP.members();
  const list = EXP.list();
  const rate = store.get('rate', 0.215);
  expState.editId = editId;
  const editing = editId ? list.find(e => e.id === editId) : null;
  if (editId && !editing) expState.editId = null;
  const src = editing || dupSource;

  const defaultNewDay = expState.day !== 'all'
    ? +expState.day
    : (todayIdx() >= 0
      ? todayIdx() + 1
      : (expState.lastDay !== null
        ? expState.lastDay
        : (jstNow().date < DAYS[0].date ? 0 : state.day + 1)));
  const formDay = src ? src.day : defaultNewDay;
  const formCur = src ? (src.origCur || 'JPY') : expState.cur;
  const formAmt = editing ? (editing.origAmt ?? editing.jpy) : (dupSource ? '' : (expState.prefillJpy ?? ''));
  const formCat = src ? expDetectCat(src) : expState.selectedCat;
  const formMethod = src ? normMethod(src.method) : normMethod(expState.method);
  const formPayer = src && m.includes(src.payer) ? src.payer : (expState.selectedPayer && m.includes(expState.selectedPayer) ? expState.selectedPayer : m[0]);
  const formSplit = src ? (src.split || []).filter(x => m.includes(x)) : (expState.selectedSplit ? expState.selectedSplit.filter(x => m.includes(x)) : m.slice());
  const formDesc = src ? (src.desc || '') : '';
  if (expState.prefillJpy !== null) expState.prefillJpy = null;
  expState.cur = formCur;

  const orderedCats = expOrderedCats();
  const selCatIdx = orderedCats.indexOf(formCat);
  if (selCatIdx >= 6) orderedCats.splice(5, 0, orderedCats.splice(selCatIdx, 1)[0]);
  const extraCatCount = Math.max(0, orderedCats.length - 6);

  $('#expModalTitle').textContent = editing ? '編輯記帳' : (dupSource ? '複製記帳' : '新增記帳');
  $('#expModalSaveBtn').innerHTML = `${uiIcon('check')}<span>${editing ? '更新' : '儲存'}</span>`;
  body.innerHTML = `
    <form id="expForm" class="exp-form-v2" novalidate>
      <!-- 1. 金額與幣別置頂（黃金動線） -->
      <div class="exp-amt-hero">
        <div class="exp-amt-wrap">
          <div class="exp-cur-seg" id="expCurSeg">
            <button type="button" data-cur="JPY" aria-pressed="${formCur === 'JPY'}">¥ 日幣</button>
            <button type="button" data-cur="TWD" aria-pressed="${formCur === 'TWD'}">$ 台幣</button>
          </div>
          <input id="expJpy" type="number" inputmode="decimal" min="1" step="any" value="${esc(String(formAmt))}" placeholder="${formCur === 'JPY' ? '輸入日幣金額…' : '輸入台幣金額…'}" enterkeyhint="done" required aria-label="金額" aria-describedby="expAmtErr">
        </div>
        <div class="exp-conv-preview" id="expConvPreview"></div>
        <div class="exp-field-err" id="expAmtErr" role="alert" hidden></div>
      </div>

      <!-- 2. 常用類別晶片（預設前 6 項，點擊展開全部） -->
      <div class="exp-chips" id="expChips" aria-label="選擇類別">
        ${orderedCats.map((c, idx) => `<button type="button" data-v="${esc(c)}" aria-pressed="${formCat === c}"${idx >= 6 ? ' class="exp-cat-extra" hidden' : ''}>${esc(c)}</button>`).join('')}
        ${extraCatCount > 0 ? `<button type="button" class="exp-cat-more" id="expMoreCatsBtn" aria-expanded="false">更多類別（+${extraCatCount}）</button>` : ''}
      </div>

      <!-- 3. 項目說明（選填全寬） -->
      <input id="expDesc" value="${esc(formDesc)}" placeholder="項目說明（選填，留空則用類別名稱）…" autocomplete="off" enterkeyhint="done" aria-label="項目說明">

      <!-- 4. 付款人 & 分攤成員 -->
      <div class="exp-people-grid">
        <div class="exp-people-row">
          <div class="exp-split-hd"><span class="exp-mini-lbl">付款</span></div>
          <div class="exp-member-pills" id="expPayerGroup">
            ${m.map(n => `<button type="button" data-p="${esc(n)}" aria-pressed="${formPayer === n}">${esc(n)}</button>`).join('')}
          </div>
        </div>
        <div class="exp-people-row">
          <div class="exp-split-hd">
            <span class="exp-mini-lbl">分攤</span>
            <span class="exp-quick-split">
              <button type="button" id="expSplitAll">全選</button>
              ${(() => { const ac = getExpAdults(m).length; return ac && ac < m.length ? `<button type="button" id="expSplitAdults">大人 ${ac} 位</button>` : ''; })()}
              <button type="button" id="expSplitNone">清除</button>
            </span>
          </div>
          <div class="exp-member-pills" id="expWho" aria-describedby="expSplitErr">
            ${(() => {
              const adultSet = new Set(getExpAdults(m));
              return m.map(n => {
                const isKid = !adultSet.has(n);
                return `<button type="button" data-s="${esc(n)}" aria-pressed="${formSplit.includes(n)}"${isKid ? ` aria-label="${esc(n)}（小孩）" title="小孩成員（可於管理成員調整身分）"` : ''}>${esc(n)}${isKid ? '<span class="kid-tag" aria-hidden="true">小</span>' : ''}</button>`;
              }).join('');
            })()}
          </div>
          <div class="exp-field-err" id="expSplitErr" role="alert" hidden></div>
        </div>
      </div>

      <!-- 5. 日期 & 付款方式（有預設值，放底部低干擾區） -->
      <div class="exp-meta-foot">
        <select id="expDay" class="exp-day-sel" aria-label="日期">
          <option value="0" ${+formDay === 0 ? 'selected' : ''}>行前</option>
          ${DAYS.map((d,i) => `<option value="${i+1}" ${+formDay === i+1 ? 'selected' : ''}>${fmtMD(d)}</option>`).join('')}
        </select>
        <div class="exp-method-pills" id="expMethodGroup">
          ${EXP_METHODS.map(pm => `<button type="button" data-m="${esc(pm)}" aria-pressed="${formMethod === pm}"><span class="pm-ic">${EXP_METHOD_ICONS[pm]||''}</span><span>${esc(pm)}</span></button>`).join('')}
        </div>
      </div>

      <button type="submit" hidden aria-hidden="true"></button>
    </form>`;

  const amtHero = body.querySelector('.exp-amt-hero');
  const amtInp = $('#expJpy');
  const amtErr = $('#expAmtErr');
  const whoBox = $('#expWho');
  const splitErr = $('#expSplitErr');
  const clearAmtErr = () => {
    amtHero?.classList.remove('is-invalid');
    if (amtErr) amtErr.hidden = true;
  };
  const clearSplitErr = () => {
    whoBox?.classList.remove('is-invalid');
    if (splitErr) splitErr.hidden = true;
  };

  const updatePreview = () => {
    const pv = $('#expConvPreview'); if (!pv) return;
    const raw = parseFloat(amtInp?.value);
    if (!raw || raw <= 0){ pv.textContent = ''; return; }
    const splitCnt = body.querySelectorAll('#expWho button[aria-pressed="true"]').length;
    const twdTotal = expState.cur === 'JPY' ? Math.round(raw * rate) : Math.round(raw);
    if (expState.cur === 'JPY') {
      const each = splitCnt > 0 ? ` · ${splitCnt}人分攤每人約 NT$${FMT_INT.format(Math.round(twdTotal / splitCnt))}` : '';
      pv.textContent = `≈ NT$${FMT_INT.format(twdTotal)}${each}`;
    } else {
      pv.textContent = splitCnt > 0
        ? `${splitCnt}人分攤 · 每人 NT$${FMT_INT.format(Math.round(twdTotal / splitCnt))}（台幣鎖定）`
        : '台幣原幣鎖定（不隨匯率變動）';
    }
  };
  updatePreview();
  body.querySelectorAll('#expChips button[data-v]').forEach(b => b.onclick = () => {
    expState.selectedCat = b.dataset.v;
    body.querySelectorAll('#expChips button[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
  $('#expMoreCatsBtn')?.addEventListener('click', () => {
    body.querySelectorAll('#expChips button.exp-cat-extra').forEach(x => { x.hidden = false; });
    const moreBtn = $('#expMoreCatsBtn');
    if (moreBtn){
      moreBtn.setAttribute('aria-expanded', 'true');
      moreBtn.hidden = true;
    }
  });
  body.querySelectorAll('#expCurSeg button').forEach(b => b.onclick = () => {
    expState.cur = b.dataset.cur;
    body.querySelectorAll('#expCurSeg button').forEach(x => x.setAttribute('aria-pressed', x === b));
    if (amtInp) amtInp.placeholder = expState.cur === 'JPY' ? '輸入日幣金額' : '輸入台幣金額';
    updatePreview();
  });
  amtInp?.addEventListener('input', () => { clearAmtErr(); updatePreview(); });

  body.querySelectorAll('#expMethodGroup button').forEach(b => b.onclick = () => {
    expState.method = b.dataset.m;
    body.querySelectorAll('#expMethodGroup button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });

  let chosenPayer = formPayer;
  body.querySelectorAll('#expPayerGroup button').forEach(b => b.onclick = () => {
    chosenPayer = b.dataset.p;
    expState.selectedPayer = chosenPayer;
    body.querySelectorAll('#expPayerGroup button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });

  const syncSplitState = () => {
    expState.selectedSplit = [...body.querySelectorAll('#expWho button[aria-pressed="true"]')].map(b => b.dataset.s);
    if (expState.selectedSplit.length) clearSplitErr();
    updatePreview();
  };
  body.querySelectorAll('#expWho button').forEach(b => b.onclick = () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    syncSplitState();
  });
  $('#expSplitAll')?.addEventListener('click', () => { body.querySelectorAll('#expWho button').forEach(b => b.setAttribute('aria-pressed', 'true')); syncSplitState(); });
  $('#expSplitAdults')?.addEventListener('click', () => {
    const adultSet = new Set(getExpAdults(m));
    body.querySelectorAll('#expWho button').forEach(b => b.setAttribute('aria-pressed', String(adultSet.has(b.dataset.s))));
    syncSplitState();
  });
  $('#expSplitNone')?.addEventListener('click', () => { body.querySelectorAll('#expWho button').forEach(b => b.setAttribute('aria-pressed', 'false')); syncSplitState(); });

  $('#expForm')?.addEventListener('submit', ev => {
    ev.preventDefault();
    const rawAmt = parseFloat(amtInp.value);
    if (!rawAmt || rawAmt <= 0){
      amtHero?.classList.add('is-invalid');
      if (amtErr){ amtErr.textContent = '請輸入大於 0 的金額'; amtErr.hidden = false; }
      amtInp?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      amtInp?.focus();
      return;
    }
    clearAmtErr();
    const split = [...body.querySelectorAll('#expWho button[aria-pressed="true"]')].map(b => b.dataset.s);
    if (!split.length){
      whoBox?.classList.add('is-invalid');
      if (splitErr){ splitErr.textContent = '請至少選一位分攤成員'; splitErr.hidden = false; }
      whoBox?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      whoBox?.querySelector('button')?.focus();
      return;
    }
    clearSplitErr();
    const cat = body.querySelector('#expChips button[data-v][aria-pressed="true"]')?.dataset.v || expState.selectedCat;
    const desc = $('#expDesc').value.trim() || cat.replace(/^\S+\s*/, '');
    const jpy = expState.cur === 'TWD' ? Math.round(rawAmt / rate) : Math.round(rawAmt);
    const now = Date.now();
    const entry = {
      id: editing ? editing.id : now,
      desc,
      cat,
      jpy,
      origAmt: rawAmt,
      origCur: expState.cur,
      rateUsed: rate,
      method: body.querySelector('#expMethodGroup button[aria-pressed="true"]')?.dataset.m || expState.method,
      day: +$('#expDay').value,
      payer: chosenPayer,
      split,
      updatedAt: now,
      deleted: false
    };
    const nextList = EXP.rawList();
    if (editing){
      const pos = nextList.findIndex(x => x.id === editing.id);
      if (pos >= 0) nextList[pos] = entry;
      expState.activeRowId = null;
      showToast('✅ 已更新記帳項目');
    } else {
      nextList.push(entry);
      const amtLbl = expState.cur === 'TWD' ? `NT$${FMT_INT.format(Math.round(rawAmt))}` : `¥${FMT_INT.format(Math.round(jpy))}`;
      showToast(`✅ 已記帳：${desc} ${amtLbl}`);
    }
    EXP.saveRaw(nextList);
    if (!editing) expState.lastDay = entry.day;
    cloudSync.recordExpense(entry);
    closeExpModal();
    renderExp();
  });

  openModal('#expFormModal', { autoFocusSel: formAmt ? '#expDesc' : '#expJpy', desktopOnlyFocus: true });
  syncSheetViewport();
  expModalInitSnap = getExpFormSnapshot();
  $('#expChips button[aria-pressed="true"]')?.scrollIntoView({inline:'nearest', block:'nearest'});
}

function renderExp(){
  const el = $('#expPage'); if (!el) return;
  const prevDayScroll = $('#expDayFilters')?.scrollLeft ?? null;

  const m = EXP.members();
  const list = EXP.list();
  const rate = store.get('rate', 0.215);
  const totalTwd = list.reduce((acc, e) => acc + EXP.twdOf(e, rate), 0);
  let twdOrigSum = 0, twdOrigCnt = 0, jpyOrigSum = 0, jpyOrigCnt = 0, jpyOrigTwd = 0;
  const {paid, share, bal, tx} = EXP.settle(rate);
  const settledMap = EXP.settled();
  const fJpy = n => '¥' + FMT_INT.format(Math.round(n));
  const fTwdVal = n => 'NT$' + FMT_INT.format(Math.round(n));

  // Day counts for filter chips (only show days that have entries!)
  const dayCounts = {};
  list.forEach(e => { const d = Number(e.day ?? 1); dayCounts[d] = (dayCounts[d] || 0) + 1; });
  if (expState.day !== 'all' && !dayCounts[Number(expState.day)]) expState.day = 'all';
  const activeDayKeys = Object.keys(dayCounts).map(Number).sort((a, b) => a - b);

  const showFilterBar = list.length > 0 && expState.filterOpen;

  // Category totals (TWD base) & original currency/payment method breakdown
  const catTwdTotals = {};
  const methodTwd = {'現金':0, '刷卡':0, 'IC':0};
  const methodJpyOrig = {'現金':0, '刷卡':0, 'IC':0};
  const methodCnt = {'現金':0, '刷卡':0, 'IC':0};
  list.forEach(e => {
    const tVal = EXP.twdOf(e, rate);
    const twdOrig = isExpTwdOrig(e);
    if (twdOrig) {
      twdOrigSum += tVal;
      twdOrigCnt++;
    } else {
      const j = Number(e.jpy) || 0;
      jpyOrigSum += j;
      jpyOrigCnt++;
      jpyOrigTwd += tVal;
    }
    const c = expDetectCat(e);
    catTwdTotals[c] = (catTwdTotals[c] || 0) + tVal;
    const pm = normMethod(e.method);
    methodTwd[pm] = (methodTwd[pm] || 0) + tVal;
    if (!twdOrig) methodJpyOrig[pm] = (methodJpyOrig[pm] || 0) + (Number(e.jpy) || 0);
    methodCnt[pm] = (methodCnt[pm] || 0) + 1;
  });
  const catRows = Object.entries(catTwdTotals).sort((a, b) => b[1] - a[1]);
  const donutR = 34, donutC = 2 * Math.PI * donutR;
  let donutOffset = 0;
  const donutSegs = totalTwd > 0 ? catRows.map(([c, v]) => {
    const len = (v / totalTwd) * donutC;
    const [stroke] = expCatColor(c);
    const seg = `<circle cx="44" cy="44" r="${donutR}" fill="none" stroke="${stroke}" stroke-width="12" stroke-dasharray="${len.toFixed(2)} ${(donutC - len).toFixed(2)}" stroke-dashoffset="${(-donutOffset).toFixed(2)}" transform="rotate(-90 44 44)"/>`;
    donutOffset += len;
    return seg;
  }).join('') : '';

  const unsettledCnt = tx.filter(t => !settledMap[t.key]).length;
  const allSettled = tx.length > 0 && unsettledCnt === 0;
  const avgTwd = m.length ? fTwdVal(totalTwd / m.length) : 'NT$0';
  const origSummaryHtml = (twdOrigCnt > 0 && jpyOrigCnt > 0)
    ? `<div class="exp-hero-orig">台幣實付 <b>${fTwdVal(twdOrigSum)}</b> ＋ 日幣實付 <b>${fJpy(jpyOrigSum)}</b></div>`
    : twdOrigCnt > 0
      ? `<div class="exp-hero-orig">台幣原幣實付 <b>${fTwdVal(twdOrigSum)}</b></div>`
      : jpyOrigCnt > 0
        ? `<div class="exp-hero-orig">日幣原幣實付 <b>${fJpy(jpyOrigSum)}</b></div>`
        : '';

  el.innerHTML = `
    <!-- TWD-first 總覽＋原幣別構成＋「＋ 記一筆」與匯率膠囊 -->
    <div class="page-hero exp-hero">
      <div class="exp-hero-info">
        <h2 class="exp-hero-eyebrow">旅途記帳與分帳</h2>
        <div class="exp-hero-amt">${fTwdVal(totalTwd)} <span class="exp-hero-avg">均 ${avgTwd}/人</span></div>
        ${origSummaryHtml}
        <div class="exp-hero-sub"><span>共 ${list.length} 筆</span>${cloudSync.pillHtml()}</div>
      </div>
      <div class="exp-hero-actions">
        <button type="button" class="exp-add-btn" id="expAddBtn">${uiIcon('plus')}<span>記一筆</span></button>
        <button type="button" class="hero-pill-btn" id="expRefreshRate" title="點擊更新即時匯率"><span>1 JPY=${rate}</span>${uiIcon('refresh')}</button>
      </div>
    </div>

    <!-- 手機版分頁切換（桌機隱藏） -->
    <div class="exp-mob-tabs" role="tablist" aria-label="記帳檢視切換">
      <button type="button" role="tab" data-exptab="ledger" aria-controls="expMainPane" aria-selected="${expState.tab === 'ledger'}">${uiIcon('list')}<span>花費明細 (${list.length})</span></button>
      <button type="button" role="tab" data-exptab="settle" aria-controls="expSidePane" aria-selected="${expState.tab === 'settle'}">${uiIcon('check')}<span>結算與統計${unsettledCnt ? ` · 待轉 ${unsettledCnt}` : (allSettled ? ' · 已結清' : '')}</span></button>
    </div>

    <div class="exp-layout" data-tab="${expState.tab}">
      <div class="exp-main" id="expMainPane">
        <!-- 純粹好讀的花費明細卡片 -->
        <div class="box exp-card">
          <div class="exp-card-hd">
            <h3 class="card-hd-ic">${uiIcon('list')}<span>花費明細</span></h3>
            <div class="exp-hd-acts">
              <button type="button" class="exp-ghost-btn exp-mob-tools-btn" id="expToolsQuick">${uiIcon('settings')}<span>管理</span></button>
              <button type="button" class="exp-ghost-btn" id="expResetFilter" hidden>${uiIcon('close')}<span>清除</span></button>
              <button type="button" class="exp-ghost-btn" id="expToggleFilter"${!list.length ? ' hidden' : ''}>${uiIcon('filter')}<span>篩選</span></button>
            </div>
          </div>

          ${activeDayKeys.length ? `<div class="filters hscroll" id="expDayFilters">
            <button type="button" data-d="all" aria-pressed="${expState.day === 'all'}">全部 (${list.length})</button>
            ${activeDayKeys.map(dk => `<button type="button" data-d="${dk}" aria-pressed="${String(expState.day) === String(dk)}">${esc(expDayShort(dk))} (${dayCounts[dk]})</button>`).join('')}
          </div>` : ''}

          <div class="exp-filter-bar" id="expFilterBar" ${showFilterBar ? '' : 'hidden'}>
            <select id="expCatFilter" aria-label="篩選類別">
              <option value="all">全部類別</option>
              ${EXP_CATS.map(c => `<option value="${esc(c)}" ${expState.cat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
            <select id="expPayerFilter" aria-label="篩選付款人">
              <option value="all">全部付款人</option>
              ${m.map(n => `<option value="${esc(n)}" ${expState.payer === n ? 'selected' : ''}>${esc(n)} 付</option>`).join('')}
            </select>
            <select id="expMethodFilter" aria-label="篩選付款方式">
              <option value="all">全部方式</option>
              ${EXP_METHODS.map(pm => `<option value="${esc(pm)}" ${expState.filterMethod === pm ? 'selected' : ''}>${esc(pm)}</option>`).join('')}
            </select>
            <select id="expCurFilter" aria-label="篩選幣別">
              <option value="all">全部幣別</option>
              <option value="TWD" ${expState.filterCur === 'TWD' ? 'selected' : ''}>台幣原幣</option>
              <option value="JPY" ${expState.filterCur === 'JPY' ? 'selected' : ''}>日幣原幣</option>
            </select>
            <input id="expSearchInp" type="search" value="${esc(expState.q)}" placeholder="搜尋項目…" aria-label="搜尋記帳項目" autocomplete="off">
          </div>
          <div id="expLedgerDynamic"></div>
        </div>
      </div>

      <!-- 結算、收支表、實付幣別與方式、類別佔比（支援點擊鑽取明細） -->
      <aside class="exp-side" id="expSidePane">
        <div class="box exp-card">
          <div class="exp-card-hd">
            <h3 class="card-hd-ic">${uiIcon('check')}<span>智慧結算（最少轉帳）</span></h3>
            <div class="exp-hd-acts">
              ${allSettled ? `<span class="pill done">${uiIcon('check')}<span>全員已結清</span></span>` : ''}
              <button type="button" class="exp-ghost-btn" id="expCopy"${!list.length ? ' hidden' : ''}>${uiIcon('copy')}<span>複製結算</span></button>
            </div>
          </div>
          ${tx.length ? `<div class="exp-tx-list">${tx.map(t => {
            const done = !!settledMap[t.key];
            return `<label class="exp-tx-row ${done ? 'done' : ''}">
              <input type="checkbox" data-settle="${esc(t.key)}" ${done ? 'checked' : ''}>
              <span class="exp-tx-who"><b>${esc(t.from)}</b> → <b>${esc(t.to)}</b></span>
              <span class="exp-tx-amt"><b>${fTwdVal(t.twd)}</b></span>
            </label>`;
          }).join('')}</div><div class="exp-settle-note">新增帳目或匯率變動時，將自動重算應轉金額。</div>` : (list.length ? '<div class="wxnote">目前帳目已平衡，不需要互相轉帳。</div>' : '<div class="wxnote">新增第一筆花費後，將自動計算最少轉帳方式。</div>')}
        </div>

        <div class="box exp-card">
          <div class="exp-card-hd">
            <h3 class="card-hd-ic">${uiIcon('users')}<span>每人收支明細</span></h3>
            ${list.length ? '<small class="exp-hd-hint">點成員核帳 →</small>' : ''}
          </div>
          <div class="exp-bal-wrap">
            <table class="exp-bal-tbl">
              <thead><tr><th>成員</th><th>已付</th><th>應攤</th><th>結餘</th></tr></thead>
              <tbody>
                ${m.map(n => {
                  const bTwd = Math.round(bal[n] || 0);
                  const cls = bTwd > 0 ? 'pos' : bTwd < 0 ? 'neg' : '';
                  const sign = bTwd > 0 ? '+' : bTwd < 0 ? '-' : '';
                  const active = expState.member === n ? 'is-selected' : '';
                  return list.length
                    ? `<tr class="exp-bal-row ${active}" data-member="${esc(n)}">
                        <td><button type="button" class="exp-bal-btn" data-member-btn="${esc(n)}" aria-pressed="${expState.member === n}" title="點擊查看 ${esc(n)} 相關明細"><b>${esc(n)}</b><span class="exp-bal-chev" aria-hidden="true">›</span></button></td>
                        <td>${fTwdVal(paid[n] || 0)}</td>
                        <td>${fTwdVal(share[n] || 0)}</td>
                        <td class="exp-bal-net ${cls}">${sign}NT$${FMT_INT.format(Math.abs(bTwd))}</td>
                      </tr>`
                    : `<tr class="exp-bal-row is-static">
                        <td><b>${esc(n)}</b></td>
                        <td>${fTwdVal(paid[n] || 0)}</td>
                        <td>${fTwdVal(share[n] || 0)}</td>
                        <td class="exp-bal-net ${cls}">${sign}NT$${FMT_INT.format(Math.abs(bTwd))}</td>
                      </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        ${list.length ? `<div class="box exp-card">
          <div class="exp-card-hd">
            <h3 class="card-hd-ic">${uiIcon('card')}<span>實付幣別與方式</span></h3>
            <small class="exp-hd-hint">點區塊查明細 →</small>
          </div>
          <div class="exp-cur-grid">
            <button type="button" class="exp-pm-box is-clickable" data-drill-cur="TWD" aria-pressed="${expState.filterCur === 'TWD'}">
              <span class="exp-pm-hd"><span>台幣原幣（${twdOrigCnt} 筆）</span></span>
              <b>${fTwdVal(twdOrigSum)}</b>
              <small>固定不隨匯率變動</small>
            </button>
            <button type="button" class="exp-pm-box is-clickable" data-drill-cur="JPY" aria-pressed="${expState.filterCur === 'JPY'}">
              <span class="exp-pm-hd"><span>日幣原幣（${jpyOrigCnt} 筆）</span></span>
              <b>${fJpy(jpyOrigSum)}</b>
              <small>${jpyOrigCnt ? `≈ ${fTwdVal(jpyOrigTwd)}` : '0 筆'}</small>
            </button>
          </div>
          <div class="exp-pm-grid">
            ${EXP_METHODS.map(pm => {
              const tSum = methodTwd[pm] || 0;
              const jSum = methodJpyOrig[pm] || 0;
              const cnt = methodCnt[pm] || 0;
              return `<button type="button" class="exp-pm-box is-clickable" data-drill-method="${esc(pm)}" aria-pressed="${expState.filterMethod === pm}">
                <span class="exp-pm-hd"><span class="pm-ic">${EXP_METHOD_ICONS[pm]}</span><span>${esc(pm)}</span></span>
                <b>${fTwdVal(tSum)}</b>
                <small>${jSum > 0 ? `含 ${fJpy(jSum)}` : (cnt > 0 ? '台幣原幣' : '0 筆')}</small>
              </button>`;
            }).join('')}
          </div>
        </div>` : ''}

        ${catRows.length ? `<div class="box exp-card">
          <div class="exp-card-hd">
            <h3 class="card-hd-ic">${uiIcon('chart')}<span>類別花費佔比</span></h3>
            <small class="exp-hd-hint">點類別查明細 →</small>
          </div>
          <div class="exp-chart-wrap">
            <svg class="exp-donut" viewBox="0 0 88 88" aria-hidden="true">
              <circle cx="44" cy="44" r="${donutR}" fill="none" stroke="var(--surface2)" stroke-width="12"/>
              ${donutSegs}
              <text x="44" y="42" text-anchor="middle" class="exp-donut-n">${catRows.length} 類</text>
              <text x="44" y="54" text-anchor="middle" class="exp-donut-s">${list.length} 筆</text>
            </svg>
            <div class="exp-bars">
              ${catRows.map(([c, v]) => {
                const pct = totalTwd ? Math.round(v / totalTwd * 100) : 0;
                const [col] = expCatColor(c);
                return `<button type="button" class="exp-bar-row is-clickable" data-drill-cat="${esc(c)}" aria-pressed="${expState.cat === c}">
                  <span class="exp-bar-top"><span><i class="exp-dot" style="background:${col}"></i>${esc(c)}</span><span><b>${fTwdVal(v)}</b> <small>(${pct}%)</small></span></span>
                  <span class="exp-bar-track"><i style="width:${pct}%;background:${col}"></i></span>
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>` : ''}

        <!-- 桌機管理工具列（行動版收於右上角管理鈕避免重複） -->
        <div class="exp-tools-bar">
          <button type="button" id="expCsv"${!list.length ? ' disabled aria-disabled="true"' : ''}>${uiIcon('download')}<span>匯出</span></button>
          <button type="button" id="expImportCsv">${uiIcon('upload')}<span>匯入</span></button>
          <button type="button" id="expNames">${uiIcon('users')}<span>成員</span></button>
          <button type="button" id="expClear"${!list.length ? ' disabled aria-disabled="true"' : ''}>${uiIcon('trash')}<span>清空</span></button>
        </div>
      </aside>
    </div>
    <button type="button" class="exp-fab" id="expFab" aria-label="新增一筆記帳">${uiIcon('plus')}<span>記一筆</span></button>
    <input type="file" id="expCsvFile" accept=".csv,text/csv" hidden>
  `;

  // Restore horizontal scroll position
  const dfEl = $('#expDayFilters');
  if (dfEl && prevDayScroll !== null) dfEl.scrollLeft = prevDayScroll;

  // Scroll-aware FAB (only visible when Hero scrolls out on mobile ledger tab)
  let heroOutOfView = false;
  const syncFabVis = () => {
    const show = heroOutOfView && expState.tab === 'ledger' && document.body.classList.contains('on-expense');
    $('#expFab')?.classList.toggle('show', show);
    document.body.classList.toggle('fab-visible', show);
  };
  if (window._expHeroObs) { window._expHeroObs.disconnect(); window._expHeroObs = null; }
  const heroEl = el.querySelector('.exp-hero');
  if (heroEl && 'IntersectionObserver' in window){
    window._expHeroObs = new IntersectionObserver(entries => {
      heroOutOfView = !entries[0].isIntersecting;
      syncFabVis();
    }, {threshold: 0.05});
    window._expHeroObs.observe(heroEl);
  }
  syncFabVis();

  // Open add modal buttons
  $('#expAddBtn').onclick = () => openExpModal(null);
  $('#expFab')?.addEventListener('click', () => openExpModal(null));
  $('#expRefreshRate').onclick = () => fetchLiveRate(true);
  const expSyncPill = $('#expPage .sync-pill');
  expSyncPill?.addEventListener('click', () => handleSyncPillClick(expSyncPill));

  // Mobile sub-tabs
  el.querySelectorAll('[data-exptab]').forEach(b => b.onclick = () => {
    expState.tab = b.dataset.exptab;
    el.querySelector('.exp-layout')?.setAttribute('data-tab', expState.tab);
    el.querySelectorAll('[data-exptab]').forEach(x => x.setAttribute('aria-selected', x === b));
    syncFabVis();
  });

  const getAdvFilterCount = () =>
    (expState.cat !== 'all' ? 1 : 0) +
    (expState.payer !== 'all' ? 1 : 0) +
    (expState.filterMethod !== 'all' ? 1 : 0) +
    (expState.filterCur !== 'all' ? 1 : 0) +
    (expState.q.trim() ? 1 : 0);

  const updateLedgerDynamic = () => {
    const dyn = $('#expLedgerDynamic');
    if (!dyn) return;
    const qLower = expState.q.trim().toLowerCase();
    const advFilterCount = getAdvFilterCount();
    const filtered = list.filter(e => {
      if (expState.day !== 'all' && String(e.day) !== String(expState.day)) return false;
      if (expState.cat !== 'all' && expDetectCat(e) !== expState.cat) return false;
      if (expState.payer !== 'all' && e.payer !== expState.payer) return false;
      if (expState.filterMethod !== 'all' && normMethod(e.method) !== expState.filterMethod) return false;
      if (expState.filterCur === 'TWD' && !isExpTwdOrig(e)) return false;
      if (expState.filterCur === 'JPY' && isExpTwdOrig(e)) return false;
      if (expState.member !== 'all' && e.payer !== expState.member && !(e.split || []).includes(expState.member)) return false;
      if (qLower && !`${e.desc} ${e.payer} ${expDetectCat(e)} ${normMethod(e.method)}`.toLowerCase().includes(qLower)) return false;
      return true;
    });
    const isFiltered = expState.day !== 'all' || expState.member !== 'all' || advFilterCount > 0;
    let fTwdSum = 0, fTwdOrigSum = 0, fJpyOrigSum = 0;
    filtered.forEach(e => {
      const t = EXP.twdOf(e, rate);
      fTwdSum += t;
      if (isExpTwdOrig(e)) fTwdOrigSum += t;
      else fJpyOrigSum += (Number(e.jpy) || 0);
    });
    const filterOrigParts = [];
    if (fTwdOrigSum > 0) filterOrigParts.push(`台幣 ${fTwdVal(fTwdOrigSum)}`);
    if (fJpyOrigSum > 0) filterOrigParts.push(`日幣 ${fJpy(fJpyOrigSum)}`);
    const filterOrigTxt = filterOrigParts.length
      ? (fJpyOrigSum > 0 ? `（${filterOrigParts.join(' ＋ ')}）` : '（台幣原幣）')
      : '';

    const resetBtn = $('#expResetFilter');
    if (resetBtn) resetBtn.hidden = !list.length || !isFiltered;
    const toggleBtn = $('#expToggleFilter');
    if (toggleBtn) {
      toggleBtn.innerHTML = `${uiIcon('filter')}<span>篩選${advFilterCount ? ` (${advFilterCount})` : ''}</span>`;
      toggleBtn.classList.toggle('active', expState.filterOpen || advFilterCount > 0);
    }

    const groups = new Map();
    filtered.slice().reverse().forEach(e => {
      const k = Number(e.day ?? 1);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(e);
    });
    const sortedGroupKeys = [...groups.keys()].sort((a, b) => a - b);

    dyn.innerHTML = `
      ${expState.member !== 'all' ? `<div class="exp-member-banner"><span class="inline-ic">${uiIcon('users')}<span>僅看「<b>${esc(expState.member)}</b>」相關明細（付或攤）</span></span><button type="button" id="expClearMember">${uiIcon('close')}<span>顯示全部</span></button></div>` : ''}
      ${isFiltered ? `<div class="exp-filter-sum">篩選：<b>${filtered.length} 筆</b>｜<b>${fTwdVal(fTwdSum)}</b>${filterOrigTxt}</div>` : ''}
      ${sortedGroupKeys.length ? sortedGroupKeys.map(dk => {
        const items = groups.get(dk);
        const daySumTwd = items.reduce((acc, e) => acc + EXP.twdOf(e, rate), 0);
        const dayJpyOrig = items.reduce((acc, e) => acc + (isExpTwdOrig(e) ? 0 : (Number(e.jpy) || 0)), 0);
        return `<div class="exp-day-group">
          <div class="exp-day-hd">
            <span>${esc(expDayLabel(dk))}</span>
            <span><b>${fTwdVal(daySumTwd)}</b>${dayJpyOrig > 0 ? ` <small>含 ${fJpy(dayJpyOrig)}</small>` : ''}</span>
          </div>
          <ul class="exp-list-v2">
            ${items.map(e => {
              const cat = expDetectCat(e);
              const catIcon = cat.split(' ')[0];
              const splitTxt = (e.split || []).length === m.length ? '全員' : (e.split || []).map(esc).join('、');
              const twdOrig = isExpTwdOrig(e);
              const rowTwd = EXP.twdOf(e, rate);
              const metaParts = [
                `<b>${esc(e.payer)}</b>付`,
                splitTxt,
                e.method ? esc(normMethod(e.method)) : ''
              ].filter(Boolean);
              const isOpen = String(expState.activeRowId) === String(e.id);
              return `<li class="${isOpen ? 'is-open' : ''}">
                <button type="button" class="exp-li-body" data-row-toggle="${esc(String(e.id))}" aria-expanded="${isOpen}">
                  <span class="exp-li-ic" style="background:${expCatColor(cat)[1]};border-color:${expCatColor(cat)[0]}33" title="${esc(cat)}" aria-hidden="true">${esc(catIcon)}</span>
                  <span class="exp-li-mid">
                    <span class="exp-li-title">${esc(e.desc)}</span>
                    <span class="exp-li-meta">${metaParts.join(' · ')}</span>
                  </span>
                  <span class="exp-li-amt">${twdOrig ? `<b>${fTwdVal(rowTwd)}</b><small>台幣原幣</small>` : `<b>${fJpy(e.jpy)}</b><small>≈ ${fTwdVal(rowTwd)}</small>`}</span>
                </button>
                ${isOpen ? `<div class="exp-li-actions">
                  <button type="button" data-dup="${esc(String(e.id))}">${uiIcon('copy')}<span>複製這筆</span></button>
                  <button type="button" data-edit="${esc(String(e.id))}">${uiIcon('edit')}<span>編輯這筆</span></button>
                  <button type="button" class="danger" data-del="${esc(String(e.id))}">${uiIcon('trash')}<span>刪除</span></button>
                </div>` : ''}
              </li>`;
            }).join('')}
          </ul>
        </div>`;
      }).join('') : `<div class="exp-empty">
        <div>${list.length ? '沒有符合篩選條件的記帳項目。' : '還沒有記帳紀錄，點下方按鈕即可開始自動分帳。'}</div>
        ${!list.length ? `<div class="exp-empty-acts">
          <button type="button" class="btn primary btn-sm" id="expEmptyAddBtn">${uiIcon('plus')}<span>記第一筆</span></button>
        </div>` : ''}
      </div>`}
      ${sortedGroupKeys.length && list.length <= 3 ? `<div class="exp-hint-tip">${uiIcon('alert')} 點擊任一筆明細即可複製、編輯或刪除</div>` : ''}
    `;

    dyn.querySelector('#expEmptyAddBtn')?.addEventListener('click', () => openExpModal(null));
    dyn.querySelector('#expClearMember')?.addEventListener('click', () => {
      expState.member = 'all';
      el.querySelectorAll('.exp-bal-row.is-selected').forEach(r => r.classList.remove('is-selected'));
      updateLedgerDynamic();
    });
    dyn.querySelectorAll('[data-row-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.rowToggle;
        expState.activeRowId = String(expState.activeRowId) === String(id) ? null : id;
        updateLedgerDynamic();
      });
    });
    dyn.querySelectorAll('[data-dup]').forEach(b => b.onclick = ev => {
      ev.stopPropagation();
      const srcItem = list.find(x => String(x.id) === String(b.dataset.dup));
      if (srcItem) openExpModal(null, srcItem);
    });
    dyn.querySelectorAll('[data-edit]').forEach(b => b.onclick = ev => {
      ev.stopPropagation();
      const hit = list.find(x => String(x.id) === String(b.dataset.edit));
      openExpModal(hit ? hit.id : b.dataset.edit);
    });
    dyn.querySelectorAll('[data-del]').forEach(b => b.onclick = async ev => {
      ev.stopPropagation();
      const id = b.dataset.del;
      const raw = EXP.rawList();
      const pos = raw.findIndex(x => String(x.id) === String(id));
      const item = pos >= 0 ? raw[pos] : null;
      const ok = await openConfirmDialog({
        title: '刪除記帳項目',
        message: `確定刪除「${item?.desc || '這筆'}」？`,
        confirmText: '確認刪除',
        danger: true
      });
      if (!ok) return;
      if (String(expState.activeRowId) === String(id)) expState.activeRowId = null;
      if (pos >= 0) {
        raw[pos] = { ...item, deleted: true, updatedAt: Date.now() };
        EXP.saveRaw(raw);
        cloudSync.recordExpense(raw[pos]);
      }
      renderExp();
      showToast(`已刪除「${item?.desc || '記帳'}」`, {
        duration: 5000,
        actionLabel: '復原',
        onAction: () => {
          if (!item) return;
          const curRaw = EXP.rawList();
          const curPos = curRaw.findIndex(x => x.id === id);
          if (curPos >= 0) {
            const restored = { ...curRaw[curPos], deleted: false, updatedAt: Date.now() };
            curRaw[curPos] = restored;
            EXP.saveRaw(curRaw);
            cloudSync.recordExpense(restored);
            renderExp();
            showToast('已復原記帳項目');
          }
        }
      });
    });
  };
  updateLedgerDynamic();

  // Filters
  $('#expToggleFilter').onclick = () => {
    expState.filterOpen = !expState.filterOpen;
    const fb = $('#expFilterBar');
    if (fb) fb.hidden = !expState.filterOpen;
    $('#expToggleFilter')?.classList.toggle('active', expState.filterOpen || getAdvFilterCount() > 0);
  };
  el.querySelectorAll('#expDayFilters button').forEach(b => b.onclick = () => {
    expState.day = b.dataset.d;
    el.querySelectorAll('#expDayFilters button').forEach(x => x.setAttribute('aria-pressed', x === b));
    updateLedgerDynamic();
  });
  $('#expCatFilter').onchange = e => { expState.cat = e.target.value; updateLedgerDynamic(); };
  $('#expPayerFilter').onchange = e => { expState.payer = e.target.value; updateLedgerDynamic(); };
  $('#expMethodFilter').onchange = e => { expState.filterMethod = e.target.value; updateLedgerDynamic(); };
  $('#expCurFilter').onchange = e => { expState.filterCur = e.target.value; updateLedgerDynamic(); };
  const expSearchInp = $('#expSearchInp');
  if (expSearchInp) {
    let imeComposing = false;
    expSearchInp.addEventListener('compositionstart', () => { imeComposing = true; });
    expSearchInp.addEventListener('compositionend', e => {
      imeComposing = false;
      expState.q = e.target.value;
      updateLedgerDynamic();
    });
    expSearchInp.addEventListener('input', e => {
      if (imeComposing || e.isComposing) return;
      expState.q = e.target.value;
      updateLedgerDynamic();
    });
  }
  $('#expResetFilter')?.addEventListener('click', () => {
    expState.day = 'all'; expState.cat = 'all'; expState.payer = 'all'; expState.filterMethod = 'all'; expState.filterCur = 'all'; expState.member = 'all'; expState.q = ''; expState.filterOpen = false;
    renderExp();
  });

  // Click statistics cards/bars -> jump to ledger filtered by currency, method, or category
  const applyExpDrill = (key, val, label) => {
    const clearing = expState[key] === val;
    expState[key] = clearing ? 'all' : val;
    if (!clearing) {
      expState.tab = 'ledger';
      expState.filterOpen = true;
    }
    renderExp();
    if (!clearing) showToast(`已篩選「${label}」明細`);
  };
  el.querySelectorAll('[data-drill-cur]').forEach(b => b.onclick = () => applyExpDrill('filterCur', b.dataset.drillCur, b.dataset.drillCur === 'TWD' ? '台幣原幣' : '日幣原幣'));
  el.querySelectorAll('[data-drill-method]').forEach(b => b.onclick = () => applyExpDrill('filterMethod', b.dataset.drillMethod, b.dataset.drillMethod));
  el.querySelectorAll('[data-drill-cat]').forEach(b => b.onclick = () => applyExpDrill('cat', b.dataset.drillCat, b.dataset.drillCat));

  // Click member in balance table -> jump to ledger filtered by that member
  el.querySelectorAll('.exp-bal-row[data-member]').forEach(tr => {
    const activateMember = () => {
      const name = tr.dataset.member;
      expState.member = expState.member === name ? 'all' : name;
      if (expState.member !== 'all') expState.tab = 'ledger';
      renderExp();
      if (expState.member !== 'all') {
        showToast(`👤 已篩選「${name}」相關明細`);
        const banner = $('.exp-member-banner');
        if (banner){
          banner.scrollIntoView({behavior:'smooth', block:'nearest'});
          banner.classList.add('pulse');
          setTimeout(() => banner.classList.remove('pulse'), 1800);
        }
      }
    };
    const btn = tr.querySelector('[data-member-btn]');
    if (btn) btn.onclick = activateMember;
    tr.onclick = ev => { if (!ev.target.closest('button')) activateMember(); };
  });

  // Settled checkboxes (re-render to update unsettled count & all-settled badge)
  el.querySelectorAll('[data-settle]').forEach(inp => inp.onchange = () => {
    const s = EXP.settled();
    s[inp.dataset.settle] = inp.checked;
    EXP.saveSettled(s);
    cloudSync.recordKey('exp_settled', s);
    renderExp();
  });

  // Copy LINE summary
  $('#expCopy').onclick = () => {
    const curBreak = (twdOrigCnt > 0 && jpyOrigCnt > 0)
      ? `台幣實付 ${fTwdVal(twdOrigSum)} ＋ 日幣實付 ${fJpy(jpyOrigSum)}，1 JPY = ${rate} TWD`
      : jpyOrigCnt > 0
        ? `日幣實付 ${fJpy(jpyOrigSum)}，1 JPY = ${rate} TWD`
        : '全數台幣原幣實付';
    const lines = [
      `🧾 2027 關東家族旅行 記帳結算`,
      `總花費：${fTwdVal(totalTwd)}（${curBreak}）`,
      `共 ${list.length} 筆｜每人平均 ${avgTwd}`,
      '',
      '【🤝 轉帳結算】',
      ...(tx.length ? tx.map(t => `${settledMap[t.key] ? '✅' : '▫️'} ${t.from} → ${t.to}：${fTwdVal(t.twd)}`) : ['已平衡，無需轉帳']),
      '',
      '【📒 花費明細】',
      ...EXP.list().map(e => `• ${expDayShort(e.day)} ${e.desc} ${isExpTwdOrig(e) ? fTwdVal(EXP.twdOf(e, rate)) : fJpy(e.jpy)}（${e.payer}付）`)
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(() => showToast('📋 已複製 LINE 結算摘要'), () => showToast('複製失敗'));
  };

  // Export CSV (UTF-8 BOM)
  $('#expCsv').onclick = () => {
    if (!list.length) return showToast('目前沒有記帳資料可匯出');
    const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [
      ['日期','類別','項目','日幣(JPY)','台幣(TWD)','原幣別','原金額','付款方式','付款人','分攤成員'],
      ...list.map(e => [
        expDayLabel(e.day), expDetectCat(e), e.desc, Math.round(e.jpy), EXP.twdOf(e, rate),
        e.origCur || 'JPY', e.origAmt ?? e.jpy, normMethod(e.method), e.payer, (e.split || []).join('、')
      ])
    ];
    const csv = '\uFEFF' + rows.map(r => r.map(q).join(',')).join('\r\n');
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = '2027關東旅行記帳.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('📥 已匯出 CSV 檔案');
  };

  // Import CSV
  $('#expImportCsv').onclick = () => $('#expCsvFile')?.click();
  $('#expCsvFile').onchange = ev => {
    const file = ev.target.files?.[0];
    ev.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const {items, extraMembers} = parseExpCsv(reader.result, rate, m);
      if (!items.length) return showToast('⚠️ CSV 內沒有可匯入的記帳資料');
      let mode = 'merge';
      if (list.length){
        mode = await openChoiceDialog({
          title: '選擇 CSV 匯入方式',
          message: `讀取到 ${items.length} 筆記帳（目前已有 ${list.length} 筆）。請問要如何匯入？`,
          choices: [
            { value: 'merge', label: '合併加入現有紀錄（保留舊紀錄）', primary: true },
            { value: 'replace', label: '覆蓋取代現有紀錄（清空舊紀錄）', danger: true }
          ]
        });
        if (!mode) return;
      }
      const now = Date.now();
      const stamped = items.map(it => ({ ...it, updatedAt: now, deleted: false }));
      if (extraMembers.length){
        const nextM = [...m, ...extraMembers];
        const nextAdults = [...new Set([...getExpAdults(m), ...extraMembers])];
        store.set('exp_members', nextM);
        store.set('exp_adults', nextAdults);
        cloudSync.recordKey('exp_members', nextM);
        cloudSync.recordKey('exp_adults', nextAdults);
        expState.selectedSplit = null;
      }
      const rawExisting = EXP.rawList();
      const next = mode === 'replace'
        ? [...rawExisting.map(e => ({ ...e, deleted: true, updatedAt: now })), ...stamped]
        : [...rawExisting, ...stamped];
      EXP.saveRaw(next);
      if (mode === 'replace') {
        EXP.saveSettled({});
        cloudSync.recordKey('exp_settled', {});
        rawExisting.forEach(e => cloudSync.recordExpense({ ...e, deleted: true, updatedAt: now }));
      }
      stamped.forEach(e => cloudSync.recordExpense(e));
      expState.editId = null;
      expState.activeRowId = null;
      renderExp();
      showToast(`📤 已${mode === 'replace' ? '覆蓋' : '合併'}匯入 ${items.length} 筆記帳`);
    };
    reader.onerror = () => showToast('⚠️ 讀取檔案失敗');
    reader.readAsText(file, 'UTF-8');
  };

  // Manage members
  const openManageMembers = async () => {
    const nextMembers = await openMembersDialog(m);
    if (nextMembers && nextMembers.length){
      store.set('exp_members', nextMembers);
      cloudSync.recordKey('exp_members', nextMembers);
      cloudSync.recordKey('exp_adults', getExpAdults(nextMembers));
      expState.selectedSplit = null;
      renderExp();
      showToast('已更新成員名單');
    }
  };
  $('#expNames').onclick = openManageMembers;
  if ($('#expToolsQuick')) $('#expToolsQuick').onclick = async () => {
    const choices = [
      { label: '管理成員（大人／小孩）', value: 'members', primary: true, keepHistory: true },
      { label: '匯入 CSV', value: 'import' }
    ];
    if (list.length) {
      choices.push({ label: '複製結算文字', value: 'copy' });
      choices.push({ label: '匯出 CSV', value: 'export' });
      choices.push({ label: '清空所有記帳', value: 'clear', danger: true, keepHistory: true });
    }
    const picked = await openChoiceDialog({
      title: '記帳工具',
      message: '選擇要執行的管理或匯出入功能：',
      choices
    });
    if (picked === 'members') openManageMembers();
    else if (picked === 'import') $('#expCsvFile')?.click();
    else if (picked === 'copy') $('#expCopy')?.click();
    else if (picked === 'export') $('#expCsv')?.click();
    else if (picked === 'clear') $('#expClear')?.click();
  };

  // Clear all
  $('#expClear').onclick = async () => {
    if (!list.length) return showToast('目前已經是空的');
    const ok = await openConfirmDialog({
      title: '清空所有記帳',
      message: `確定要清空全部 ${list.length} 筆記帳紀錄嗎？清空後 5 秒內可按「復原」救回。`,
      confirmText: '全部清空',
      danger: true
    });
    if (ok){
      const now = Date.now();
      const rawBefore = EXP.rawList();
      const clearedIds = new Set(rawBefore.filter(e => !e.deleted).map(e => e.id));
      const prevSettled = EXP.settled();
      const nextRaw = rawBefore.map(e => e.deleted ? e : { ...e, deleted: true, updatedAt: now });
      EXP.saveRaw(nextRaw);
      EXP.saveSettled({});
      cloudSync.recordKey('exp_settled', {});
      nextRaw.forEach(e => { if (e.updatedAt === now) cloudSync.recordExpense(e); });
      expState.editId = null; expState.activeRowId = null; renderExp();
      showToast(`已清空 ${clearedIds.size} 筆記帳`, {
        duration: 5000,
        actionLabel: '復原',
        onAction: () => {
          const restoreNow = Date.now();
          const curRaw = EXP.rawList().map(e => clearedIds.has(e.id) ? { ...e, deleted: false, updatedAt: restoreNow } : e);
          EXP.saveRaw(curRaw);
          EXP.saveSettled(prevSettled);
          cloudSync.recordKey('exp_settled', prevSettled);
          curRaw.forEach(e => { if (clearedIds.has(e.id)) cloudSync.recordExpense(e); });
          renderExp();
          showToast('已復原清空前的記帳紀錄');
        }
      });
    }
  };
  requestAnimationFrame(() => syncHScrollFades($('#v-expense')));
}

$('#calcToExpBtn')?.addEventListener('click', () => {
  const jpy = Math.round(+$('#mJpyInp').value || 0);
  if (jpy > 0){ expState.prefillJpy = jpy; expState.cur = 'JPY'; }
  expState.tab = 'ledger';
  closeModal('#calcModal', { keepHistory: true });
  go('expense');
  setTimeout(() => openExpModal(null), 50);
});

[
  ['#toggleTqBtn','#tqWrap','#tq', renderTimetables],
  ['#toggleFqBtn','#fqWrap','#fq', renderFood]
].forEach(([btnSel, wrapSel, inpSel, rerender]) => {
  const btn = $(btnSel), wrap = $(wrapSel), inp = $(inpSel);
  if (!btn || !wrap || !inp) return;
  btn.onclick = () => {
    const opening = wrap.hidden;
    wrap.hidden = !opening;
    btn.setAttribute('aria-expanded', String(opening));
    if (opening){
      btn.classList.add('active');
      setTimeout(() => inp.focus(), 30);
    } else {
      const hadVal = !!inp.value;
      inp.value = '';
      btn.classList.remove('active');
      if (hadVal && typeof rerender === 'function') rerender();
    }
  };
  inp.addEventListener('input', () => {
    btn.classList.toggle('active', !wrap.hidden || !!inp.value.trim());
  });
});

$('#toggleTtCatBtn')?.addEventListener('click', () => {
  const row = $('#transitCatFilters'), btn = $('#toggleTtCatBtn');
  state.ttCatOpen = !state.ttCatOpen;
  if (row) row.hidden = !state.ttCatOpen;
  btn?.setAttribute('aria-expanded', String(state.ttCatOpen));
  btn?.classList.toggle('active', state.ttCatOpen || state.transitCat !== 'all');
  requestAnimationFrame(() => syncHScrollFades($('#v-transit')));
});

$('#toggleFdTierBtn')?.addEventListener('click', () => {
  const row = $('#foodTierFilters'), btn = $('#toggleFdTierBtn');
  state.fdTierOpen = !state.fdTierOpen;
  if (row) row.hidden = !state.fdTierOpen;
  btn?.setAttribute('aria-expanded', String(state.fdTierOpen));
  btn?.classList.toggle('active', state.fdTierOpen || state.foodTier !== 'all');
  requestAnimationFrame(() => syncHScrollFades($('#v-food')));
});

function syncSearchClearButtons(){
  document.querySelectorAll('.searchbox').forEach(box => {
    const inp = box.querySelector('input');
    const btn = box.querySelector('.search-clear-btn');
    if (inp && btn) btn.hidden = !inp.value;
  });
}

function enhanceSearchBoxes(){
  document.querySelectorAll('.searchbox').forEach(box => {
    const inp = box.querySelector('input');
    if (!inp || box.querySelector('.search-clear-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'search-clear-btn';
    btn.setAttribute('aria-label', '清除搜尋');
    btn.hidden = !inp.value;
    btn.innerHTML = uiIcon('close');
    btn.addEventListener('click', () => {
      inp.value = '';
      btn.hidden = true;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.focus();
    });
    inp.addEventListener('input', () => { btn.hidden = !inp.value; });
    box.appendChild(btn);
  });
  document.addEventListener('click', () => queueMicrotask(syncSearchClearButtons));
}

buildNav();
enhanceSearchBoxes();
updateNetUI();
const ti = todayIdx();
state.day = ti >= 0 ? ti : store.get('day', 0);
const hash = location.hash.slice(1);
const syncMatch = hash.match(/^sync=([a-zA-Z0-9_-]+)$/);
const hm = hash.match(/^day-(\d+)$/);
if (hm) state.day = Math.min(9, Math.max(0, +hm[1]-1));
state.foodDay = String(state.day);
state.transitDay = String(state.day + 1);
setRegion(state.day);
buildPicker();
renderBanner();
const initView = ALL_VIEWS.includes(hash) ? hash : (syncMatch ? 'info' : 'day');
go(initView, false);
history.replaceState({ view: getActiveView(), day: state.day }, '', '#' + getActiveView() + (getActiveView() === 'day' ? '-' + (state.day + 1) : ''));

window.addEventListener('popstate', e => {
  if (suppressNextPop > 0) {
    suppressNextPop--;
    return;
  }
  if (modalStack.length > 0) {
    closeModal(modalStack[modalStack.length - 1].el, { fromPop: true });
    return;
  }
  const st = e.state;
  const h = location.hash.slice(1);
  const hDay = h.match(/^day-(\d+)$/);
  let nextView = st?.view || (ALL_VIEWS.includes(h) ? h : (hDay ? 'day' : 'day'));
  if (typeof st?.day === 'number') state.day = Math.max(0, Math.min(DAYS.length - 1, st.day));
  else if (hDay) state.day = Math.max(0, Math.min(DAYS.length - 1, +hDay[1] - 1));
  setRegion(state.day);
  if (nextView === 'day') {
    buildPicker();
    dirtyViews.add('day');
  }
  go(nextView, false);
});

if (syncMatch) {
  cloudSync.joinRoom(decodeURIComponent(syncMatch[1]));
  markDirty('info', 'booking', 'expense');
  showToast(`☁️ 已自動加入家族同步房間「${decodeURIComponent(syncMatch[1])}」`);
  history.replaceState({ view: 'info', day: state.day }, '', '#info');
} else if (cloudSync.isReady()) {
  cloudSync.syncNow(true);
}
window.addEventListener('online', () => { if (cloudSync.isReady()) cloudSync.syncNow(true); });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && cloudSync.isReady()) cloudSync.syncNow(true);
});
setInterval(() => {
  if (document.visibilityState === 'visible' && navigator.onLine && cloudSync.isReady()) {
    const v = getActiveView();
    if (v === 'booking' || v === 'expense' || v === 'info') cloudSync.syncNow(true);
  }
}, 25000);
function centerChip(chip, smooth){
  const p = $('#daypicker');
  p.scrollTo({left: chip.offsetLeft - p.offsetLeft - (p.clientWidth - chip.offsetWidth)/2, behavior: smooth ? 'smooth' : 'auto'});
}
setTimeout(() => { const c = $('#daypicker .daychip[aria-selected="true"]'); if (c) centerChip(c, false); }, 60);
setInterval(() => { renderBanner(); if (todayIdx() === state.day) markDirty('day'); }, 60000);
