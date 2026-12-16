/* 行程／訂票／時刻表／住宿／行李資料 */
/* =========================================================
   1. 每日行程總表（單一來源分工：行程只留時間、地點與現場動作）
   ========================================================= */
const DAYS = [
 {date:'2027-02-01', wd:'一', tag:'', title:'出發！抵達東京・上野', area:'東京', map:'東京', color:'#2f6f9f',
  items:[
   ['05:30-06:30','🚗 前往【桃園機場第二航廈】'],
   ['06:30','✈️ 【桃園機場第二航廈】長榮報到（BR198 08:50 起飛）'],
   ['08:50-12:55','✈️ 長榮 BR198 桃園 T2 →【成田機場第一航廈】',{tt:[1]}],
   ['12:55','🛬 抵達【成田機場第一航廈】，提領行李入境 ⚠️ 駕駛走自動化閘門務必補蓋入境章'],
   ['14:18-15:09','🚆 【京成 Skyliner 136號】成田 T1 →【京成上野站】（B1F 換票、B2F 橘色區 1/4/5 月台；備案 14:38 38號）',{tt:[6,8],bk:8}],
   ['15:30','📍 【MIMARU 東京 上野 NORTH】入住（正面口步行 15 分，或由池の端口搭 2 台計程車約 5 分）'],
   ['16:00-18:30','📍 【上野公園】（約 17:05 日落）→【Yodobashi Camera 上野店】→【阿美橫丁】'],
   ['18:30-20:00','🍽️ 【晚餐】上野周邊',{bk:6}]
  ],
  hotel:'MIMARU 東京 上野 NORTH', night:'第 1 晚',
  prep:[
   '確認每人 Suica 餘額（¥3,000–5,000）',
   '確認明日 09:00 包車司機聯絡資訊'
  ],
  meals:[
   {slot:'🌙 晚餐｜上野（MIMARU 入谷口側）', match:'晚餐', tiers:[
    {tier:'A', label:'【A 級】特色名店（可訂位）', list:[
     {name:'上野和牛焼肉 USHIHACHI 極（FUNDES 10F）', note:'步行 4 分｜一休訂 6 人座｜4.6★ 黑毛和牛'},
     {name:'燒肉 陽山道 上野駅前店', note:'步行 6 分｜官網訂位｜中英文菜單'}
    ]},
    {tier:'B', label:'【B 級】家庭／壽司連鎖', list:[
     {name:'まいか アトレ上野店', note:'上野站直結｜一休訂 6 人座｜釜飯和食'},
     {name:'しゃぶ菜 上野', note:'上野の森 2F｜HotPepper 訂位｜鍋物吃到飽'},
     {name:'壽司郎 上野店', note:'App／LINE 先抽號｜中文平板'}
    ]},
    {tier:'C', label:'【C 級】快速定食／牛丼', list:[
     {name:'やよい軒 東上野店', note:'淺草口 3 分｜有桌席、白飯續碗'},
     {name:'松屋 浅草口店／吉野家 上野駅前店', note:'吧台為主，可外帶回飯店'}
    ]}
   ]}
  ]},

 {date:'2027-02-02', wd:'二', tag:'', title:'鎌倉・江之島點燈（包車）', area:'鎌倉・江之島', map:'神奈川', color:'#2a9d8f',
  items:[
   ['08:00-08:45','🍽️ 早餐'],
   ['09:00-10:20','🚐 包車 10H（豪華 7 座）【MIMARU 東京 上野 NORTH】出發 → 鎌倉',{bk:13}],
   ['10:20-11:10','📍 【鶴岡八幡宮】（鳥居旁下車）'],
   ['11:10-12:00','📍 【小町通老街】'],
   ['11:30-13:00','🍽️ 【午餐】小町通・若宮大路（訂 11:30）',{bk:6}],
   ['13:15-14:00','📍 【高德院大佛】'],
   ['14:00-14:25','🚐 國道 134 號 →【鎌倉高校前平交道】短停拍照'],
   ['14:30-16:00','📍 過【江之島弁天橋】停島上停車場 → 搭 Escar 手扶梯參拜【江島神社邊津宮】、【中津宮】',{tt:[35],bk:4}],
   ['16:00-17:15','📍 【江之島山頂花園】賞夕陽（岩屋 17:00 關，走約 10 分拍海蝕平台即折返）'],
   ['17:15-18:00','📍 【Sea Candle 展望燈塔】「湘南の宝石」點燈（約 17:30 點燈）',{tt:[35],bk:4}],
   ['18:00-19:00','🚐 包車返回【MIMARU 東京 上野 NORTH】或上野晚餐餐廳門口',{bk:13}],
   ['19:00-20:30','🍽️ 【晚餐】上野周邊',{bk:6}]
  ],
  hotel:'MIMARU 東京 上野 NORTH', night:'第 2 晚',
  prep:[
   '於 MIMARU 櫃檯交寄黑貓宅急便大行李直送【Fuji View Hotel】（指定 2/5 送達），只留 2 晚輕裝'
  ],
  meals:[
   {slot:'🌞 午餐｜鎌倉小町通・若宮大路（週二營業）', match:'午餐', tiers:[
    {tier:'A', label:'【A 級】特色名店', list:[
     {name:'鎌倉 峰本 八幡宮前本店', note:'八幡宮正門前｜1F 120 席＋2F 個室電聯｜蕎麥麵／親子丼'},
     {name:'鎌倉釜飯 かまかま 本店', note:'小町通旁｜熱釜飯適合 6 人分食'},
     {name:'和彩 八倉 小町通店', note:'小町通 2F｜4.1★｜1–3 月無生吻仔魚，僅熟吻仔魚丼'}
    ]},
    {tier:'B', label:'【B / C 級】西式／連鎖備案', list:[
     {name:'GARDEN HOUSE Kamakura', note:'鎌倉站西口（多走 10 分）｜一休訂室內席｜4.1★'},
     {name:'薩莉亞 鎌倉駅前店', note:'東口小町通旁 B1F｜好併桌'}
    ]}
   ]},
   {slot:'🌙 晚餐｜上野周邊（19:00 返抵）', match:'晚餐', tiers:[
    {tier:'A', label:'【A / B / C 級】同 Day 1 上野清單', list:[
     {name:'USHIHACHI 極／陽山道 上野駅前店', note:'A 級燒肉（訂 19:00）'},
     {name:'まいか アトレ上野／しゃぶ菜／壽司郎', note:'B 級家庭連鎖'}
    ]}
   ]}
  ]},

 {date:'2027-02-03', wd:'三', tag:'', title:'輕井澤・白絲瀑布與教堂（包車）', area:'輕井澤', map:'輕井澤', color:'#3d7d4a',
  items:[
   ['08:30-11:00','🚐 包車 10H（舒適 10 座）【MIMARU 東京 上野 NORTH】→ 輕井澤（停橫川 SA）',{bk:13}],
   ['11:00-11:45','📍 【白絲瀑布】（步道約 5 分）'],
   ['11:40-13:15','🍽️ 【午餐】【星野榆樹街小鎮】＆星野區域（榆樹街不可訂位，11:30 前到或訂村民食堂 2F）',{bk:6}],
   ['13:15-14:15','📍 【輕井澤高原教會】、【石之教堂】（石之教堂依婚禮開放、堂內禁拍）'],
   ['14:30-15:15','📍 【雲場池】'],
   ['15:30-16:00','🚐 直達【輕井澤王子大飯店西館】Check-in',{bk:13}],
   ['16:30-18:30','📍 棕線接駁車 →【輕井澤王子購物廣場】（2 月購物區 19:00 關）',{tt:[24]}],
   ['19:00','🍽️ 【晚餐】Outlet 味之街（開至 21:00）',{bk:6}],
   ['20:00／20:30','🚗 棕線接駁車返回【輕井澤王子大飯店西館】（末班 20:30）',{tt:[24]}]
  ],
  hotel:'輕井澤王子大飯店 西館', night:'第 3 晚',
  prep:[
   '備妥明日玩雪用防水手套、乾襪與保暖衣物'
  ],
  meals:[
   {slot:'🌞 午餐｜輕井澤星野區域（榆樹街午餐不可預約）', match:'午餐', tiers:[
    {tier:'A', label:'【A 級】特色名店', list:[
     {name:'村民食堂（2F 預約席／1F 定食區）', note:'2F 完全預約免排隊；1F 開店前 30 分發券機'},
     {name:'SAWAMURA 澤村', note:'冬季 08:00–22:00｜現場候位｜歐風熱食與麵包'},
     {name:'Il Sogno イル・ソーニョ', note:'全時段不可預約｜石窯披薩義麵、有兒童椅'}
    ]},
    {tier:'B', label:'【B 級】備案名店', list:[
     {name:'せきれい橋 川上庵', note:'現場候位｜蕎麥麵（與 Day 4 本店擇一）'}
    ]},
    {tier:'C', label:'【C 級】輕食備案', list:[
     {name:'中國家庭料理 希須林', note:'榆樹街內｜擔擔麵與熱炒，6 人可能拆桌'}
    ]}
   ]},
   {slot:'🌙 晚餐｜Outlet 味之街（2 月美食街 19:00 關；以下開至 21:00）', match:'晚餐', tiers:[
    {tier:'A', label:'【A 級】味の街名店', list:[
     {name:'熟成和牛燒肉 Aging Beef', note:'HotPepper／官網訂位｜L.O. 20:00｜6 人沙發座'},
     {name:'門前洋食 藤屋', note:'L.O. 20:30｜4.2★｜蛋包飯與漢堡排'},
     {name:'ラ スタジオーネ 軽井沢', note:'L.O. 20:30｜4.2★｜窯烤披薩義麵好分食'},
     {name:'月季花／明治亭／きよやす庵', note:'L.O. 20:30｜中華合菜／醬汁豬排（候位）／和食牛排'}
    ]},
    {tier:'B', label:'【B 級】21:00 營業備案', list:[
     {name:'サクレ フルール（NE-06）', note:'L.O. 20:00｜熱石牛排｜EPARK 線上排隊'},
     {name:'佐久屋本店（Garden Mall）', note:'L.O. 20:00｜信州釜飯與茶泡飯'}
    ]},
    {tier:'C', label:'【C 級】簡餐／宵夜', list:[
     {name:'7-Eleven（至 22:00）／ピザーラ（至 21:00）', note:'超商或披薩外帶'},
     {name:'美食街「太陽と緑のキッチン」', note:'僅限 18:00 前提早吃（L.O. 18:45）'}
    ]}
   ]}
  ]},

 {date:'2027-02-04', wd:'四', tag:'', title:'輕井澤玩雪・舊輕井澤', area:'輕井澤', map:'輕井澤', color:'#3d7d4a',
  items:[
   ['07:30-08:30','🍽️ 飯店自助早餐'],
   ['09:05-09:15','🚗 棕線接駁車 →【輕井澤王子大飯店東館】',{tt:[24]}],
   ['09:30-11:15','📍 【輕井澤王子滑雪場】Snowman Park 玩雪盆與雪胎（現場購票，3 歲以上收費）'],
   ['11:15-11:40','🚕 東館／輕井澤站北口分搭 2 台計程車 →【舊輕井澤銀座通】（約 5–7 分，¥1,000–1,200／台）'],
   ['11:45-13:30','🍽️ 【午餐】＆逛【舊輕井澤銀座通】、【輕井澤聖保羅天主教堂】（至 16:00）'],
   ['13:40-13:50','🚕 分搭 2 台計程車返回【輕井澤王子購物廣場】'],
   ['14:00-16:30','📍 【輕井澤王子購物廣場】採購，或回西館泡「MOMIJI HOT-SPRING」'],
   ['17:00-19:00','📍 續逛【輕井澤王子購物廣場】'],
   ['19:00','🍽️ 【晚餐】王子西館 Primrose 或 Outlet 味之街',{bk:6}],
   ['20:00／20:30','🚗 棕線接駁車返回西館',{tt:[24]}]
  ],
  hotel:'輕井澤王子大飯店 西館', night:'第 4 晚',
  prep:[
   '打包隨身行李，確認台灣駕照正本＋日文譯本正本＋護照隨身攜帶'
  ],
  meals:[
   {slot:'🌞 午餐｜舊輕井澤銀座通（2 月週四營業）', match:'午餐', tiers:[
    {tier:'A', label:'【A 級】熱食正餐', list:[
     {name:'つるとんたん 輕井澤', note:'TableCheck 可訂 2–8 人午餐｜創作烏龍麵、親子友善'},
     {name:'レストラン酢重正之 軽井沢', note:'圓環對面｜68 席 4.4★｜信州味噌定食與銅釜飯'},
     {name:'輕井澤 川上庵 本店', note:'圓環旁大空間｜現場候位｜天婦羅蕎麥麵'}
    ]},
    {tier:'B', label:'【B 級】西式正餐', list:[
     {name:'SAWAMURA 舊輕井澤', note:'圓環旁 2 層樓大空間｜漢堡排、濃湯、義麵'}
    ]},
    {tier:'C', label:'【C 級】散步外帶點心', list:[
     {name:'淺野屋／ミカド珈琲／腸詰屋', note:'麵包外帶（冬季平日無熱食）／摩卡霜淇淋／香腸'}
    ]}
   ]},
   {slot:'🌙 晚餐｜王子西館 ／ Outlet 味之街', match:'味之街', tiers:[
    {tier:'A', label:'【A 級】特色名店', list:[
     {name:'王子西館 Primrose 自助百匯', note:'飯店 2F 零移動｜2027/2 福井美食＋草莓季｜官網／一休訂位（大人 ¥10,000+13%）'},
     {name:'味の街：藤屋／Aging Beef／ラ スタジオーネ／明治亭', note:'開至 21:00（Aging Beef L.O. 20:00）'}
    ]},
    {tier:'B', label:'【B / C 級】21:00 營業備案', list:[
     {name:'サクレ フルール／佐久屋本店／7-Eleven（至 22:00）', note:'同 Day 3'}
    ]}
   ]}
  ]},

 {date:'2027-02-05', wd:'五', tag:'除夕', title:'轉往河口湖・自駕開始', area:'河口湖', map:'河口湖', color:'#c8553d',
  items:[
   ['07:30-08:15','🍽️ 飯店自助早餐'],
   ['08:20-08:25','🚗 西館 08:20 綠線接駁車 →【輕井澤站】南口（備案 08:05 棕線）',{tt:[24]}],
   ['09:19-10:22','🚆 北陸新幹線【はくたか 554號】輕井澤 →【東京站】',{tt:[3,4,5],bk:7}],
   ['11:10-13:17','🚌 【東京站】八重洲南口 8 號乘車處搭富士急巴士 119號 →【河口湖站】 ⚠️ 走「新幹線南のりかえ口」於出口旁「駅弁屋 祭 セレクト」買便當再出八重洲南口；行動電源一律隨身；若晚於 14:00 取車電洽 Toyota 0555-72-1100',{tt:[25],bk:9}],
   ['14:00','🚗 步行 7 分至【Toyota 富士河口湖店】取車（備駕照正本、譯本、護照）',{tt:[33],bk:1}],
   ['14:30-15:00','🚗 自駕至【Fuji View Hotel】（約 15 分）辦理入住'],
   ['15:00','📍 飯店庭園與湖畔散步、泡溫泉'],
   ['17:45','🍽️ 【除夕晚宴】Fuji View Hotel 館內餐廳（17:45 場次）',{bk:2}]
  ],
  hotel:'Fuji View Hotel', night:'第 5 晚',
  prep:[
   '確認除夕晚餐 17:45 座位；詢問櫃檯冬花火有無接駁車',
   '備妥明早日出防寒裝備與車用除霜'
  ],
  meals:[
   {slot:'🌞 午餐｜東京站外帶便當（轉乘 48 分）', match:'八重洲南口', tiers:[
    {tier:'A', label:'【A 級】零繞路首選', list:[
     {name:'駅弁屋 祭 セレクト 新幹線南乗換口', note:'06:00–21:00｜南轉乘口旁即達，10 分買齊再刷八重洲南口出站'}
    ]},
    {tier:'B', label:'【B 級】分工快閃備案', list:[
     {name:'大丸東京店 B1 ほっぺタウン', note:'10:00 開｜4 人留守 8 號站牌、派 2 人輕裝快買'}
    ]}
   ]},
   {slot:'🌙 除夕晚餐｜Fuji View Hotel 館內（須 3 天前預約）', match:'除夕晚宴', tiers:[
    {tier:'A', label:'【A 級】飯店餐廳（17:45／19:45 兩部制）', list:[
     {name:'法式餐廳 Bellevue', note:'套餐 ¥11,400 起｜可單點＋4 款兒童餐（¥1,300–6,400）'},
     {name:'日本料理 敷島', note:'會席 ¥11,400 起｜4.44★｜無單點，訂位時確認孩童餐'}
    ]},
    {tier:'B', label:'【B / C 級】周邊外食（車程 3–5 分、免費停車）', list:[
     {name:'BELL 壽司郎／バーミヤン／ガスト／すき家', note:'壽司郎 App 預約｜中文平板'},
     {name:'丸亀製麺 Forest Mall 店', note:'免費 850 台停車，距飯店 5 分'}
    ]}
   ]}
  ]},

 {date:'2027-02-06', wd:'六', tag:'初一', title:'逆富士・天上山・音樂盒之森', area:'河口湖', map:'河口湖', color:'#c8553d',
  items:[
   ['06:15-07:15','🚗 （自願制）自駕【大石公園】（15 分）賞日出（06:40）與逆富士 ⚠️ 清晨約 -8°C 防黑冰，提早 10 分暖車除霜'],
   ['07:30-08:30','🍽️ 飯店自助早餐'],
   ['08:50-09:00','🚗 自駕【富士山景觀纜車】（10 分，停縣營免費停車場）',{tt:[34],bk:12}],
   ['09:30-11:30','📍 搭【富士山景觀纜車】登天上山（合計 176 階無電梯；週六建議預購時間指定券）',{tt:[34],bk:12}],
   ['11:30-13:10','🍽️ 自駕【旅の駅 kawaguchiko base】（10 分）逛市集＆【午餐】'],
   ['13:10-15:30','📍 自駕【河口湖音樂盒之森美術館】（10 分）'],
   ['15:30-15:45','🚗 返回【Fuji View Hotel】休息泡湯'],
   ['17:00-18:30','🍽️ 【晚餐】河口湖自駕外食或飯店晚餐',{bk:6}],
   ['18:30-21:00','♨️ 飯店休息 ⚠️ 若預報明晚強風大雪停辦冬花火，改今晚 18:30 赴平濱／船津濱觀看']
  ],
  hotel:'Fuji View Hotel', night:'第 6 晚',
  prep:[
   '備妥明日新倉山用防滑雪靴與簡易冰爪'
  ],
  meals:[
   {slot:'🌞 午餐｜旅の駅 ＆ 河口湖北岸（2/6 週六營業、免費停車）', match:'午餐', tiers:[
    {tier:'A', label:'【A 級】北岸順路名店', list:[
     {name:'もみじ亭 紅葉亭', note:'距音樂盒之森 3 分｜44 席含座敷｜4.3★ 味噌餺飥／蕎麥｜停車 15 台'},
     {name:'海鮮ほうとう ほうとう研究所', note:'距旅之站 3–5 分｜4.1★ 海鮮餺飥｜停車 30 台'}
    ]},
    {tier:'B', label:'【B 級】旅の駅內', list:[
     {name:'Terrace Kitchen', note:'冬季 09:30–16:30（L.O. 14:00）｜停車 181 台｜可帶市場熟食，11:30 先搶位'}
    ]},
    {tier:'C', label:'【C 級】湖畔定食', list:[
     {name:'食事処 湖波', note:'11:00–15:00｜4.2★ 三語菜單｜公魚天婦羅'}
    ]}
   ]},
   {slot:'🌙 初一晚餐｜河口湖自駕（免費停車）', match:'晚餐', tiers:[
    {tier:'A', label:'【A 級】特色名店', list:[
     {name:'焼肉 ひまわり亭 向日葵亭', note:'17:00 開｜Toreta 訂 6 人座敷｜4.6★ 和牛｜停車 20 台'},
     {name:'網焼 HANA', note:'17:00 開｜甲州牛｜假日須電聯 0555-73-4129'},
     {name:'ほうとう蔵 步成 河口湖店', note:'不接受預約｜僅建議 16:45 提早抽現場 QR 號'}
    ]},
    {tier:'B', label:'【B / C 級】平價連鎖', list:[
     {name:'BELL 周邊（壽司郎／Gusto／Bamiyan／Sukiya）／Forest Mall 丸亀', note:'免費大停車'}
    ]}
   ]}
  ]},

 {date:'2027-02-07', wd:'日', tag:'初二', title:'新倉山・西湖樹冰祭・冬花火', area:'富士五湖', map:'山梨', color:'#c8553d',
  items:[
   ['07:30-08:30','🍽️ 飯店自助早餐 🧳 早餐前後於櫃檯黑貓寄大行李至【&Here TOKYO UENO】（指定 2/8 送達）'],
   ['08:30-08:50','🚗 自駕【新倉山淺間公園】（20 分）'],
   ['08:50-10:30','📍 登【新倉山淺間公園】拍忠靈塔（走右側無階梯緩坡車道，穿防滑鞋／冰爪）'],
   ['10:45-11:30','🚗 河口湖周邊漫遊'],
   ['11:30-13:00','🍽️ 【午餐】河口湖沿線餐廳'],
   ['13:00-13:30','🚗 自駕【西湖療癒之里根場】（20–25 分）'],
   ['13:45-15:00','📍 【西湖療癒之里根場】（冬季 16:00 最後入場）'],
   ['15:05-16:00','📍 【西湖野鳥之森公園】樹冰祭（距根場 5 分，2/6–2/14 限定）'],
   ['16:30-17:00','🚗 返回【Fuji View Hotel】'],
   ['17:00-18:20','🍽️ 【晚餐】冬花火日 17:00 開吃，18:20 結帳離場',{bk:6}],
   ['18:30-18:45','🚗 自駕【平濱】或【船津濱停車場】（12 分，19:00 前停妥）'],
   ['19:00-19:50','🚗 車內吹暖氣等開演（19:30 施放確認舉辦信號煙火）'],
   ['20:00-20:20','✨ 【河口湖冬花火】'],
   ['20:40-20:55','🚗 車內等 15–20 分避散場車潮後返回飯店']
  ],
  hotel:'Fuji View Hotel', night:'第 7 晚',
  prep:[
   '打包隨身行李，確認明日晴空塔門票 QR Code'
  ],
  meals:[
   {slot:'🌞 午餐｜新倉山 → 西湖沿線（免費停車）', match:'午餐', tiers:[
    {tier:'A', label:'【A 級】特色名店', list:[
     {name:'冨士天ぷら いだ天 河口湖本店', note:'TableCheck 訂 6 人位｜4.2★ 天婦羅定食｜停車 25 台'},
     {name:'甲州ほうとう小作 河口湖店', note:'可刷卡、10+ 種餺飥｜限 10:55–11:00 到（禁路邊排車）'},
     {name:'ろばた料理 山麓園', note:'古民家炭火燒＋餺飥｜4.3★｜留 90 分、留意炭火'}
    ]},
    {tier:'B', label:'【B 級】備案餐廳', list:[
     {name:'旅の駅 Terrace Kitchen／ほうとう不動 東戀路店', note:'不動僅收現金、主餐僅 1 種無肉餺飥（3.6★）'}
    ]},
    {tier:'C', label:'【C 級】極速備案', list:[
     {name:'たけ川うどん（吉田烏龍麵）', note:'停車 45 台｜40 分完食直衝西湖'}
    ]}
   ]},
   {slot:'🌙 初二晚餐｜冬花火日 17:00 開吃（18:20 結帳）', match:'晚餐', tiers:[
    {tier:'A', label:'【A 級】17:00 線上訂位', list:[
     {name:'冨士天ぷら いだ天 河口湖本店', note:'距船津濱 3–4 分｜TableCheck 訂 17:00'},
     {name:'焼肉 ひまわり亭 向日葵亭', note:'距船津濱 8–10 分｜Toreta 訂 17:00 首輪'}
    ]},
    {tier:'B', label:'【B / C 級】快食避塞備案', list:[
     {name:'BELL 壽司郎（App 訂 17:00）／かっぱ寿司（HotPepper）', note:'距船津濱 5–7 分'},
     {name:'丸亀製麺 Forest Mall 店', note:'距飯店 5 分｜18:30 可先回飯店停車，改赴八木崎／大池公園看花火'}
    ]}
   ]}
  ]},

 {date:'2027-02-08', wd:'一', tag:'初三', title:'返東京・淺草寺與晴空塔', area:'東京', map:'東京', color:'#2f6f9f',
  items:[
   ['07:30-08:15','🍽️ 飯店自助早餐'],
   ['08:15-08:30','🚗 先送家人至【河口湖站】，駕駛至 ENEOS 加滿油'],
   ['08:45','🚗 【Toyota 富士河口湖店】還車，步行 7 分回車站會合',{tt:[33],bk:1}],
   ['09:30-11:35','🚌 河口湖站 2 號站牌搭富士急巴士 8 號 →【東京站日本橋口】',{tt:[25],bk:10}],
   ['11:50-12:10','🚃 【東京站】山手線 →【御徒町站】（若有大行李改於日本橋口搭 2 台計程車至 &Here，約 15 分）',{tt:[15]}],
   ['12:05-12:15','🧳 步行 10 分至【&Here TOKYO UENO】寄放行李'],
   ['12:45-14:00','🍽️ 【午餐】上野廣小路・不忍池旁（75 分硬時限）',{bk:6}],
   ['14:07-14:14','🚃 【上野廣小路站】銀座線 →【淺草站】',{tt:[16]}],
   ['14:16-15:30','📍 【淺草寺】＆【淺草文化觀光中心】8F 免費展望台'],
   ['15:45-16:00','🚃 東武淺草站搭東武晴空塔線 1 站 →【東京晴空塔站】'],
   ['16:30-17:45','📍 登【東京晴空塔】（16:30 場次，約 17:10 日落）＆「三麗鷗×北齋浮世繪特展」💡 出示預購 QR Code',{tt:[36],bk:3}],
   ['17:45-19:00','📍 逛【東京晴空街道商場】'],
   ['19:00-20:30','🍽️ 【晚餐】晴空塔 Solamachi ＆ 押上',{bk:6}],
   ['20:34-20:55','🚃 【押上站】淺草線 →【淺草站】地下轉銀座線 →【上野廣小路站】',{tt:[17,18]}]
  ],
  hotel:'&Here TOKYO UENO', night:'第 8 晚',
  prep:[
   '整理明日川越隨身包，確認 Suica 餘額'
  ],
  meals:[
   {slot:'🌞 午餐｜上野廣小路・不忍池旁（75 分硬時限）', match:'午餐', tiers:[
    {tier:'A', label:'【A 級】步行 0–4 分、出餐快', list:[
     {name:'鰻割烹 伊豆榮 不忍亭／本店', note:'不忍亭在 &Here 正隔壁 0 分；本店步行 1 分有 8 人個室'},
     {name:'梅の花 上野広小路店', note:'步行 3 分｜一休訂全個室｜4.1★ 豆腐懷石'},
     {name:'敘敘苑 上野廣小路店', note:'步行 3–4 分｜商午 ¥3,700 起｜建議 12:30 入座'}
    ]},
    {tier:'B', label:'【B / C 級】快速備案', list:[
     {name:'Gusto／壽司郎／松屋・吉野家', note:'步行 3–5 分'}
    ]}
   ]},
   {slot:'🌙 晚餐｜晴空塔 Solamachi ＆ 押上', match:'晚餐', tiers:[
    {tier:'A', label:'【A 級】可線上預約', list:[
     {name:'牛たん炭焼 利久（6F）', note:'PayPayグルメ／HotPepper 訂位｜4.3★ 牛舌定食出餐快'},
     {name:'Brasserie Aux Amis（30F）', note:'PayPayグルメ／一休訂位｜4.2★ 夜景餐酒館、親子友善可單點'},
     {name:'備長（6F）／敘敘苑（30F）', note:'備長 HotPepper 訂位；敘敘苑 30F 晚餐人均 ¥12,000+ 另收 5%'}
    ]},
    {tier:'B', label:'【B 級】家庭／壽司連鎖', list:[
     {name:'くら寿司 押上駅前 1F／2F 店', note:'押上站旁步行 2 分｜EPARK 預約'},
     {name:'勝博殿 とんかつ新宿さぼてん（6F）', note:'Solamachi 6F 炸豬排'}
    ]},
    {tier:'C', label:'【C 級】美食街／快餐', list:[
     {name:'3F 美食街（一風堂／宮武烏龍麵，L.O. 20:45）／押上牛丼', note:'快速餐飲'}
    ]}
   ]}
  ]},

 {date:'2027-02-09', wd:'二', tag:'初四', title:'小江戶川越一日遊', area:'川越', map:'川越', color:'#8a5a44',
  items:[
   ['08:30','🚶 步行 3–5 分至【御徒町站】'],
   ['08:40-09:45','🚆 【御徒町站】山手線 →【池袋站】轉東武東上線急行 →【川越站】（全程刷 Suica）',{tt:[19,20,21]}],
   ['09:50-10:50','🚕 【川越站】分搭 2 台計程車 →【川越冰川神社】（或【喜多院】）'],
   ['10:50-11:45','📍 參拜【川越冰川神社】→ 前往【藏造一番街】'],
   ['11:45-13:00','🍽️ 【午餐】藏造一番街核心',{bk:6}],
   ['13:00-14:30','📍 【菓子屋橫丁】→【藏造一番街】北段'],
   ['14:30-16:00','📍 【藏造一番街】南段（【時之鐘】、【星巴克】、【大正浪漫夢通】、【川越熊野神社】）'],
   ['16:15-17:40','🚕 分搭 2 台計程車回【川越站】→ 東武東上線返【池袋站】轉山手線 →【御徒町站】',{tt:[22,21,23]}],
   ['18:30-20:15','🍽️ 【晚餐】御徒町／上野廣小路慶功宴',{bk:5}]
  ],
  hotel:'&Here TOKYO UENO', night:'第 9 晚',
  prep:[
   '打包行李，確認液體未超標、行動電源全數隨身'
  ],
  meals:[
   {slot:'🌞 午餐｜川越藏造一番街（週二營業）', match:'午餐', tiers:[
    {tier:'A', label:'【A 級】特色名店', list:[
     {name:'うなぎ傳米（DENBE）川越店', note:'一番街核心接菓子屋橫丁｜4.4★｜HotPepper 訂 6 人位'},
     {name:'うなぎ 林屋／陶路子 とろっこ', note:'林屋 4.4★（傳米備案）；陶路子地瓜懷石 HotPepper 可訂'},
     {name:'川越 いちのや 本店', note:'300 席有個室、HotPepper 可訂｜位在偏南建議搭計程車'}
    ]},
    {tier:'B', label:'【B 級】一番街家庭店', list:[
     {name:'茶そば 寿庵 蔵のまち店', note:'一番街核心｜4.2★ 抹茶蕎麥麵與天婦羅、座位寬敞'}
    ]},
    {tier:'C', label:'【C 級】老街小吃／車站備案', list:[
     {name:'中市本店烤飯糰／右門いも恋／林屋鰻魚串', note:'邊走邊吃（或回川越站前再吃大戶屋／ぎょうざの満洲）'}
    ]}
   ]},
   {slot:'🌙 晚餐｜御徒町／上野廣小路（步行 3–4 分）', match:'晚餐', tiers:[
    {tier:'A', label:'【A 級】慶功名店（可訂位）', list:[
     {name:'人形町今半 上野廣小路店', note:'TableCheck 訂位｜4.5★ 女將代煮壽喜燒｜加 12% 服務費＋個室費，留 90–105 分'},
     {name:'かに道樂 上野店', note:'HotPepper 訂和式個室｜4.2★ 冬季松葉蟹＋兒童餐，約今半半價'}
    ]},
    {tier:'B', label:'【B / C 級】平價連鎖', list:[
     {name:'しゃぶ菜／壽司郎／藏壽司／Gusto', note:'步行 3–6 分'}
    ]}
   ]}
  ]},

 {date:'2027-02-10', wd:'三', tag:'初五', title:'返台', area:'東京→台灣', map:'成田機場', color:'#6b4fbb',
  items:[
   ['09:30','🚶 退房步行 10 分至【京成上野站】'],
   ['10:00-10:57','🚆 【京成 Skyliner 129號】→【成田機場第一航廈】 ⚠️ 10:53 停 T2 勿下車（備案 10:20 31號直達車，11:03 抵 T1）',{tt:[6,8],bk:11}],
   ['10:57-12:00','📍 【成田機場第一航廈】長榮櫃檯報到託運'],
   ['11:30-12:25','🍽️ 【午餐】成田 T1 🚨 14:00 起飛：4F 出境前吃須 12:25 進安檢；或先過安檢，12:00–13:00 吃 3F 出境後餐廳'],
   ['14:00-17:05','✈️ 長榮 BR197 成田 T1 →【桃園機場第二航廈】',{tt:[1]}],
   ['17:05','🛬 抵達【桃園機場第二航廈】']
  ],
  hotel:'', night:'',
  prep:[],
  meals:[
   {slot:'🌞 午餐｜成田機場 T1（14:00 起飛）', match:'午餐', tiers:[
    {tier:'A', label:'【A 級】出境後首推（T1 3F 保安檢查後）', list:[
     {name:'一風堂 IPPUDO（T1 中央 3F）', note:'07:30–20:30｜4.3★｜已過安檢零趕機壓力'},
     {name:'Sushi Kyotatsu 壽司京辰（第 3 衛星樓）', note:'09:00–19:30｜4.3★｜江戶前壽司'}
    ]},
    {tier:'A', label:'【A 級】出境前名店（T1 4F，限 11:30 入座）', list:[
     {name:'成田山 川豐／築地 壽司岩', note:'4F｜現烤鰻魚 4.3★／壽司（有兒童餐）'}
    ]},
    {tier:'B', label:'【B 級】出境前家庭餐廳（T1 4F／5F）', list:[
     {name:'勝博殿（4F）／京成友膳（4F）／杵屋麦丸（5F）', note:'豬排／和食定食／5F 烏龍麵看飛機'}
    ]},
    {tier:'C', label:'【C 級】極速簡餐（T1 4F）', list:[
     {name:'だし茶漬け えん／麥當勞', note:'4F｜茶泡飯 4.3★ 極速出餐／麥當勞'}
    ]}
   ]}
  ]}
];

