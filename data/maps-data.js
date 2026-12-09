/* 24 份 Trip Info 官方地圖／樓層／停車場／巴士時刻表統一資料檔（由 scripts/build_maps.py 轉檔產出） */
const MAP_CAT_ICONS = {
  '車站構內': '🚉',
  '景點導覽': '🗺️',
  '樓層停車': '🏢',
  '巴士時刻': '🚌'
};

const TRIP_MAPS = [
  {
    "id": "narita-keisei",
    "title": "成田 T1 京成車站構內圖",
    "subtitle": "B1F 改札購票 → B2F 橘色區 1/4/5 號月台",
    "days": [
      1,
      10
    ],
    "dayLabel": "Day 1・10",
    "cat": "車站構內",
    "tier": 1,
    "guideKey": "skyliner",
    "ttIds": [
      6,
      8
    ],
    "tips": [
      "出關後搭電梯至 B1F「入口改札」旁購票或換 Skyliner 劃位券。",
      "務必認明 B2F 橘色指標（1・4・5 號月台），勿誤入藍色區 2・3 號京成本線。"
    ],
    "keywords": "成田機場 T1 京成 Skyliner 橘色月台 構內圖 改札 電梯",
    "driveId": "1dHWC4qrgYMBZAr56sZ6MlfCzIslvB1C7",
    "driveUrl": "https://drive.google.com/file/d/1dHWC4qrgYMBZAr56sZ6MlfCzIslvB1C7/view",
    "thumb": "assets/maps/narita-keisei-thumb.webp",
    "pages": [
      {
        "label": "B1F 改札・B2F 橘色月台",
        "src": "assets/maps/narita-keisei-p1.webp",
        "w": 2200,
        "h": 1553,
        "bytes": 221344
      }
    ]
  },
  {
    "id": "keisei-ueno",
    "title": "京成上野站構內圖",
    "subtitle": "正面口步行 vs 池の端口計程車分流",
    "days": [
      1,
      10
    ],
    "dayLabel": "Day 1・10",
    "cat": "車站構內",
    "tier": 1,
    "guideKey": "skyliner",
    "ttIds": [
      6,
      8
    ],
    "tips": [
      "Day 1 推大行李首選：B2F 搭電梯上 B1F 出閘門往「池の端口」TAXI 乘車處，分搭 2 台計程車（約 5 分／約 ¥800）。",
      "Day 10 回程由 &Here 步行約 10 分鐘經「正面口」進站搭 Skyliner。"
    ],
    "keywords": "京成上野站 構內圖 正面口 池之端口 池の端口 計程車 MIMARU",
    "driveId": "16rtcsQpjVETjrvACBZVFlONWRXvM7H3S",
    "driveUrl": "https://drive.google.com/file/d/16rtcsQpjVETjrvACBZVFlONWRXvM7H3S/view",
    "thumb": "assets/maps/keisei-ueno-thumb.webp",
    "pages": [
      {
        "label": "B1F/B2F 構內與出口分流",
        "src": "assets/maps/keisei-ueno-p1.webp",
        "w": 2200,
        "h": 1553,
        "bytes": 182724
      }
    ]
  },
  {
    "id": "narita-t1",
    "title": "成田機場 T1 航廈樓層指南（繁中）",
    "subtitle": "B1F 鐵道、1F 入境大廳、4F 出發報到與安檢後免稅",
    "days": [
      1,
      10
    ],
    "dayLabel": "Day 1・10",
    "cat": "樓層停車",
    "tier": 1,
    "guideKey": "",
    "ttIds": [
      1
    ],
    "tips": [
      "Day 1 抵達 1F 南翼／北翼入境大廳後，直接搭電梯下 B1F 鐵道層轉乘京成 Skyliner。",
      "Day 10 長榮 BR197 於 4F 出發大廳報到，4F 中央大樓餐廳商店街可先吃午餐再過安檢。"
    ],
    "keywords": "成田 T1 航廈 樓層指南 入境 出境 報到 免稅店 長榮 BR198 BR197",
    "driveId": "1uS3utVZ0rqb69e8s4yVF0pzaY7B4hwXj",
    "driveUrl": "https://drive.google.com/file/d/1uS3utVZ0rqb69e8s4yVF0pzaY7B4hwXj/view",
    "thumb": "assets/maps/narita-t1-thumb.webp",
    "pages": [
      {
        "label": "B1F 鐵道・1F 國際抵達",
        "src": "assets/maps/narita-t1-p1.webp",
        "w": 2200,
        "h": 1101,
        "bytes": 212010
      },
      {
        "label": "4F 國際出發・商店街",
        "src": "assets/maps/narita-t1-p2.webp",
        "w": 2200,
        "h": 1101,
        "bytes": 230212
      },
      {
        "label": "安檢後免稅・登機口",
        "src": "assets/maps/narita-t1-p3.webp",
        "w": 2200,
        "h": 1101,
        "bytes": 281294
      }
    ]
  },
  {
    "id": "kamakura-map",
    "title": "鎌倉觀光地圖（繁中）",
    "subtitle": "鶴岡八幡宮 → 小町通 → 高德院大佛 → 鎌倉高校前（包車順遊）",
    "days": [
      2
    ],
    "dayLabel": "Day 2",
    "cat": "景點導覽",
    "tier": 1,
    "guideKey": "",
    "ttIds": [
      9,
      10,
      11
    ],
    "tips": [
      "Day 2 包車 10H 順遊：上野出發 → 鶴岡八幡宮（鳥居旁下車）→ 小町通午餐 → 高德院大佛 → 鎌倉高校前 → 過弁天橋進江之島。",
      "鐵道備案參考：若改搭電車前往，鎌倉 ↔ 長谷 ↔ 江之島 ↔ 藤澤全程刷 Suica 即可，免買一日券。"
    ],
    "keywords": "鎌倉 觀光地圖 鶴岡八幡宮 小町通 高德院大佛 長谷寺 江之電",
    "driveId": "1Zp9PEwzJG1zQUOnZ_FFI3exfPvxa6zpM",
    "driveUrl": "https://drive.google.com/file/d/1Zp9PEwzJG1zQUOnZ_FFI3exfPvxa6zpM/view",
    "thumb": "assets/maps/kamakura-map-thumb.webp",
    "pages": [
      {
        "label": "鎌倉・長谷・江之島全圖",
        "src": "assets/maps/kamakura-map-p1.webp",
        "w": 2200,
        "h": 1557,
        "bytes": 573390
      }
    ]
  },
  {
    "id": "enoshima-map",
    "title": "江之島手繪景點導覽圖",
    "subtitle": "弁天橋 → 邊津宮・中津宮 → 山頂花園 → Sea Candle",
    "days": [
      2
    ],
    "dayLabel": "Day 2",
    "cat": "景點導覽",
    "tier": 1,
    "guideKey": "",
    "ttIds": [
      11,
      12,
      13,
      35
    ],
    "tips": [
      "上山建議使用「江の島シーキャンドルセット券＋ナイト」套票搭電扶梯（Escar），省去爬階梯體力。",
      "岩屋 17:00 閉館且坡道無電扶梯，建議山頂往下走約 10 分鐘看海蝕平台即折返。"
    ],
    "keywords": "江之島 手繪地圖 弁天橋 江島神社 邊津宮 中津宮 展望燈塔 Sea Candle",
    "driveId": "1m8RmHym5BKC1_rWVqE846pfhGTawH-5F",
    "driveUrl": "https://drive.google.com/file/d/1m8RmHym5BKC1_rWVqE846pfhGTawH-5F/view",
    "thumb": "assets/maps/enoshima-map-thumb.webp",
    "pages": [
      {
        "label": "江之島手繪景點導覽圖",
        "src": "assets/maps/enoshima-map-p1.webp",
        "w": 2200,
        "h": 1557,
        "bytes": 751794
      }
    ]
  },
  {
    "id": "shonan-jewel",
    "title": "江之島「湘南の宝石」點燈手冊與地圖",
    "subtitle": "關東三大點燈園區分布、點燈時間與套票資訊",
    "days": [
      2
    ],
    "dayLabel": "Day 2",
    "cat": "景點導覽",
    "tier": 2,
    "guideKey": "",
    "ttIds": [
      35
    ],
    "tips": [
      "2 月約 17:30 點燈；16:00 先登山頂花園看湘南夕陽與富士山，天暗後接續看光之大穹頂。",
      "18:00 包車直接從江之島返回上野飯店或晚餐餐廳門口（大眾運輸備案：片瀨江之島搭小田急／江之電）。"
    ],
    "keywords": "湘南寶石 湘南の宝石 點燈 江之島 Sea Candle 套票 夜景",
    "driveId": "1HYaA-CRT37i3JK3I16WMyEKsUqPDyqDm",
    "driveUrl": "https://drive.google.com/file/d/1HYaA-CRT37i3JK3I16WMyEKsUqPDyqDm/view",
    "thumb": "assets/maps/shonan-jewel-thumb.webp",
    "pages": [
      {
        "label": "湘南寶石點燈園區地圖",
        "src": "assets/maps/shonan-jewel-p1.webp",
        "w": 2000,
        "h": 1421,
        "bytes": 336978
      },
      {
        "label": "點燈時間・套票資訊",
        "src": "assets/maps/shonan-jewel-p2.webp",
        "w": 2000,
        "h": 1421,
        "bytes": 488290
      }
    ]
  },
  {
    "id": "hoshino-map",
    "title": "輕井澤星野區域導覽地圖",
    "subtitle": "榆樹街小鎮、高原教會、石之教堂與蜻蜓之湯",
    "days": [
      3
    ],
    "dayLabel": "Day 3",
    "cat": "景點導覽",
    "tier": 1,
    "guideKey": "",
    "ttIds": [
      26,
      27,
      28
    ],
    "tips": [
      "星野榆樹街小鎮（Harunire Terrace）午餐後，步行往輕井澤高原教會與石之教堂。",
      "冬季森林坡道易結冰請慢行；行程結束由包車接續前往雲場池並直達王子大飯店西館（公車備案：西武觀光巴士）。"
    ],
    "keywords": "輕井澤 星野 榆樹街小鎮 高原教會 石之教堂 蜻蜓之湯 SAWAMURA 川上庵",
    "driveId": "10ySnrBOUvCg4hxRt08afTf3X2CEaUvyj",
    "driveUrl": "https://drive.google.com/file/d/10ySnrBOUvCg4hxRt08afTf3X2CEaUvyj/view",
    "thumb": "assets/maps/hoshino-map-thumb.webp",
    "pages": [
      {
        "label": "星野區域導覽地圖",
        "src": "assets/maps/hoshino-map-p1.webp",
        "w": 2200,
        "h": 941,
        "bytes": 299586
      },
      {
        "label": "榆樹街小鎮店家名單",
        "src": "assets/maps/hoshino-map-p2.webp",
        "w": 2200,
        "h": 941,
        "bytes": 222322
      }
    ]
  },
  {
    "id": "karuizawa-outlet",
    "title": "輕井澤王子購物廣場（Outlet）樓層圖",
    "subtitle": "東西區店鋪分布、味之街餐廳與南口動線",
    "days": [
      3,
      4
    ],
    "dayLabel": "Day 3・4",
    "cat": "樓層停車",
    "tier": 1,
    "guideKey": "",
    "ttIds": [
      24
    ],
    "tips": [
      "晚餐「味之街」冬季平日 21:00 關門（L.O. 20:30），建議 19:00 前入座。",
      "搭王子接駁車（棕線）往返西館，20:00／20:30 皆有班次，步行回西館亦僅約 10–12 分鐘。"
    ],
    "keywords": "輕井澤 王子 Outlet 購物廣場 樓層圖 味之街 南口",
    "driveId": "15YOafpOZYStFDepYvInhPXRTVWS0MMiW",
    "driveUrl": "https://drive.google.com/file/d/15YOafpOZYStFDepYvInhPXRTVWS0MMiW/view",
    "thumb": "assets/maps/karuizawa-outlet-thumb.webp",
    "pages": [
      {
        "label": "王子購物廣場全區樓層圖",
        "src": "assets/maps/karuizawa-outlet-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 481206
      }
    ]
  },
  {
    "id": "karuizawa-prince-resort",
    "title": "輕井澤王子渡假村全區地圖",
    "subtitle": "西館、Snow Park 滑雪場與接駁車站牌位置",
    "days": [
      3,
      4,
      5
    ],
    "dayLabel": "Day 3–5",
    "cat": "景點導覽",
    "tier": 1,
    "guideKey": "",
    "ttIds": [
      24
    ],
    "tips": [
      "Day 3 15:30 包車直達西館 Check-in（大行李已於 Day 2 晚由 MIMARU 寄黑貓直送河口湖）；傍晚搭棕線接駁車往返 Outlet。",
      "Day 4 09:05 搭棕線接駁車往東館／Snowman Park 玩雪；Day 5 08:20 搭綠線接駁車前往輕井澤站南口。"
    ],
    "keywords": "輕井澤 王子大飯店 西館 渡假村 滑雪場 Snow Park 接駁車",
    "driveId": "1DB3Ci5ZDTKLbmwSVi4ubSB-mZy40mtF4",
    "driveUrl": "https://drive.google.com/file/d/1DB3Ci5ZDTKLbmwSVi4ubSB-mZy40mtF4/view",
    "thumb": "assets/maps/karuizawa-prince-resort-thumb.webp",
    "pages": [
      {
        "label": "王子渡假村與滑雪場全圖",
        "src": "assets/maps/karuizawa-prince-resort-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 432298
      }
    ]
  },
  {
    "id": "karuizawa-sightseeing",
    "title": "輕井澤觀光地圖（繁中）",
    "subtitle": "舊輕井澤銀座通、雲場池、新輕井澤與中輕井澤",
    "days": [
      4
    ],
    "dayLabel": "Day 4",
    "cat": "景點導覽",
    "tier": 2,
    "guideKey": "",
    "ttIds": [],
    "tips": [
      "涵蓋舊輕井澤銀座通、聖保羅天主教堂、雲場池與輕井澤站北口一帶相對位置。",
      "若需更細部區域可點右上角開啟 Drive 原始繁中大圖。"
    ],
    "keywords": "輕井澤 觀光地圖 舊輕井澤 銀座通 雲場池 聖保羅教堂",
    "driveId": "19QD4scR_AL7_D3a9b5W2iVuflOB2ZJcX",
    "driveUrl": "https://drive.google.com/file/d/19QD4scR_AL7_D3a9b5W2iVuflOB2ZJcX/view",
    "thumb": "assets/maps/karuizawa-sightseeing-thumb.webp",
    "pages": [
      {
        "label": "舊輕井澤・中輕井澤觀光圖",
        "src": "assets/maps/karuizawa-sightseeing-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 478512
      }
    ]
  },
  {
    "id": "karuizawa-prince-shuttle",
    "title": "輕井澤王子接駁車時刻表（2026 冬季）",
    "subtitle": "輕井澤站南口（B-1）↔ 西館・東館・滑雪場免費接駁",
    "days": [
      3,
      4,
      5
    ],
    "dayLabel": "Day 3–5",
    "cat": "巴士時刻",
    "tier": 1,
    "guideKey": "",
    "ttIds": [
      24
    ],
    "tips": [
      "棕線由輕井澤站南口 B-1 站牌發車，往西館車程約 10 分鐘；每 30 分鐘一班。",
      "若遇客滿或錯過班次，輕裝步行往返輕井澤站南口與西館約 10–12 分鐘。"
    ],
    "keywords": "輕井澤 王子接駁車 棕線 綠線 時刻表 冬季 免費接駁 B-1",
    "driveId": "1VSAnzk3asfPrm-z6AZjDo1ChrAA8bcGW",
    "driveUrl": "https://drive.google.com/file/d/1VSAnzk3asfPrm-z6AZjDo1ChrAA8bcGW/view",
    "thumb": "assets/maps/karuizawa-prince-shuttle-thumb.webp",
    "pages": [
      {
        "label": "2026 冬季接駁車時刻表（棕／綠線）",
        "src": "assets/maps/karuizawa-prince-shuttle-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 335974
      }
    ]
  },
  {
    "id": "karuizawa-seibu-bus",
    "title": "西武觀光巴士冬季時刻表（輕井澤↔星野）",
    "subtitle": "2026/12/1 冬季改點｜星野溫泉線＆鹽澤湖線",
    "days": [
      3,
      4
    ],
    "dayLabel": "Day 3–4",
    "cat": "巴士時刻",
    "tier": 2,
    "guideKey": "",
    "ttIds": [
      26,
      27,
      28
    ],
    "tips": [
      "備案公車時刻表（Day 3 主力為包車）：若臨時改搭公車由「星野溫泉蜻蜓之湯」或「湯川站」往輕井澤站北口，留意冬季減班欄位。",
      "輕井澤站北口 1 號站牌發車，冬季平日與假日班次略有不同請留意欄位。"
    ],
    "keywords": "西武觀光巴士 輕井澤 星野溫泉 蜻蜓之湯 鹽澤湖 冬季 時刻表",
    "driveId": "1HKpmn5wHxALYqwZCNWXAnPsul1FWxBxQ",
    "driveUrl": "https://drive.google.com/file/d/1HKpmn5wHxALYqwZCNWXAnPsul1FWxBxQ/view",
    "thumb": "assets/maps/karuizawa-seibu-bus-thumb.webp",
    "pages": [
      {
        "label": "星野・中輕井澤線時刻表",
        "src": "assets/maps/karuizawa-seibu-bus-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 525440
      },
      {
        "label": "鹽澤湖線時刻表",
        "src": "assets/maps/karuizawa-seibu-bus-p2.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 502688
      }
    ]
  },
  {
    "id": "karuizawa-town-bus",
    "title": "輕井澤町內循環巴士時刻表",
    "subtitle": "東・南迴線／北迴線備案時刻表",
    "days": [
      3,
      4
    ],
    "dayLabel": "Day 3–4",
    "cat": "巴士時刻",
    "tier": 2,
    "guideKey": "",
    "ttIds": [],
    "tips": [
      "作為輕井澤站與中輕井澤、舊輕井澤間的備案公車班表查詢。"
    ],
    "keywords": "輕井澤 町內循環巴士 時刻表 備案",
    "driveId": "1U258o5SKHOgTHu5HtSLKiCB1AfFfI5im",
    "driveUrl": "https://drive.google.com/file/d/1U258o5SKHOgTHu5HtSLKiCB1AfFfI5im/view",
    "thumb": "assets/maps/karuizawa-town-bus-thumb.webp",
    "pages": [
      {
        "label": "町內循環巴士時刻表",
        "src": "assets/maps/karuizawa-town-bus-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 579538
      }
    ]
  },
  {
    "id": "karuizawa-kusakaru-bus",
    "title": "草輕交通巴士時刻表（舊輕井澤／白絲瀑布）",
    "subtitle": "輕井澤站北口 2 號站牌往舊輕井澤・白絲瀑布方向",
    "days": [
      4
    ],
    "dayLabel": "Day 4",
    "cat": "巴士時刻",
    "tier": 2,
    "guideKey": "",
    "ttIds": [],
    "tips": [
      "由輕井澤站北口 2 號站牌搭乘，前往舊輕井澤或白絲瀑布時可查閱完整班次。"
    ],
    "keywords": "草輕交通 輕井澤 舊輕井澤 白絲瀑布 巴士 時刻表",
    "driveId": "1jQk9qRIxvKsciNCVV1oP_7HKzGdo6y-N",
    "driveUrl": "https://drive.google.com/file/d/1jQk9qRIxvKsciNCVV1oP_7HKzGdo6y-N/view",
    "thumb": "assets/maps/karuizawa-kusakaru-bus-thumb.webp",
    "pages": [
      {
        "label": "草輕交通巴士時刻表",
        "src": "assets/maps/karuizawa-kusakaru-bus-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 425794
      }
    ]
  },
  {
    "id": "tokyo-station",
    "title": "東京站 1F 與 B1F 構內圖",
    "subtitle": "新幹線南轉乘口 → 駅弁屋 祭 セレクト買便當 → 八重洲南口",
    "days": [
      5,
      8
    ],
    "dayLabel": "Day 5・8",
    "cat": "車站構內",
    "tier": 1,
    "guideKey": "tokyoStation",
    "ttIds": [],
    "tips": [
      "Day 5 10:22 北陸新幹線抵達 20–23 月台 → 走「新幹線南のりかえ口」(1F)，於出口旁「駅弁屋 祭 セレクト」買齊便當再出八重洲南口。",
      "備案：大丸東京 B1（10:00 開）位於八重洲北口／中央口側，可分工 2 人快買後往南步行 3–4 分至八重洲南口。"
    ],
    "keywords": "東京站 構內圖 1F B1F 新幹線 南轉乘口 大丸東京 八重洲南口 東京一番街",
    "driveId": "1ZGoukXZt4Nv-Z1sj-vUm85wOTJd8OF06",
    "driveUrl": "https://drive.google.com/file/d/1ZGoukXZt4Nv-Z1sj-vUm85wOTJd8OF06/view",
    "thumb": "assets/maps/tokyo-station-thumb.webp",
    "pages": [
      {
        "label": "1F 構內圖（新幹線南口・八重洲南口）",
        "src": "assets/maps/tokyo-station-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 369094
      },
      {
        "label": "B1F 構內圖（大丸東京 B1・一番街）",
        "src": "assets/maps/tokyo-station-p2.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 317708
      }
    ]
  },
  {
    "id": "tokyo-bus-terminal",
    "title": "東京站高速巴士乘車處圖（八重洲南口）",
    "subtitle": "JR 高速巴士總站 8 番のりば（往河口湖 119 號）",
    "days": [
      5
    ],
    "dayLabel": "Day 5",
    "cat": "車站構內",
    "tier": 1,
    "guideKey": "tokyoStation",
    "ttIds": [],
    "tips": [
      "出八重洲南口直通屋外 1F 巴士總站，認明「8 番のりば」（切勿走錯至鐵鋼大樓）。",
      "9 番月台旁設有洗手間，車程 2 小時 7 分無中途休息，上車前務必先如廁。"
    ],
    "keywords": "東京站 高速巴士 八重洲南口 8番 8號站牌 河口湖 119號 乘車處",
    "driveId": "1Cz9opbwhG35xYWVb_xUg57BX96irOhxK",
    "driveUrl": "https://drive.google.com/file/d/1Cz9opbwhG35xYWVb_xUg57BX96irOhxK/view",
    "thumb": "assets/maps/tokyo-bus-terminal-thumb.webp",
    "pages": [
      {
        "label": "八重洲南口高速巴士 8 番站牌",
        "src": "assets/maps/tokyo-bus-terminal-p1.webp",
        "w": 2000,
        "h": 2829,
        "bytes": 288306
      }
    ]
  },
  {
    "id": "tokyo-station-area",
    "title": "東京站周邊案內圖",
    "subtitle": "八重洲口・丸之內口出口與周邊連通道路",
    "days": [
      5,
      8
    ],
    "dayLabel": "Day 5・8",
    "cat": "景點導覽",
    "tier": 2,
    "guideKey": "",
    "ttIds": [],
    "tips": [
      "Day 8 11:35 河口湖高速巴士抵達東京站日本橋口，可對照八重洲側出口轉乘 JR 山手線或搭計程車回 &Here。"
    ],
    "keywords": "東京站 周邊案內圖 八重洲 丸之內 日本橋口",
    "driveId": "1xEz2_q-3iKb2bN6yBBDUZH2sDD5-vehf",
    "driveUrl": "https://drive.google.com/file/d/1xEz2_q-3iKb2bN6yBBDUZH2sDD5-vehf/view",
    "thumb": "assets/maps/tokyo-station-area-thumb.webp",
    "pages": [
      {
        "label": "東京站周邊案內圖",
        "src": "assets/maps/tokyo-station-area-p1.webp",
        "w": 2001,
        "h": 1467,
        "bytes": 582638
      }
    ]
  },
  {
    "id": "fuji-five-lakes",
    "title": "河口湖・西湖・富士五湖區域全圖",
    "subtitle": "大石公園、天上山纜車、音樂盒之森、西湖根場與野鳥之森",
    "days": [
      5,
      6,
      7,
      8
    ],
    "dayLabel": "Day 5–8",
    "cat": "景點導覽",
    "tier": 2,
    "guideKey": "carNavi",
    "ttIds": [],
    "tips": [
      "涵蓋 Day 6 河口湖北岸環湖景點與 Day 7 西湖療癒之里根場、野鳥之森樹冰祭相對位置。",
      "自駕請善用上方「車機導航速查」直接輸入電話號碼導航；原檔 13.9 MB 含周遊巴士全時刻表。"
    ],
    "keywords": "河口湖 西湖 富士五湖 全圖 大石公園 天上山 音樂盒之森 根場 樹冰祭 自駕",
    "driveId": "1DVQZK-o0n5YlMTMAiDPpWoBygrz6G0XL",
    "driveUrl": "https://drive.google.com/file/d/1DVQZK-o0n5YlMTMAiDPpWoBygrz6G0XL/view",
    "thumb": "assets/maps/fuji-five-lakes-thumb.webp",
    "pages": [
      {
        "label": "河口湖・西湖區域全圖",
        "src": "assets/maps/fuji-five-lakes-p1.webp",
        "w": 2400,
        "h": 1263,
        "bytes": 485168
      }
    ]
  },
  {
    "id": "arakurayama-map",
    "title": "新倉山淺間公園（忠靈塔）地圖與停車場",
    "subtitle": "P1–P4 停車場位置、398 階咲くや姫階段與緩坡步道",
    "days": [
      7
    ],
    "dayLabel": "Day 7",
    "cat": "樓層停車",
    "tier": 1,
    "guideKey": "carNavi",
    "ttIds": [],
    "tips": [
      "車機導航電話：0555-23-2697（或 0555-21-1000）；建議 08:30 早到優先停 P1 第 1 停車場（88 席，¥1,500／6hr）。",
      "上忠靈塔可選 398 階直上（約 10 分）或右側緩坡車道（約 15 分，長輩孩童較輕鬆）。"
    ],
    "keywords": "新倉山淺間公園 忠靈塔 五重塔 富士山 停車場 398階 緩坡 河口湖",
    "driveId": "1ZUQa-I8IM9Z_xfrkpeBUKWIgZw4kGLih",
    "driveUrl": "https://drive.google.com/file/d/1ZUQa-I8IM9Z_xfrkpeBUKWIgZw4kGLih/view",
    "thumb": "assets/maps/arakurayama-map-thumb.webp",
    "pages": [
      {
        "label": "忠靈塔步道・停車場地圖",
        "src": "assets/maps/arakurayama-map-p1.webp",
        "w": 2000,
        "h": 2806,
        "bytes": 784852
      }
    ]
  },
  {
    "id": "oshino-hakkai-map",
    "title": "忍野八海周邊與停車場地圖",
    "subtitle": "大林／オサダ停車場位置與八池散步動線",
    "days": [
      7
    ],
    "dayLabel": "Day 7 (備案)",
    "cat": "樓層停車",
    "tier": 2,
    "guideKey": "carNavi",
    "ttIds": [],
    "tips": [
      "備案景點地圖（現行 Day 7 主線為新倉山→西湖根場→樹冰祭→冬花火）；若臨時改訪優先停大林停車場（0555-84-2535，100 席）。",
      "停好車後沿湧池、濁池、鏡池順遊，冬季池畔木道易濕滑請留意腳步。"
    ],
    "keywords": "忍野八海 停車場 大林 湧池 地圖 富士五湖",
    "driveId": "1bC7OhdP0ItxyyEJTK2fIJjitDnPAuA9g",
    "driveUrl": "https://drive.google.com/file/d/1bC7OhdP0ItxyyEJTK2fIJjitDnPAuA9g/view",
    "thumb": "assets/maps/oshino-hakkai-map-thumb.webp",
    "pages": [
      {
        "label": "忍野八海周邊與停車場",
        "src": "assets/maps/oshino-hakkai-map-p1.webp",
        "w": 2000,
        "h": 2829,
        "bytes": 339622
      }
    ]
  },
  {
    "id": "solamachi-floor",
    "title": "晴空塔 Tokyo Solamachi 樓層指南（繁中）",
    "subtitle": "3F 吉伊卡哇、4F 寶可夢／入口、6F 美食、30F 敘敘苑、B3F 押上站",
    "days": [
      8
    ],
    "dayLabel": "Day 8",
    "cat": "樓層停車",
    "tier": 1,
    "guideKey": "solamachi",
    "ttIds": [],
    "tips": [
      "3F #65 吉伊卡哇 Chiikawa Land、4F #48 寶可夢中心與晴空塔入口、6F 備長鰻魚／利久牛舌、30F #1 敘敘苑。",
      "點餐或購物前「先出示晴空塔門票」才享折扣；回程由 B3F 直通押上站搭都營淺草線。"
    ],
    "keywords": "晴空塔 Solamachi 樓層指南 吉伊卡哇 寶可夢 敘敘苑 備長 利久 押上站",
    "driveId": "1sichaaz2YiKlG1bPJLv3WwfbohIOCFfe",
    "driveUrl": "https://drive.google.com/file/d/1sichaaz2YiKlG1bPJLv3WwfbohIOCFfe/view",
    "thumb": "assets/maps/solamachi-floor-thumb.webp",
    "pages": [
      {
        "label": "1F–4F（吉伊卡哇・寶可夢・入口）",
        "src": "assets/maps/solamachi-floor-p1.webp",
        "w": 2400,
        "h": 1697,
        "bytes": 431712
      },
      {
        "label": "5F–7F・30F–31F・B3F（美食・敘敘苑・押上站）",
        "src": "assets/maps/solamachi-floor-p2.webp",
        "w": 2400,
        "h": 3400,
        "bytes": 424298
      }
    ]
  },
  {
    "id": "kawagoe-map",
    "title": "川越小江戶觀光地圖（繁中）",
    "subtitle": "冰川神社 → 藏造一番街・菓子屋橫丁 → 時之鐘 → 熊野神社",
    "days": [
      9
    ],
    "dayLabel": "Day 9",
    "cat": "景點導覽",
    "tier": 1,
    "guideKey": "kawagoeLoop",
    "ttIds": [],
    "tips": [
      "Day 9 計程車動線：川越站分搭 2 台計程車直赴冰川神社（或喜多院）→ 步行逛藏造一番街、菓子屋橫丁、時之鐘、大正浪漫夢通與熊野神社。",
      "16:15 分搭 2 台計程車返回川越站搭東武東上線回池袋（公車備案：W5 蓮馨寺搭東武名 03）。"
    ],
    "keywords": "川越 小江戶 觀光地圖 喜多院 冰川神社 菓子屋橫丁 藏造一番街 時之鐘 吉伊卡哇",
    "driveId": "1aT2bT-mbL9xNKYlKMOg6T9knbdecBpnl",
    "driveUrl": "https://drive.google.com/file/d/1aT2bT-mbL9xNKYlKMOg6T9knbdecBpnl/view",
    "thumb": "assets/maps/kawagoe-map-thumb.webp",
    "pages": [
      {
        "label": "川越小江戶觀光地圖",
        "src": "assets/maps/kawagoe-map-p1.webp",
        "w": 2200,
        "h": 3112,
        "bytes": 1114742
      }
    ]
  },
  {
    "id": "kawagoe-tobu-route",
    "title": "川越東武小江戶巴士路線圖",
    "subtitle": "辨識 T1 川越站東口、T2 喜多院前、T7 博物館前、W5 蓮馨寺站牌",
    "days": [
      9
    ],
    "dayLabel": "Day 9 (備案)",
    "cat": "巴士時刻",
    "tier": 2,
    "guideKey": "kawagoeLoop",
    "ttIds": [],
    "tips": [
      "公車備案路線圖（Day 9 主力為分搭 2 台計程車）：若改搭公車認明「東武バス（橙藍標誌）」，全程刷 Suica，勿搭錯橘白色 Eagle Bus。",
      "注意西武「喜多院入口」在西側，東武名03「T2 喜多院前」在東側近成田山。"
    ],
    "keywords": "川越 東武巴士 路線圖 喜多院前 博物館前 蓮馨寺 T2 T7 W5",
    "driveId": "17qbrWbUFjtkUhQL9PH5fAX6fIj_-QhQ-",
    "driveUrl": "https://drive.google.com/file/d/17qbrWbUFjtkUhQL9PH5fAX6fIj_-QhQ-/view",
    "thumb": "assets/maps/kawagoe-tobu-route-thumb.webp",
    "pages": [
      {
        "label": "東武小江戶巴士路線圖",
        "src": "assets/maps/kawagoe-tobu-route-p1.webp",
        "w": 2000,
        "h": 2829,
        "bytes": 473586
      }
    ]
  },
  {
    "id": "kawagoe-tobu-timetable",
    "title": "川越東武小江戶巴士手冊與時刻表",
    "subtitle": "小江戶名勝巡迴巴士（名 03）時刻表與景點站牌對照",
    "days": [
      9
    ],
    "dayLabel": "Day 9 (備案)",
    "cat": "巴士時刻",
    "tier": 2,
    "guideKey": "kawagoeLoop",
    "ttIds": [],
    "tips": [
      "川越站東口 3 號站牌（T1）發車；重點接駁班次：T2 喜多院前 10:08 → T7 博物館前 10:18。"
    ],
    "keywords": "川越 東武巴士 時刻表 名03 小江戶名勝巡迴巴士 手冊",
    "driveId": "1UpTNnXxQHith5fXPsnKAdrRq32Erpnjs",
    "driveUrl": "https://drive.google.com/file/d/1UpTNnXxQHith5fXPsnKAdrRq32Erpnjs/view",
    "thumb": "assets/maps/kawagoe-tobu-timetable-thumb.webp",
    "pages": [
      {
        "label": "東武名勝巡迴巴士時刻表",
        "src": "assets/maps/kawagoe-tobu-timetable-p1.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 539720
      },
      {
        "label": "停靠站與景點路線",
        "src": "assets/maps/kawagoe-tobu-timetable-p2.webp",
        "w": 2200,
        "h": 1556,
        "bytes": 578078
      }
    ]
  }
];