/* =========================================================
   2. 訂票與預訂清單（訂單號、電話、預約規則與行前待辦唯一來源）
   ========================================================= */
const BOOKINGS = [
  {id:1, chkKey:'b0', openDate:'2026-08-05',
   defaultDone:true, confSummary:'#99955308100 · W3 八人座含雪胎（已付 ¥83,770）',
   openJst:'已預訂', openTwt:'已預訂',
   dayLabel:'Day 5–8 (2/5–2/8)', days:[5,6,7,8],
   cat:'交通／租車',
   title:'Toyota 租車（富士河口湖店）',
   shortTitle:'Toyota 河口湖租車',
   url:'https://rent.toyota.co.jp/',
   note:'✅ 已訂妥 #99955308100（W3 八人座、雪胎、Full PKG、0 安全座椅、已付 ¥83,770）。⚠️ 駕駛入境走自動化閘門未補蓋「登陸許可印章」將拒租；取車備台灣駕照正本＋日文譯本正本＋護照。',
   ttIds:[33],
   cal:[]},

  {id:2, chkKey:'b1', openDate:'2026-08-05', bookBy:'2027-02-02',
   openJst:'訂房後即可預約', openTwt:'現在即可訂',
   dayLabel:'Day 5 (2/5 晚) ※ 含 2/6–2/7', days:[5,6,7],
   cat:'餐飲預約',
   title:'Fuji View Hotel 除夕晚餐（敷島／Bellevue）',
   shortTitle:'Fuji View 除夕晚餐',
   url:'https://www.fujiview.jp/',
   tel:'+81-555-83-2211',
   telLabel:'訂位專線 +81-555-83-2211 (10:00–18:00 JST)',
   note:'2/5 除夕兩廳皆營業，兩部制 17:45／19:45（L.O. 20:00），最晚 3 天前預約。Bellevue 可單點＋4 款兒童餐（¥1,300–6,400）；敷島無單點，訂位時確認孩童餐。',
   ttIds:[],
   cal:[]},

  {id:3, chkKey:'b2', openDate:'2026-12-01',
   openJst:'2026/12/01（週二）※ 2 個月前 1 號開賣',
   openTwt:'2026/12/01（週二）',
   dayLabel:'Day 8 (2/8 16:30 場次)', days:[8],
   cat:'景點門票',
   title:'東京晴空塔觀景台門票（350m＋450m）',
   shortTitle:'東京晴空塔門票',
   url:'https://www.tokyo-skytree.jp/ticket/',
   note:'浮動票價成人 ¥3,000 起（現場買加收 ¥500／張）。退票：31 天前免費、30 天內扣 20%、過時 100%、不可改期。',
   ttIds:[36],
   cal:[{label:'12/1 搶票提醒', title:'【搶票提醒】東京晴空塔觀景台門票（2/8 16:30 場次）開賣', start:'20261201T090000', end:'20261201T100000'}]},

  {id:4, chkKey:'b3', openDate:'2026-12-01',
   openJst:'2026/12/01（週二）起',
   openTwt:'2026/12/01（週二）起',
   dayLabel:'Day 2 (2/2 15:00–18:00)', days:[2],
   cat:'景點門票',
   title:'江之島 Sea Candle 套票「＋ナイト」',
   shortTitle:'江之島 Sea Candle 套票',
   url:'https://enoshima-seacandle.com/tickets/',
   note:'17:00 後離苑須持夜間套票「セット券 ＋ナイト」（大人 ¥1,550／小人 ¥750），可線上（Asoview／EMot）或 Escar 1 區現場買。',
   ttIds:[35],
   cal:[{label:'12/1 購票提醒', title:'【購票提醒】江之島 Sea Candle 套票「＋ナイト」開賣', start:'20261201T090000', end:'20261201T100000'}]},

  {id:5, chkKey:'b4', openDate:'2026-12-09',
   openJst:'2026/12/09（週三）※ 2 個月前開放',
   openTwt:'2026/12/09（週三）',
   dayLabel:'Day 9 (2/9 晚餐)', days:[9],
   cat:'餐飲預約',
   title:'人形町今半 上野廣小路店',
   shortTitle:'人形町今半 晚餐',
   url:'https://www.tablecheck.com/ja/shops/imahanueno/reserve',
   note:'TableCheck 開放 2 個月前（最多 8 人含兒童）。全天加收 12% 服務費、個室費 ¥2,200–11,000、6 人約 ¥8–10 萬且綁卡有高額取消費；控預算可改訂「かに道樂 上野店」。',
   ttIds:[],
   cal:[{label:'12/9 訂位提醒', title:'【訂位提醒】人形町今半 上野廣小路店（2/9 晚餐）開放線上預約', start:'20261209T090000', end:'20261209T100000'}]},

  {id:6, chkKey:'b5', openDate:'2026-12-05',
   openJst:'2026/12 月上旬 – 2027/1 月上旬',
   openTwt:'2026/12 月上旬 – 2027/1 月上旬',
   dayLabel:'Day 1–9 各日午／晚餐', days:[1,2,3,4,6,7,8,9],
   cat:'餐飲預約',
   title:'A 級特色餐廳訂位（Day 1–9）',
   shortTitle:'各日 A 級餐廳訂位',
   subItems:[
     'D1–2 USHIHACHI 極／陽山道 上野駅前店',
     'D2 鎌倉峰本（個室電聯）／かまかま',
     'D3 村民食堂 2F（星野唯一午餐預約）',
     'D3–4 王子西館 Primrose／Aging Beef',
     'D4 つるとんたん 輕井澤（TableCheck）',
     'D6–7 ひまわり亭（17:00）／冨士天ぷら いだ天',
     'D8 伊豆榮／利久／Brasserie Aux Amis 30F',
     'D9 うなぎ傳米（川越）／かに道樂'
   ],
   url:'https://www.tablecheck.com/',
   note:'管道：TableCheck（今半、つるとんたん、いだ天）、Toreta（ひまわり亭）、一休（USHIHACHI 極、まいか、梅の花、Primrose）、HotPepper／PayPayグルメ（Aging Beef、利久、Aux Amis 30F、傳米、かに道樂）。⚠️ 2026/12 須覆核星野檢修日；網燒 HANA 假日僅電聯。',
   ttIds:[],
   cal:[{label:'12月初 餐廳預約提醒', title:'【訂位提醒】關東家族旅行 A 級餐廳開放預約檢查', start:'20261205T100000', end:'20261205T110000'}]},

  {id:7, chkKey:'b6', openDate:'2026-12-29',
   openJst:'2026/12/29（二）14:00 事前受付／2027/1/5 10:00 正式開賣',
   openTwt:'2026/12/29（二）13:00 事前受付／2027/1/5 09:00 正式開賣',
   dayLabel:'Day 5 (2/5 09:19 はくたか 554號)', days:[5],
   cat:'鐵道車票',
   title:'北陸新幹線指定席（輕井澤→東京）',
   shortTitle:'北陸新幹線回程',
   url:'https://www.eki-net.com/',
   note:'僅訂 Day 5 回程。「はくたか」號不適用 3 個月前早鳥，於 1 個月＋7 天前事前受付或 2027/1/5 搶票。',
   ttIds:[3,4,5],
   cal:[{label:'12/29 回程事前受付', title:'【搶票提醒】北陸新幹線回程 (2/5 はくたか554號) 事前受付開放', start:'20261229T130000', end:'20261229T140000'}]},

  {id:8, chkKey:'b7', openDate:'2027-01-01',
   openJst:'2027/01/01（五）09:00',
   openTwt:'2027/01/01（五）08:00',
   dayLabel:'Day 1 (2/1 14:18 發)', days:[1],
   cat:'鐵道車票',
   title:'京成 Skyliner 136號（成田 T1→京成上野）',
   shortTitle:'Skyliner 去程 136號',
   url:'https://www.keisei.co.jp/keisei/tetudou/skyliner/e-ticket/zht/',
   note:'建議預買不限班次兌換券，出關後現場換位（備案 14:38 38號）。',
   ttIds:[6,8],
   cal:[{label:'1/1 開放預訂提醒', title:'【訂票提醒】京成 Skyliner 去程 (2/1 136號) 買兌換券', start:'20270101T080000', end:'20270101T090000'}]},

  {id:9, chkKey:'b8', openDate:'2027-01-05',
   openJst:'2027/01/05（二）電話 09:00／網路 10:00',
   openTwt:'2027/01/05（二）電話 08:00／網路 09:00',
   dayLabel:'Day 5 (2/5 11:10 發)', days:[5],
   cat:'高速巴士',
   title:'富士急高速巴士 119號（東京站→河口湖）',
   shortTitle:'富士急巴士去程 119號',
   url:'https://secure.j-bus.co.jp/hon',
   note:'全車指定席，乘車日 1 個月前開賣。選「東京駅（八重洲南口）」8 號乘車處；除夕準時搶票。行動電源嚴禁託運。',
   ttIds:[25],
   cal:[{label:'1/5 09:00 搶票提醒', title:'【搶票提醒】富士急高速巴士 119號（2/5 東京→河口湖）開賣', start:'20270105T090000', end:'20270105T100000'}]},

  {id:10, chkKey:'b9', openDate:'2027-01-08',
   openJst:'2027/01/08（五）電話 09:00／網路 10:00',
   openTwt:'2027/01/08（五）電話 08:00／網路 09:00',
   dayLabel:'Day 8 (2/8 09:30 發)', days:[8],
   cat:'高速巴士',
   title:'富士急高速巴士 8號（河口湖→東京站日本橋口）',
   shortTitle:'富士急巴士回程 8號',
   url:'https://secure.j-bus.co.jp/hon',
   note:'乘車日 1 個月前開賣，選「河口湖駅」上車、「東京駅（日本橋口）」下車；行動電源嚴禁託運。',
   ttIds:[25],
   cal:[{label:'1/8 09:00 搶票提醒', title:'【搶票提醒】富士急高速巴士 8號（2/8 河口湖→東京）開賣', start:'20270108T090000', end:'20270108T100000'}]},

  {id:11, chkKey:'b10', openDate:'2027-01-10',
   openJst:'2027/01/10（日）09:00',
   openTwt:'2027/01/10（日）08:00',
   dayLabel:'Day 10 (2/10 10:00 發)', days:[10],
   cat:'鐵道車票',
   title:'京成 Skyliner 129號（京成上野→成田 T1）',
   shortTitle:'Skyliner 回程 129號',
   url:'https://www.keisei.co.jp/keisei/tetudou/skyliner/e-ticket/zht/',
   note:'回程時間固定建議提前劃位；終點站「成田空港（第 1 航廈）」下車（備案 10:20 31號直達車）。',
   ttIds:[6,8],
   cal:[{label:'1/10 08:00 搶票提醒', title:'【搶票提醒】京成 Skyliner 回程 (2/10 129號) 開賣', start:'20270110T080000', end:'20270110T090000'}]},

  {id:12, chkKey:'b11', openDate:'2027-01-15',
   openJst:'出發前數週', openTwt:'出發前數週',
   dayLabel:'Day 6 (2/6 上午)', days:[6],
   cat:'景點門票',
   title:'富士山景觀纜車「乘車時間指定券」（選購）',
   shortTitle:'富士山纜車指定券',
   url:'https://www.mtfujiropeway.jp/',
   note:'往返大人 ¥1,200／小人 ¥600；合計 176 階無電梯。週六初一建議預購時段券，或改搭無階梯暖氣船【天晴號】。',
   ttIds:[34],
   cal:[{label:'1/15 預售檢查提醒', title:'【購票提醒】檢查富士山景觀纜車（2/6 上午）預售時段券', start:'20270115T100000', end:'20270115T110000'}]},

  {id:13, chkKey:'b12', openDate:'2026-11-28',
   defaultDone:true, confSummary:'D2 #26KK220674615・D3 #26KK222674165（2 張訂單）',
   openJst:'已預訂', openTwt:'已預訂',
   dayLabel:'Day 2 (2/2 09:00)／Day 3 (2/3 08:30)', days:[2,3],
   cat:'交通／包車',
   title:'KKday 東京 10 小時包車（D2 豪華 7 座／D3 舒適 10 座）',
   shortTitle:'Day 2–3 KKday 包車',
   url:'https://www.kkday.com/zh-tw/product/765786',
   tel:'+81-90-1693-6667',
   telLabel:'當地服務商：櫻華國際 +81 9016936667',
   note:'✅ 已訂妥：D2 豪華 7 座（#26KK220674615，6 人滿座：副駕 1、中排 2、後排 1 大 2 小）、D3 舒適 10 座（#26KK222674165，上野→輕井澤西館）。⚠️ 出發前聯繫櫻華國際確認：① 兩日行程、② D3 輕井澤下車跨區費與空車時間扣除、③ 冬季雪胎。現場出示憑證。',
   ttIds:[],
   cal:[]}
];

/* =========================================================
   3. 交通時刻表與常用連結
   ========================================================= */
const TIMETABLES = [
  {id:1, cat:'國際航班', title:'長榮航空官網（BR198／BR197）', dayLabel:'Day 1、10', days:[1,10],
   url:'https://www.evaair.com/',
   note:'去程 BR198 (08:50–12:55)；回程 BR197 (14:00–17:05)，桃園 T2↔成田 T1'},
  {id:2, cat:'新幹線', title:'北陸新幹線【はくたか 555號】（備案）', dayLabel:'Day 3 (備案)', days:[3],
   url:'https://timetables.jreast.co.jp/2611/train/035/038632.html',
   note:'上野 08:47→輕井澤 09:43（鐵道備案）'},
  {id:3, cat:'新幹線', title:'北陸新幹線【はくたか 554號】（輕井澤→東京）', dayLabel:'Day 5 (2/5)', days:[5],
   url:'https://timetables.jreast.co.jp/2611/train/035/038901.html',
   note:'輕井澤 09:19 → 東京站 10:22，全車指定席', bkId:7},
  {id:4, cat:'新幹線', title:'JR 東日本 えきねっと（Eki-net）', dayLabel:'Day 5 (2/5)', days:[5],
   url:'https://www.eki-net.com/',
   note:'1 個月前 10:00 JST 開賣；1 個月＋7 天前 14:00 JST 事前受付', bkId:7},
  {id:5, cat:'新幹線', title:'えきねっと 早期預約規則', dayLabel:'Day 5 (2/5)', days:[5],
   url:'https://www.eki-net.com/top/jrticket/guide/early/',
   note:'はくたか 號不適用 3 個月前早期予約', bkId:7},
  {id:6, cat:'鐵道電車', title:'京成電鐵 Skyliner 時刻表', dayLabel:'Day 1、10', days:[1,10],
   url:'https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/traffic/skyliner_timetable.php',
   note:'D1 136號 (14:18–15:09)／備案 38號 (14:38–15:23)；D10 129號 (10:00–10:57)／備案 31號 (10:20–11:03)', bkId:8},
  {id:8, cat:'鐵道電車', title:'京成電鐵 Skyliner 線上購票（e-ticket）', dayLabel:'Day 1、10', days:[1,10],
   url:'https://www.keisei.co.jp/keisei/tetudou/skyliner/e-ticket/zht/',
   note:'繁中線上購票與兌換券預訂', bkId:8},
  {id:9, cat:'鐵道電車', title:'JR 東日本 上野站時刻表', dayLabel:'Day 2、3 (備案)', days:[2,3],
   url:'https://timetables.jreast.co.jp/timetable/list0204.html', note:'鐵道備案'},
  {id:10, cat:'鐵道電車', title:'江之電 鎌倉站時刻表', dayLabel:'Day 2 (備案)', days:[2],
   url:'https://www.enoden.co.jp/train/station/kamakura/time-table/', note:'鐵道備案'},
  {id:11, cat:'鐵道電車', title:'江之電 長谷站時刻表', dayLabel:'Day 2 (備案)', days:[2],
   url:'https://www.enoden.co.jp/train/station/hase/time-table/', note:'鐵道備案'},
  {id:12, cat:'鐵道電車', title:'江之電 江之島站時刻表', dayLabel:'Day 2 (備案)', days:[2],
   url:'https://www.enoden.co.jp/train/station/enoshima/time-table/', note:'鐵道備案'},
  {id:13, cat:'鐵道電車', title:'小田急 片瀨江之島站時刻表（上行）', dayLabel:'Day 2 (備案)', days:[2],
   url:'https://www.odakyu.jp/station/katase_enoshima/timetable/up/', note:'鐵道備案'},
  {id:14, cat:'鐵道電車', title:'JR 東日本 藤澤站時刻表', dayLabel:'Day 2 (備案)', days:[2],
   url:'https://timetables.jreast.co.jp/timetable/list1361.html', note:'鐵道備案'},
  {id:15, cat:'鐵道電車', title:'JR 東京站山手線時刻表', dayLabel:'Day 8 (2/8)', days:[8],
   url:'https://timetables.jreast.co.jp/timetable/list1039.html',
   note:'內回り往御徒町／上野（11:50–12:10）'},
  {id:16, cat:'鐵道電車', title:'東京 Metro 上野廣小路站時刻表', dayLabel:'Day 8 (2/8)', days:[8],
   url:'https://www.tokyometro.jp/station/ueno-hirokoji/timetable/index.html',
   note:'銀座線往淺草（14:07–14:14）'},
  {id:17, cat:'鐵道電車', title:'都營地下鐵 押上站時刻表', dayLabel:'Day 8 (2/8)', days:[8],
   url:'https://www.kotsu.metro.tokyo.jp/subway/timetable/asakusa/A20SD.html',
   note:'淺草線 20:34 往淺草方向'},
  {id:18, cat:'鐵道電車', title:'東京 Metro 淺草站時刻表', dayLabel:'Day 8 (2/8)', days:[8],
   url:'https://www.tokyometro.jp/station/asakusa/timetable/index.html',
   note:'淺草站轉銀座線回上野廣小路'},
  {id:19, cat:'鐵道電車', title:'JR 御徒町站時刻表', dayLabel:'Day 9 (2/9)', days:[9],
   url:'https://timetables.jreast.co.jp/timetable/list0355.html',
   note:'08:40 山手線往池袋'},
  {id:20, cat:'鐵道電車', title:'東武鐵道 池袋站時刻表', dayLabel:'Day 9 (2/9)', days:[9],
   url:'https://www.tobu.co.jp/railway/guide/station/info/7105/',
   note:'東武東上線急行往川越'},
  {id:21, cat:'鐵道電車', title:'東武東上線路線圖與車種', dayLabel:'Day 9 (2/9)', days:[9],
   url:'https://www.tobu.co.jp/railway/guide/line/tojo_line.html',
   note:'急行／川越特急停靠站'},
  {id:22, cat:'鐵道電車', title:'東武鐵道 川越站時刻表', dayLabel:'Day 9 (2/9)', days:[9],
   url:'https://www.tobu.co.jp/railway/guide/station/info/7315/',
   note:'回程 16:30–17:21 往池袋'},
  {id:23, cat:'鐵道電車', title:'JR 池袋站時刻表', dayLabel:'Day 9 (2/9)', days:[9],
   url:'https://timetables.jreast.co.jp/timetable/list0108.html',
   note:'回程轉山手線往御徒町'},
  {id:24, cat:'高速／接駁巴士', title:'輕井澤王子飯店 免費接駁車（棕／綠線）', dayLabel:'Day 3–5', days:[3,4,5],
   url:'https://www.princehotels.co.jp/karuizawa/pickup_bus/time_table.pdf',
   note:'西館↔車站南口↔Outlet↔東館（冬季時刻 11/1–3/31）'},
  {id:25, cat:'高速／接駁巴士', title:'富士急高速巴士官網（東京站↔河口湖）', dayLabel:'Day 5、8', days:[5,8],
   url:'https://bus.fujikyu.co.jp/highway/fujisan/tokyo/',
   note:'D5 119號 11:10 發；D8 8號 09:30 發，全車指定席', bkId:9},
  {id:26, cat:'觀光／路線公車', title:'西武觀光巴士（輕井澤站→星野溫泉）', dayLabel:'Day 3 (備案)', days:[3],
   url:'https://www.seibubus.co.jp/docs/rosen/karuizawa/eki.pdf', note:'公車備案'},
  {id:27, cat:'觀光／路線公車', title:'西武觀光巴士（星野・舊輕井澤→車站）', dayLabel:'Day 3、4 (備案)', days:[3,4],
   url:'https://www.seibubus.co.jp/docs/rosen/karuizawa/onsen.pdf', note:'公車備案'},
  {id:28, cat:'觀光／路線公車', title:'西武觀光巴士 12/1 冬季改點公告', dayLabel:'Day 3、4 (備案)', days:[3,4],
   url:'https://www.seibubus.co.jp/sp/news/20261201karuizawa-dia.html', note:'冬季減班公告'},
  {id:29, cat:'觀光／路線公車', title:'草輕交通巴士（輕井澤站↔舊輕井澤）', dayLabel:'Day 4 (備案)', days:[4],
   url:'https://www.kkkg.co.jp/bus/rosen-bus.html', note:'公車備案（不支援 IC 卡）'},
  {id:30, cat:'觀光／路線公車', title:'西武巴士（川越 本52 路線）', dayLabel:'Day 9 (備案)', days:[9],
   url:'https://www.seibubus.co.jp/', note:'公車備案'},
  {id:31, cat:'觀光／路線公車', title:'東武小江戶巡迴巴士（名03 路線）', dayLabel:'Day 9 (備案)', days:[9],
   url:'https://www.tobu-bus.com/pc/area/koedo_routetour.html', note:'公車備案'},
  {id:32, cat:'觀光／路線公車', title:'東武巴士（川越01 路線）', dayLabel:'Day 9 (備案)', days:[9],
   url:'https://www.tobu-bus.com/pc/search/', note:'公車備案'},
  {id:33, cat:'自駕／景點設施', title:'Toyota 租車 富士河口湖店', dayLabel:'Day 5–8', days:[5,6,7,8],
   url:'https://rent.toyota.co.jp/shop/?muni=19430',
   note:'已訂 #99955308100（W3 八人座含雪胎）｜船津4657', bkId:1},
  {id:34, cat:'自駕／景點設施', title:'富士山景觀纜車（天上山公園）', dayLabel:'Day 6 (2/6)', days:[6],
   url:'https://www.mtfujiropeway.jp/guide/',
   note:'冬季 09:30–16:40；往返大人 ¥1,200／小人 ¥600；176 階無電梯', bkId:12},
  {id:35, cat:'自駕／景點設施', title:'江之島 Sea Candle 套票官網', dayLabel:'Day 2 (2/2)', days:[2],
   url:'https://enoshima-seacandle.com/tickets/',
   note:'夜間套票「＋ナイト」大人 ¥1,550／小人 ¥750', bkId:4},
  {id:36, cat:'自駕／景點設施', title:'東京晴空塔官方購票指南', dayLabel:'Day 8 (2/8)', days:[8],
   url:'https://www.tokyo-skytree.jp/ticket/',
   note:'成人 ¥3,000 起；2 個月前 1 號開賣；現場加收 ¥500／張', bkId:3}
];

/* 10 天核心交通班次速查表 */
const QUICK_SCHEDULES = [
  {day:'Day 1 (2/1)', route:'桃園 T2 → 成田 T1 → 京成上野', main:'✈️ BR198 (08:50–12:55)\n🚆 Skyliner 136號 (14:18–15:09)', backup:'🚆 Skyliner 38號 (14:38–15:23)', note:'駕駛走自動化閘門務必補蓋入境章'},
  {day:'Day 2 (2/2)', route:'上野 ↔ 鎌倉・江之島（10H 包車）', main:'🚐 KKday 豪華 7 座 #26KK220674615 (09:00–19:00)', backup:'—', note:'櫻華國際 +81 9016936667'},
  {day:'Day 3 (2/3)', route:'上野 → 輕井澤 → 王子西館（10H 包車）', main:'🚐 KKday 舒適 10 座 #26KK222674165 (08:30–16:00)\n🚗 傍晚棕線接駁車往返 Outlet', backup:'—', note:'行前與櫻華國際確認跨區費、空車時間與雪胎'},
  {day:'Day 4 (2/4)', route:'西館 → 東館 → 舊輕井澤 → Outlet', main:'🚗 09:05 棕線 → 東館\n🚕 11:15 / 13:40 分搭 2 台計程車往返舊輕井澤', backup:'🚗 20:00／20:30 棕線回西館', note:'計程車單趟約 5–7 分、¥1,000–1,200／台'},
  {day:'Day 5 (2/5)', route:'西館 → 輕井澤 → 東京站 → 河口湖', main:'🚗 08:20 綠線接駁車 → 南口\n🚅 はくたか554號 (09:19–10:22)\n🚌 八重洲南口 8 番 富士急 119號 (11:10–13:17)', backup:'🚗 08:05 棕線始發', note:'於東京站新幹線南轉乘口買便當；行動電源隨身'},
  {day:'Day 8 (2/8)', route:'河口湖 → 東京站 → 御徒町 → 淺草 → 晴空塔', main:'🚌 河口湖 2 番 富士急 8號 (09:30–11:35 日本橋口)\n🚃 山手線 (11:50–12:10) → 御徒町\n🚃 銀座線 (14:07) → 淺草 → 15:45 東武 1 站至晴空塔\n🚃 20:34 押上淺草線 → 淺草轉銀座線回上野', backup:'🚕 有大行李時日本橋口搭 2 台計程車至 &Here', note:'D7 早由 Fuji View 黑貓寄大行李至 &Here'},
  {day:'Day 9 (2/9)', route:'御徒町 ↔ 川越', main:'🚆 08:40 御徒町 → 池袋轉東武東上線急行 → 川越\n🚕 市區景點分搭 2 台計程車\n🚆 16:30–17:40 返御徒町', backup:'—', note:'全程刷 Suica'},
  {day:'Day 10 (2/10)', route:'京成上野 → 成田 T1 → 桃園 T2', main:'🚆 Skyliner 129號 (10:00–10:57)\n✈️ 長榮 BR197 (14:00–17:05)', backup:'🚆 平日 31號直達 (10:20–11:03)', note:'10:53 停 T2 勿下車，終點站 10:57 T1 下車'}
];

const HOTELS = [
  {key:'mimaru', name:'MIMARU 東京 上野 NORTH', jaName:'MIMARU東京 上野NORTH', address:'〒110-0005 東京都台東区上野7-14-4', tel:'03-5830-6255', nights:'第 1–2 晚', dates:'2/1（一）– 2/3（三）', area:'東京・上野',
   note:'京成上野站「池の端口」搭 2 台計程車約 5 分（¥800／台）；D2、D3 包車門口接送；D2 晚櫃檯黑貓寄大行李至 Fuji View（指定 2/5）'},
  {key:'prince', name:'輕井澤王子大飯店 西館', jaName:'軽井沢プリンスホテル ウエスト', address:'〒389-0193 長野県北佐久郡軽井沢町大字軽井沢1016-87', tel:'0267-42-1111', nights:'第 3–4 晚', dates:'2/3（三）– 2/5（五）', area:'長野・輕井澤',
   note:'免費棕／綠線接駁車往返 Outlet、車站南口與東館；館內溫泉「MOMIJI HOT-SPRING」'},
  {key:'fujiview', name:'Fuji View Hotel', jaName:'富士ビューホテル', address:'〒401-0310 山梨県南都留郡富士河口湖町勝山511', tel:'0555-83-2211', nights:'第 5–7 晚', dates:'2/5（五）– 2/8（一）', area:'山梨・河口湖',
   note:'距 Toyota 河口湖店車程 15 分；免費停車；D7 早櫃檯黑貓寄大行李至 &Here（指定 2/8）'},
  {key:'andhere', name:'&Here TOKYO UENO', jaName:'&Here TOKYO UENO', address:'〒110-0005 東京都台東区上野2-11-18', tel:'03-6240-1161', nights:'第 8–9 晚', dates:'2/8（一）– 2/10（三）', area:'東京・上野',
   note:'御徒町／上野廣小路步行 3–5 分；京成上野步行 10 分'}
];

const TAXI_SPOTS = {
  ...Object.fromEntries(HOTELS.map(h => [h.key, {zh:h.name, ja:h.jaName, addr:h.address, tel:h.tel}])),
  hoshino: {zh:'星野榆樹街小鎮', ja:'ハルニレテラス（星野エリア）', addr:'〒389-0194 長野県北佐久郡軽井沢町星野', tel:'050-3537-3553'},
  kyukaruizawa: {zh:'舊輕井澤銀座通', ja:'旧軽井沢銀座通り', addr:'〒389-0102 長野県北佐久郡軽井沢町旧軽井沢', tel:''},
  karuizawaOutlet: {zh:'輕井澤王子購物廣場', ja:'軽井沢・プリンスショッピングプラザ', addr:'〒389-0102 長野県北佐久郡軽井沢町軽井沢', tel:'0267-42-5211'},
  kawagoeHikawa: {zh:'川越冰川神社', ja:'川越氷川神社', addr:'〒350-0052 埼玉県川越市宮下町2-11-3', tel:'049-224-0589'},
  kawagoeKitain: {zh:'川越大師 喜多院', ja:'川越大師 喜多院', addr:'〒350-0036 埼玉県川越市小仙波町1-20-1', tel:'049-222-0859'},
  kawagoeStation: {zh:'川越站（東口計程車乘車處）', ja:'川越駅（東口タクシー乗り場）', addr:'〒350-1122 埼玉県川越市脇田町', tel:''},
  toyota: {zh:'Toyota 租車 富士河口湖店', ja:'トヨタレンタカー 富士河口湖店', addr:'〒401-0301 山梨県南都留郡富士河口湖町船津4657', tel:'0555-72-1100'}
};

const PACKING = [
  '護照正本（效期 6 個月以上）＆ Visit Japan Web QR Code',
  '台灣駕照正本 ＋ 日文譯本正本（不可用國際駕照）',
  '日幣現金（含零錢與千元鈔）＆ 信用卡',
  'Suica / IC 卡（每人儲值 ¥3,000–5,000）',
  '洋蔥式冬裝：發熱衣 ＋ 薄長袖 ＋ 防風羽絨（勿給孩童穿厚高領）',
  '防滑雪靴或簡易鞋底冰爪（新倉山緩坡防殘雪結冰）',
  '玩雪裝備：防水手套、備用乾襪、毛帽、圍巾',
  '輕井澤 2 晚輕裝登機箱／軟包',
  '隨身毛毯、暖暖包（河口湖車內賞花火用）',
  '手機、充電器、轉接頭、行動電源（飛機與高速巴士皆嚴禁託運）',
  '網卡 / eSIM / Wi-Fi 分享器',
  '保濕乳液、護唇膏、常備藥品'
];
