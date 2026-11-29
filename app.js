{
const LSK='ngo2027-state',USK='ngo2027-ui',TK='ngo2027-trip';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P={home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z',route:'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',receipt:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h4',food:'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 6s1 4 3 4M17 3v18',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01',nav:'M3 11l18-8-8 18-2-8z',plus:'M12 5v14M5 12h14',down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',check:'M5 12l5 5 9-10',x:'M6 6l12 12M18 6L6 18',edit:'M4 20h4L19 9l-4-4L4 16z',swap:'M7 7h13l-4-4M17 17H4l4 4',search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',car:'M5 16v-5l2-5h10l2 5v5M3 16h18v3H3zM5 11h14',train:'M7 3h10a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM5 11h14M8 21l2-3M16 21l-2-3',fuel:'M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M5 10h10M15 8l3 3v6a1.5 1.5 0 0 0 3 0V9l-3-3',parking:'M5 3h14v18H5zM10 17V7h3a3 3 0 0 1 0 6h-3',store:'M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M10 20v-5h4v5',bed:'M3 18V7M3 13h18v5M21 15a3 3 0 0 0-3-3h-7v1M7 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3',bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',mountain:'M2 20l7-12 4 6 3-4 6 10zM7.5 11l1.5 1 1.5-1.5',plane:'M21 15l-8-4V5a1.5 1.5 0 0 0-3 0v6l-8 4v2l8-2v4l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4l8 2z',coffee:'M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2',ticket:'M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4zM14 6v12',bowl:'M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4',dot:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',cloud:'M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z',snow:'M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9 4l3 2 3-2M9 20l3-2 3 2',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',card:'M3 6h18v12H3zM3 10h18M7 15h3',list:'M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2',warn:'M12 3l10 18H2zM12 10v5M12 18h.01',tax:'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 9h6M9 13h3',users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-5-6.7',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',sunrise:'M3 18h18M7 18a5 5 0 0 1 10 0M12 4v5M5 10l1.5 1.5M19 10l-1.5 1.5M9 6l3-2.5L15 6',link:'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',yen:'M6 4l6 8 6-8M12 12v8M8 13h8M8 16.5h8',gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 13a7.5 7.5 0 0 0 0-2l2-1.5-2-3.5-2.4 1a7 7 0 0 0-1.7-1L14.9 3.5h-4l-.4 2.5a7 7 0 0 0-1.7 1l-2.4-1-2 3.5 2 1.5a7.5 7.5 0 0 0 0 2l-2 1.5 2 3.5 2.4-1a7 7 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7 7 0 0 0 1.7-1l2.4 1 2-3.5z',driver:'M4 5h16v11H4zM8 20h8M12 16v4M8 9h8M8 12h5',walk:'M13 4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM10 22l2-7 3 3v4M8 12l2-5 4 1 2 4M10 7l-2 5'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]||P.dot}"/></svg>`;
const gq=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const gd=q=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(q);

/* ---------- trip data (from Notion「2027 名古屋冬日大縱走」) ---------- */
const DEP=Date.UTC(2027,0,15,23,35), END=Date.UTC(2027,0,23,6,30);
const LOC={hirayu:{n:'奧飛驒・平湯',lat:36.19,lng:137.56,hi:0,lo:-10,wx:'snow'},takayama:{n:'高山・白川鄉',lat:36.14,lng:137.25,hi:3,lo:-6,wx:'snow'},nagoya:{n:'名古屋',lat:35.17,lng:136.91,hi:9,lo:1,wx:'sun'}};
const DAYS=[
{d:16,w:'六',title:'飛抵名古屋・前往奧飛驒',loc:'hirayu',stay:'kai'},
{d:17,w:'日',title:'平湯滑雪 第一天',loc:'hirayu',stay:'kai'},
{d:18,w:'一',title:'平湯滑雪 第二天',loc:'hirayu',stay:'kai'},
{d:19,w:'二',title:'高山老街與白川鄉',loc:'takayama',stay:'daihachi'},
{d:20,w:'三',title:'回名古屋・逛大須',loc:'nagoya',stay:'airbnb'},
{d:21,w:'四',title:'吉卜力公園',loc:'nagoya',stay:'airbnb'},
{d:22,w:'五',title:'名古屋城與常滑',loc:'nagoya',stay:'airbnb'},
{d:23,w:'六',title:'回家',loc:'nagoya',stay:null}];
const DCOL=['#7891A6','#8DA399','#B59A86','#9C8FAE','#7FA0A8','#B08F94','#8E9CB8','#A3A08A'];
const LODGE={
kai:{n:'界 奧飛驒',jp:'星野リゾート 界 奥飛騨',dates:'1/16–1/19・3 晚',ci:'15:00 入住',map:'https://maps.app.goo.gl/QVqURoEs7GXEMa9x7',addr:'〒506-1433\n岐阜県高山市奥飛騨温泉郷平湯138'},
daihachi:{n:'高山 Daihachi',jp:'Daihachi 高山',dates:'1/19–1/20・1 晚',ci:'18:00 入住',map:'https://www.google.com/maps/dir/?api=1&destination=Daihachi%20%E5%B2%90%E9%98%9C%E7%9C%8C%E9%AB%98%E5%B1%B1%E5%B8%82%E4%B8%8B%E4%B8%80%E4%B9%8B%E7%94%BA48'},
airbnb:{n:'名古屋 Airbnb',jp:'名古屋 Airbnb',dates:'1/20–1/23・3 晚',ci:'15:00 入住・1/23 11:00 退房',map:'https://maps.app.goo.gl/2qta1A7gbyxYGsaZ8'}};
const L=(t,u)=>({t,u});
const ITEMS=[
{id:'f1',day:0,t:'07:35',e:'11:05',n:'桃園 → 名古屋',jp:'中部国際空港 セントレア',ty:'move',st:'ok',note:'飛抵中部國際機場（セントレア）。',more:['待確認：第一天的新幹線，以及前往星野飯店的交通']},
{id:'kai',day:0,t:'15:00',n:'入住 界 奧飛驒',jp:'星野リゾート 界 奥飛騨',ty:'stay',st:'ok',note:'連住 3 晚（1/16–1/19）。',map:LODGE.kai.map,addr:LODGE.kai.addr},
{id:'d1din',day:0,t:'20:00',n:'吃飯飯 & 泡湯',jp:'界 奥飛騨',ty:'food',meal:'晚餐',st:'ok',note:'在飯店吃晚餐、泡溫泉。',map:LODGE.kai.map},
{id:'ski1',day:1,t:'10:00',e:'17:00',n:'平湯溫泉滑雪場 Day 1',jp:'平湯温泉スキー場',ty:'spot',st:'todo',note:'雪券在 Notion 標為「未預定」。滑雪教練預約、早鳥雪券確認都已打勾。',map:'https://maps.app.goo.gl/HrW4vNKRuy5w168x7',links:[L('平湯溫泉 交通 Q&A','https://www.hirayuonsen.or.jp/qa.php'),L('奧飛驒溫泉鄉觀光協會','https://okuhida.or.jp/')]},
{id:'d2din',day:1,t:'',n:'飛驒牛宴席',jp:'界 奥飛騨',ty:'food',meal:'晚餐',st:'ok',note:'飯店晚餐，時間待確認。',map:LODGE.kai.map},
{id:'ski2',day:2,t:'10:00',e:'17:00',n:'平湯溫泉滑雪場 Day 2',jp:'平湯温泉スキー場',ty:'spot',st:'todo',note:'雪券在 Notion 標為「未預定」。',map:'https://maps.app.goo.gl/HrW4vNKRuy5w168x7'},
{id:'d3din',day:2,t:'18:00',n:'飛驒牛宴席',jp:'界 奥飛騨',ty:'food',meal:'晚餐',st:'ok',note:'飯店最後一晚的晚餐。',map:LODGE.kai.map},
{id:'shuttle',day:3,t:'10:00',tl:'抵達',n:'星野接駁車 → 高山車站',jp:'界 奥飛騨',ty:'move',st:'none',note:'從界 奧飛驒搭飯店接駁車，10:00 抵達高山車站。導航到飯店上車處。',map:LODGE.kai.map},
{id:'locker',day:3,t:'10:00',n:'高山車站寄放行李',jp:'高山駅 コインロッカー',ty:'move',st:'none',note:'先把行李寄在車站，再輕裝逛老街。',links:[L('高山車站置物櫃資訊','https://coin-locker.net/takayama/')],map:'https://maps.app.goo.gl/MbAxYkcxqWMTMLb58'},
{id:'oldtown',day:3,t:'10:00',n:'高山老街',jp:'高山 古い町並',ty:'spot',st:'none',map:'https://maps.app.goo.gl/9bbDBZgNJg9Vd39Q6'},
{id:'asaichi',day:3,t:'10:30',n:'宮川朝市',jp:'宮川朝市',ty:'spot',st:'none',map:'https://maps.app.goo.gl/jdreQDPXxA4TLNP5A'},
{id:'car1',day:3,t:'13:00',n:'租車取車（高山段）',jp:'トヨタレンタカー 高山駅前店',ty:'move',st:'ok',note:'Toyota 高山段（約 ¥115XX），開去白川鄉，1/20 早上還車。'},
{id:'shirakawa',day:3,t:'14:00',n:'白川鄉合掌村',jp:'白川郷 合掌造り集落',ty:'spot',st:'none',note:'非點燈日白天可以自駕到「せせらぎ公園停車場」，不用預約，16:00 以前進場。村內核心區全年禁止外來車輛。',map:'https://maps.app.goo.gl/vYdZBESmiG7mzoUR8',park:'https://maps.app.goo.gl/M4ZeUTcraeqNqPL89',more:['冬日點燈預計在週日（約 1/17 或 1/24），點燈日 15:00 起管制，沒預約的車不能進村。','1/19 是週二，照目前資訊不會碰到點燈管制。'],links:[L('白川鄉點燈交通整理','https://www.travelclassroom.net/2018/07/shirakawago.html')]},
{id:'daihachi',day:3,t:'18:00',n:'入住高山 Daihachi',jp:'Daihachi 高山',ty:'stay',st:'ok',note:'住一晚。地址：高山市下一之町48，離高山車站走路約 15 分。',map:LODGE.daihachi.map},
{id:'tkdin',day:3,t:'19:00',n:'高山晚餐（待定）',jp:'高山 飛騨牛',ty:'food',meal:'晚餐',st:'todo',note:'還沒決定吃哪間，導航會列出高山的飛驒牛餐廳。',map:'https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E5%B1%B1%20%E9%A3%9B%E9%A8%A8%E7%89%9B%20%E3%83%87%E3%82%A3%E3%83%8A%E3%83%BC'},
{id:'car1r',day:4,t:'',tx:'出發前',sk:'09:59',n:'還車（高山段）',jp:'トヨタレンタカー 高山駅前店',ty:'move',st:'none',note:'還完車再接高山 → 名古屋。'},
{id:'bus',day:4,t:'10:00',e:'11:30',n:'高山 → 名古屋',jp:'名古屋駅',ty:'move',st:'ok',note:'還車後出發。'},
{id:'compal',day:4,t:'12:00',n:'コンパル 大須本店',jp:'コンパル 大須本店',ty:'food',meal:'午餐・咖啡',st:'todo',map:'https://maps.app.goo.gl/4FEPnEPCuzXJrUXj7'},
{id:'osu',day:4,t:'14:00',n:'大須商店街',jp:'大須商店街',ty:'spot',st:'none',map:'https://maps.app.goo.gl/ba9Aezo62Bhg7TMw6'},
{id:'airbnb',day:4,t:'15:00',n:'入住名古屋 Airbnb',jp:'名古屋 Airbnb',ty:'stay',st:'todo',note:'連住 3 晚，1/23 11:00 退房。',map:LODGE.airbnb.map,more:['待問：能不能先寄放行李？']},
{id:'houraiken',day:4,t:'20:00',n:'熱田蓬萊軒 神宮店',jp:'あつた蓬莱軒 神宮店',ty:'food',meal:'晚餐',st:'cant',note:'無法預約，現場排隊。',map:'https://maps.app.goo.gl/byAYziWBk1ceG1788'},
{id:'konbini',day:4,t:'22:00',n:'超商補隔天早餐',jp:'コンビニ',ty:'other',st:'none',note:'隔天一早去吉卜力，先買好早餐。導航會列出附近的超商。',map:'https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%B3%E3%83%93%E3%83%8B'},
{id:'ghibli',day:5,t:'09:00',n:'吉卜力公園',jp:'ジブリパーク',ty:'spot',st:'todo',note:'要搶到 Premium Pass 才能逛內部。',map:'https://maps.app.goo.gl/XvXPqXSQSJyoeL4J9',more:['11/10 13:00 開放預約（注意時差）','11/13：外國遊客版已售罄，日本版還有位子','聽說用 JCB 比較容易刷過','待辦：名古屋住處到吉卜力的高速巴士預約'],links:[L('Lawson Ticket 訂票頁','https://l-tike.com/st1/ghibli-pk-en4/Tt/Ttg010agreement/index'),L('海外版購入教學','https://www.youtube.com/watch?v=fv-1amFrnfA'),L('日本版購入教學','https://www.youtube.com/watch?v=pLllCgnhOXs'),L('LAWSON 取票教學','https://www.youtube.com/watch?v=Mq70CEaqrVc')]},
{id:'shishimaru',day:5,t:'19:00',n:'獅子丸',jp:'麺家 獅子丸',ty:'food',meal:'晚餐',st:'cant',note:'拉麵店，無法預約。名古屋車站新幹線口走路約 5 分。',map:'https://www.google.com/maps/dir/?api=1&destination=%E9%BA%BA%E5%AE%B6%20%E7%8D%85%E5%AD%90%E4%B8%B8%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82%E4%B8%AD%E6%9D%91%E5%8C%BA%E4%BA%80%E5%B3%B62-1-1'},
{id:'car2',day:6,t:'09:00',n:'租車取車（常滑段）',jp:'トヨタレンタカー 名古屋',ty:'move',st:'ok',note:'Toyota 常滑段（約 ¥7,590），18:00 還車。'},
{id:'castle',day:6,t:'10:00',n:'名古屋城',jp:'名古屋城',ty:'spot',st:'todo'},
{id:'sumi',day:6,t:'12:00',n:'炭焼き 政',jp:'炭焼き 政',ty:'food',meal:'午餐',st:'cant',note:'常滑やきもの散歩道旁的炭火燒定食。午餐 11:30–13:30。',map:'https://www.google.com/maps/dir/?api=1&destination=%E7%82%AD%E7%84%BC%E3%81%8D%20%E6%94%BF%20%E6%84%9B%E7%9F%A5%E7%9C%8C%E5%B8%B8%E6%BB%91%E5%B8%82%E9%99%B6%E9%83%B7%E7%94%BA2%E4%B8%81%E7%9B%AE128-1'},
{id:'tokoname',day:6,t:'13:00',n:'常滑貓貓',jp:'とこなめ招き猫通り',ty:'spot',st:'none',note:'今天有租車，開車過去。'},
{id:'car2r',day:6,t:'18:00',n:'還車（常滑段）',jp:'トヨタレンタカー 名古屋',ty:'move',st:'none',note:'還車後去吃晚餐。'},
{id:'yellow',day:6,t:'19:00',n:'Yellow Noritakeshinmachi',jp:'Yellow Noritakeshinmachi',ty:'food',meal:'晚餐',st:'cant',note:'無法預約。'},
{id:'bucyo',day:7,t:'',n:'Bucyo Coffee',jp:'BUCYO COFFEE ブチョーコーヒー',ty:'food',meal:'咖啡',st:'cant',note:'時間待定。名古屋車站走路約 12 分，營業 7:15–17:00，常排隊。',map:'https://www.google.com/maps/dir/?api=1&destination=BUCYO%20COFFEE%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%B8%82%E4%B8%AD%E6%9D%91%E5%8C%BA%E5%90%8D%E9%A7%85%E5%8D%971-10-9'},
{id:'f2',day:7,t:'12:05',e:'14:30',n:'名古屋 → 桃園',jp:'中部国際空港 セントレア',ty:'move',st:'ok',note:'退稅新制建議提早 3–4 小時到機場（約 08:00–09:00）。液體退稅品托運前要主動告知地勤。'}];
const FLIGHTS=[{k:'去程',date:'1/16（六）',a:'07:35',b:'11:05',fa:'TPE 桃園',fb:'NGO 中部',dur:'約 2 小時 30 分',note:'時間為當地時間'},{k:'回程',date:'1/23（六）',a:'12:05',b:'14:30',fa:'NGO 中部',fb:'TPE 桃園',dur:'約 3 小時 25 分',note:'退稅新制：建議 08:00–09:00 到機場'}];
const TY={move:['交通','train'],stay:['住宿','bed'],spot:['景點','mountain'],food:['美食','bowl'],other:['其他','store']};
const ST={ok:['已訂位','搞定了','p-ok'],todo:['未訂位','還沒處理','p-todo'],none:['不用訂','直接去','p-none'],cant:['無法訂位','現場排隊或候位','p-cant']};
const CATS=[['餐飲','bowl'],['咖啡','coffee'],['門票','ticket'],['交通','train'],['油錢','fuel'],['停車','parking'],['便利商店','store'],['住宿','bed'],['購物','bag'],['滑雪','mountain'],['其他','dot']];
const PRE_PICK=['機票','住宿','租車','吉卜力門票','雪券','滑雪教練','旅遊平安險','網卡 eSIM'];
const TODOS=[['租車確認（Toyota 官網）：高山 ¥115XX、常滑 ¥7,590',1],['滑雪教練預約',1],['旅遊平安險',0],['確認有無早鳥雪券',1],['加油站分布',0],['吉卜力公園門票（要搶 Premium Pass）',0],['確認第一天的新幹線及前往星野飯店的交通',0],['高山車站寄放行李',1],['高山還車後的交通（還車後接高山 → 名古屋）',1],['1/20 要去哪裡？',0],['名古屋住處到吉卜力的高速巴士預約',0],['問名古屋 Airbnb 能不能先放行李',0],['駕照日文譯本（監理站申請，建議新增）',0]];
const PACK={'隨身物品':['身分證','護照','網卡 (eSIM)','wifi 數據機','外幣','雨傘','水瓶','口罩','信用卡','藥品','暖暖包','駕照+國際駕照','牙籤牙線','掏耳棒','髮蠟','文件＋文具','防滑靴子'],'雪具':['雪衣+雪褲','吸濕排汗內層','保暖中層','安全帽','脖圍','襪子','防摔褲','護膝','手套'],'電器相關':['insta360 ace pro','insta360 go ultra','insta360 X4','antigravity A1','insta360 電池','insta360 各式轉接座','記憶卡','充電器+線（含車充）','筆電','iPad','行動電源','電子秤','刮鬍刀','背包夾','腳架','行李壓縮套組','電池充電組'],'盥洗用具':['牙刷牙膏','洗面乳','衛生紙','毛巾','拖鞋','垃圾袋']};

/* ---------- state ---------- */
const uid=()=>Math.random().toString(36).slice(2,9);
const PERSONAL=Object.keys(PACK);
const personalPack=mid=>PERSONAL.flatMap(c=>PACK[c].map(t=>({id:uid(),l:'m:'+mid,c,t,d:0})));
function defaults(){
  const members=[{id:'m1',n:'我'},{id:'m2',n:'旅伴 2'},{id:'m3',n:'旅伴 3'},{id:'m4',n:'旅伴 4'}],pack=[];
  Object.entries(PACK).forEach(([c,a])=>{if(!PERSONAL.includes(c))a.forEach(t=>pack.push({id:uid(),l:'s',c,t,d:0}))});
  members.forEach(m=>pack.push(...personalPack(m.id)));
  TODOS.forEach(([t,d])=>pack.push({id:uid(),l:'pre',c:'待辦事項',t,d}));
  pack.forEach((p,i)=>p.o=i);
  return {schema:4,updatedAt:0,members,rate:{r:0.2098,date:'2026/11/17',src:'台銀現金賣出',auto:true},exp:[],st:{},pack};
}
function moveShared(pack,members){const sh=pack.filter(p=>p.l==='s').sort((a,b)=>(a.o||0)-(b.o||0));if(!sh.length)return {add:[],del:[]};let o=Date.now();const add=[];
  members.forEach(m=>{const own=pack.filter(p=>p.l==='m:'+m.id);sh.forEach(p=>{if(!own.some(x=>x.c===p.c&&x.t===p.t))add.push({id:uid(),l:'m:'+m.id,c:p.c,t:p.t,d:0,o:o++})})});
  return {add,del:sh.map(p=>p.id)}}
function migrate(s){if((s.schema||1)>=4)return false;
  if(s.schema===3){const {add,del}=moveShared(s.pack,s.members);s.pack=s.pack.filter(p=>!del.includes(p.id)).concat(add);s.schema=4;return true}
  if(s.schema===2){s.pack.forEach(p=>{if(p.l==='pre'&&p.t==='高山還車後的交通'){p.t='高山還車後的交通（還車後接高山 → 名古屋）';p.d=1}});s.schema=3;migrate(s);return true}
  const moving=s.pack.filter(p=>p.l==='s'&&PERSONAL.includes(p.c));
  s.members.forEach(m=>{const own=s.pack.filter(p=>p.l==='m:'+m.id);moving.forEach(p=>{if(!own.some(o=>o.c===p.c&&o.t===p.t))s.pack.push({id:uid(),l:'m:'+m.id,c:p.c,t:p.t,d:0})})});
  s.pack=s.pack.filter(p=>!(p.l==='s'&&PERSONAL.includes(p.c)));s.schema=2;migrate(s);return true}
let S=defaults();
try{const l=JSON.parse(localStorage.getItem(LSK));if(l&&l.pack){S=l;if(migrate(S))localStorage.setItem(LSK,JSON.stringify(S))}}catch(e){}
let U={route:'home',day:0,open:{},pk:'s',col:{},preview:-1,mx:{}};
try{Object.assign(U,JSON.parse(sessionStorage.getItem(USK))||{})}catch(e){}
const h=(location.hash||'').slice(1);if(U.route==='join')U.route='home';if(['home','plan','ledger','food','info','pack'].includes(h))U.route=h;
let MODE='local',SYNC='local',SYNCMSG='',DB=null,FS=null,TRIP=null,SHEET=null,D=null,laterRender=false;
const saveUI=()=>{try{sessionStorage.setItem(USK,JSON.stringify({...U,y:scrollY}))}catch(e){}};
const saveLocal=()=>{try{localStorage.setItem(LSK,JSON.stringify(S))}catch(e){}};
const ref=p=>FS.doc(DB,'trips',TRIP,...p.split('/'));
function cw(pr){SYNC='pending';paintSync();pr.then(()=>{SYNC=navigator.onLine?'ok':'offline';paintSync()}).catch(e=>{console.error(e);SYNC='err';SYNCMSG=e&&e.code||'';paintSync();toast('同步失敗：'+(e&&e.code||'請檢查網路'))})}
/* every change goes through W: local mode keeps it on this phone, cloud mode writes it to Firestore */
const W={
  meta(){if(MODE==='cloud')cw(FS.setDoc(ref('meta/main'),{members:S.members,rate:S.rate,schema:4},{merge:true}));else saveLocal();render()},
  st(id,v){S.st[id]=v;if(MODE==='cloud')cw(FS.setDoc(ref('state/status'),{[id]:v},{merge:true}));else saveLocal();render()},
  exp(r){const i=S.exp.findIndex(x=>x.id===r.id);if(i>=0)S.exp[i]=r;else S.exp.push(r);if(MODE==='cloud')cw(FS.setDoc(ref('expenses/'+r.id),r));else saveLocal();render()},
  delExp(id){S.exp=S.exp.filter(x=>x.id!==id);if(MODE==='cloud')cw(FS.deleteDoc(ref('expenses/'+id)));else saveLocal();render()},
  pack(a){a.forEach(p=>{const i=S.pack.findIndex(x=>x.id===p.id);if(i>=0)S.pack[i]=p;else S.pack.push(p)});if(MODE==='cloud'){const b=FS.writeBatch(DB);a.forEach(p=>b.set(ref('pack/'+p.id),p));cw(b.commit())}else saveLocal();render()},
  delPack(ids){S.pack=S.pack.filter(p=>!ids.includes(p.id));if(MODE==='cloud'){const b=FS.writeBatch(DB);ids.forEach(id=>b.delete(ref('pack/'+id)));cw(b.commit())}else saveLocal();render()}
};
function syncHTML(){const t={local:window.FIREBASE_CONFIG?'本機模式：還沒加入旅行，資料只存在這支手機':'本機模式：尚未設定 Firebase，資料只存在這支手機',pending:'同步中…',ok:'已和旅伴即時同步',offline:'離線中，連上網路後會自動同步',err:'同步失敗'+(SYNCMSG?'（'+SYNCMSG+'）':'')+'，請檢查網路或 Firebase 設定'}[SYNC];return `<div class="sync ${SYNC==='ok'?'ok':SYNC==='pending'||SYNC==='offline'?'pending':''}" data-sync><i></i>${esc(t)}</div>`}
function paintSync(){document.querySelectorAll('[data-sync]').forEach(n=>n.outerHTML=syncHTML())}
function later(){const a=document.activeElement;if(a&&a.tagName==='INPUT'&&document.getElementById('root').contains(a)){laterRender=true;return}render()}
document.addEventListener('focusout',()=>{if(laterRender){laterRender=false;setTimeout(later,0)}});
const validTrip=c=>/^[A-Za-z0-9_-]{12,40}$/.test(c||'');
function getTrip(){const q=new URLSearchParams(location.search).get('trip');
  if(validTrip(q)){try{localStorage.setItem(TK,q)}catch(e){}try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}return q}
  let c=null;try{c=localStorage.getItem(TK)}catch(e){}if(validTrip(c))return c;
  return validTrip(window.TRIP_ID)?window.TRIP_ID:null}
const newCode=()=>{const a=new Uint8Array(12);crypto.getRandomValues(a);return Array.from(a,b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('')+'-ngo27'};
const inviteLink=()=>location.origin+location.pathname+'?trip='+TRIP;
async function initCloud(){
  const cfg=window.FIREBASE_CONFIG;if(!cfg||!cfg.apiKey||!cfg.projectId)return;
  TRIP=getTrip();if(!TRIP){U.route='join';render();return}
  try{
    const V='https://www.gstatic.com/firebasejs/10.12.2/';
    const [app,auth,fs]=await Promise.all([import(V+'firebase-app.js'),import(V+'firebase-auth.js'),import(V+'firebase-firestore.js')]);
    FS=fs;const a=app.initializeApp(cfg);
    try{DB=fs.initializeFirestore(a,{localCache:fs.persistentLocalCache({tabManager:fs.persistentMultipleTabManager()})})}catch(e){DB=fs.getFirestore(a)}
    SYNC='pending';paintSync();
    await auth.signInAnonymously(auth.getAuth(a));
    const metaRef=ref('meta/main');
    const seed=await fs.runTransaction(DB,async tx=>{const s=await tx.get(metaRef);if(s.exists())return null;const d=defaults();tx.set(metaRef,{members:d.members,rate:d.rate,schema:4,createdAt:Date.now()});return d});
    if(seed){const b=fs.writeBatch(DB);seed.pack.forEach(p=>b.set(ref('pack/'+p.id),p));await b.commit()}
    /* 舊資料：把「共同」清單的項目搬到每位旅伴的清單（只跑一次，兩支手機同時打開也不會重複） */
    else try{const m0=await fs.getDoc(metaRef);if(((m0.data()||{}).schema||3)<4){
      const all=(await fs.getDocs(fs.collection(DB,'trips',TRIP,'pack'))).docs.map(x=>x.data());
      await fs.runTransaction(DB,async tx=>{const s=await tx.get(metaRef),d=s.data()||{};if((d.schema||3)>=4)return;
        const {add,del}=moveShared(all,d.members||[]);add.forEach(p=>tx.set(ref('pack/'+p.id),p));del.forEach(id=>tx.delete(ref('pack/'+id)));tx.set(metaRef,{schema:4},{merge:true})})}}catch(e){console.warn('pack migration skipped',e)}
    MODE='cloud';S={...S,exp:[],pack:[],st:{}};
    const mark=m=>{SYNC=m.hasPendingWrites?'pending':m.fromCache?'offline':'ok';paintSync()};
    fs.onSnapshot(metaRef,{includeMetadataChanges:true},s=>{if(s.exists()){const d=s.data();S.members=d.members||S.members;S.rate=d.rate||S.rate}mark(s.metadata);later()});
    fs.onSnapshot(ref('state/status'),s=>{S.st=s.exists()?s.data():{};later()});
    fs.onSnapshot(fs.collection(DB,'trips',TRIP,'expenses'),q=>{S.exp=q.docs.map(d=>d.data());later()});
    fs.onSnapshot(fs.collection(DB,'trips',TRIP,'pack'),q=>{S.pack=q.docs.map(d=>d.data()).sort((x,y)=>(x.o||0)-(y.o||0));later()});
  }catch(e){console.error(e);MODE='local';SYNC='err';SYNCMSG=e&&e.code||e&&e.message||'';paintSync();toast('Firebase 連線失敗，先用本機模式')}
}
function join(){return `<div class="trip-name"><span>2027 名古屋冬日大縱走</span></div><div class="hero">${ridge()}<div class="t">加入旅行</div><div class="k" style="margin-top:6px">輸入旅伴給你的旅行代碼，或建立一個新的。</div></div>
  <form class="card" data-form="join" style="margin-top:12px"><div class="lbl" style="margin-top:0">旅行代碼</div><div class="addrow" style="margin-top:0"><input id="tripcode" autocomplete="off" autocapitalize="off" placeholder="例如 k7m2…-ngo27" aria-label="旅行代碼"><button class="btn dark">加入</button></div>
  <p class="tiny mute">代碼至少 12 個英數字。知道代碼的人都能看到、改動這趟旅行的資料，只傳給旅伴就好。</p>
  <button type="button" class="btn out" data-act="newtrip" style="width:100%;margin-top:6px">${ic('plus')}建立新的旅行代碼（第一次用選這個）</button></form>`}

/* ---------- helpers ---------- */
const st=id=>S.st[id]||(ITEMS.find(i=>i.id===id)||{}).st||'none';
const sk=x=>x.sk||x.t||'99';const dayItems=i=>ITEMS.filter(x=>x.day===i).sort((a,b)=>sk(a)<sk(b)?-1:sk(a)>sk(b)?1:0);
const tt=x=>x.tx||x.t||'時間待定';
const dlabel=i=>`1/${DAYS[i].d}（${DAYS[i].w}）`;
const toT=e=>e.cur==='TWD'?e.amt:e.amt*S.rate.r;
const toJ=e=>e.cur==='JPY'?e.amt:e.amt/S.rate.r;
const nt=v=>'NT$'+Math.round(v).toLocaleString('en-US');
const yen=v=>'¥'+Math.round(v).toLocaleString('en-US');
const mname=id=>(S.members.find(m=>m.id===id)||{n:'?'}).n;
function sun(i){const L=LOC[DAYS[i].loc],N=15+DAYS[i].d,r=Math.PI/180,g=2*Math.PI/365*(N-1);
  const eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  const de=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  const ha=Math.acos(Math.cos(90.833*r)/(Math.cos(L.lat*r)*Math.cos(de))-Math.tan(L.lat*r)*Math.tan(de))/r;
  const f=m=>{m=Math.round(m+540);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
  return [f(720-4*(L.lng+ha)-eq),f(720-4*(L.lng-ha)-eq)]}
function nowDay(){const n=Date.now();if(U.preview>=0)return U.preview;if(n<DEP||n>END)return -1;const j=new Date(n+9*3600e3);return Math.min(7,Math.max(0,j.getUTCDate()-16))}
function navBtn(it,label='導航'){const u=it.map||gd(it.jp||it.n);return `<a class="btn pri sm" href="${esc(u)}" target="_blank" rel="noopener">${ic('nav')}${label}</a>`}
function stPill(id,click=true){const s=ST[st(id)];return click?`<button class="pill ${s[2]} stbtn" data-act="stsheet" data-id="${id}" aria-label="改訂位狀態">${st(id)==='ok'?ic('check'):''}${s[0]}${ic('down')}</button>`:`<span class="pill ${s[2]}">${s[0]}</span>`}
const dayTodo=i=>dayItems(i).filter(x=>st(x.id)==='todo').length;

/* ---------- pages ---------- */
function ridge(){return `<svg class="ridge" viewBox="0 0 300 160" preserveAspectRatio="xMaxYMax meet" aria-hidden="true"><path d="M0 160 L70 70 L100 100 L150 30 L205 95 L235 65 L300 125 L300 160Z" fill="rgba(255,255,255,.16)"/><path d="M130 55 L150 30 L170 54 L160 50 L150 58 L140 50Z" fill="rgba(255,255,255,.75)"/><path d="M58 85 L70 70 L82 85 L74 82 L68 88Z" fill="rgba(255,255,255,.6)"/><path d="M0 160 L40 120 L80 140 L140 95 L190 135 L250 110 L300 150 L300 160Z" fill="rgba(255,255,255,.22)"/>${[[40,30],[90,18],[230,24],[270,48],[190,14],[20,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="rgba(255,255,255,.7)"/>`).join('')}</svg>`}
function home(){
  const nd=nowDay(),pd=nd<0?0:nd;let hero;
  if(nd<0){const ms=Math.max(0,DEP-Date.now()),dd=Math.floor(ms/864e5),hh=Math.floor(ms%864e5/36e5),mm=Math.floor(ms%36e5/6e4);
    hero=`<div class="hero">${ridge()}<div class="k">距離起飛・1/16（六）07:35 桃園</div><div class="cd"><b>${dd}</b><span>天</span><b>${hh}</b><span>時</span><b>${mm}</b><span>分</span></div></div>`}
  else hero=`<div class="hero">${ridge()}<div class="k">旅程第 ${nd+1} 天・${dlabel(nd)}${U.preview>=0?'・預覽中':''}</div><div class="t">${esc(DAYS[nd].title)}</div><div class="k" style="margin-top:6px">今晚住 ${DAYS[nd].stay?esc(LODGE[DAYS[nd].stay].n):'台灣的家'}</div></div>`;
  const it=dayItems(pd),[sr,ss]=sun(pd),lc=LOC[DAYS[pd].loc];
  return `<div class="trip-name"><span>2027 名古屋冬日大縱走</span><span>1/16–1/23・8 天</span></div>${hero}
  <div class="card" style="margin-top:12px"><div class="fx-head"><div class="badge">${ic('yen')}</div><b>匯率換算</b><label class="rate">¥1,000 = NT$<input id="rate" inputmode="decimal" value="${(S.rate.r*1000).toFixed(1)}" aria-label="匯率"></label></div>
  <label class="check"><input type="checkbox" data-act="auto" ${S.rate.auto?'checked':''}>每天自動更新匯率<span class="tiny mute" style="font-weight:500">${esc(S.rate.date)} ${esc(S.rate.src)}</span></label>
  <div class="fx"><div><label for="fxj">日圓 ¥</label><input id="fxj" inputmode="decimal" value="${esc(U.fxj||'10000')}"></div><button class="swap" data-act="fxswap" aria-label="清空重算">${ic('swap')}</button><div><label for="fxt">台幣 NT$</label><input id="fxt" inputmode="decimal" value="${esc(U.fxt||'')}"></div></div>
  <p class="tiny mute" style="margin:8px 2px 0">勾選時由排程每天早上更新；手動改匯率後會自動取消勾選，不會被蓋掉。</p></div>
  <h2>8 天一覽<small>左右滑，點一天看行程</small></h2>
  <div class="hscroll">${DAYS.map((d,i)=>`<button class="dcard" data-act="gday" data-i="${i}"><div class="dl"><span class="dot" style="background:${DCOL[i]}"></span>Day ${i+1}</div><div class="dt">1/${d.d}（${d.w}）</div><div class="tt">${esc(d.title)}</div><div class="st">${d.stay?'住 '+esc(LODGE[d.stay].n):'回台灣'}</div></button>`).join('')}</div>
  <h2>航班<small>Notion 已訂</small></h2>
  ${FLIGHTS.map(f=>`<div class="card fl"><div class="row"><span class="tag">${f.k}</span><span class="small b">${f.date}</span></div><div class="times"><b>${f.a}</b><div class="mid">${f.dur}</div><b>${f.b}</b></div><div class="row between small mute"><span>${f.fa}</span><span>${f.fb}</span></div><div class="tiny mute" style="margin-top:6px">${f.note}</div></div>`).join('')}
  <h2>Day ${pd+1}・${esc(DAYS[pd].title)}<small>${dlabel(pd)}</small></h2>
  <div class="card">${it.slice(0,5).map((x,k)=>`<div class="pv"><span class="num">${k+1}</span><div style="flex:1"><div class="tiny mute">${tt(x)}${x.e?'–'+x.e:''}${x.tl?' '+x.tl:''}</div><div class="nm">${esc(x.n)}</div></div>${navBtn(x)}</div>`).join('')}
  <button class="linkbtn" data-act="gday" data-i="${pd}">看 Day ${pd+1} 全部行程 →</button></div>
  <div class="tiles"><div class="tile"><b>${lc.lo}～${lc.hi}°C</b><span class="small mute">${esc(lc.n)}・1 月平均（約）</span></div><div class="tile"><b>${sr}</b><span class="small mute">${dlabel(pd)} 日出・${ss} 日落</span></div></div>`}

function itemCard(x,opts={}){
  const ty=TY[x.ty],op=U.open['m'+x.id];
  const hasMore=(x.more&&x.more.length)||(x.links&&x.links.length);
  return `<div class="card item">${opts.meal?`<div class="meal">${esc(x.meal||'')}・${x.t||'時間待定'}</div>`:''}<div class="row between" style="align-items:flex-start"><div><div class="nm">${esc(x.n)}</div>${x.jp&&x.jp!==x.n?`<div class="jp">${esc(x.jp)}</div>`:''}</div>${opts.meal?stPill(x.id):''}</div>
  <div class="tags">${opts.meal?'':`<span class="pill p-type">${ic(ty[1])}${ty[0]}</span>${(x.ty==='other'||x.ty==='move')&&st(x.id)==='none'?'':stPill(x.id)}`}${x.e?`<span class="pill p-none">${x.t}–${x.e}</span>`:''}</div>
  ${x.note?`<div class="note">${esc(x.note)}</div>`:''}
  ${hasMore?`<button class="more" data-act="tog" data-k="m${x.id}">更多資訊${ic(op?'down':'right')}</button>${op?`<div class="more-box">${(x.more||[]).map(m=>`<p>${esc(m)}</p>`).join('')}${(x.links||[]).map(l=>`<p><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)} ↗</a></p>`).join('')}</div>`:''}`:''}
  <div class="acts">${x.park?`<a class="btn soft sm" href="${esc(x.park)}" target="_blank" rel="noopener">${ic('parking')}停車場</a>`:''}${navBtn(x)}${opts.meal?`<a class="btn out sm" href="${esc(gq('レストラン '+(x.jp||x.n)))}" target="_blank" rel="noopener">${ic('search')}附近還有什麼</a>`:`<button class="btn out sm" data-act="addexp" data-day="${x.day}" data-name="${esc(x.n)}" data-ty="${x.ty}">${ic('receipt')}記一筆</button>`}</div></div>`}

function plan(){
  const i=U.day,d=DAYS[i],[sr,ss]=sun(i),td=dayTodo(i),spend=S.exp.filter(e=>e.day===i),sum=spend.reduce((a,e)=>a+toT(e),0),lg=d.stay&&LODGE[d.stay];
  return `<h1>行程</h1><p class="lead">綠色按鈕直接打開 Google Maps；有「停車場」的，開車導航到停車場最方便。</p>
  <div class="tabs" id="tabs">${DAYS.map((x,k)=>`<button class="tab ${k===i?'on':''}" data-act="day" data-i="${k}"><b>Day ${k+1}</b><span>1/${x.d}</span></button>`).join('')}</div>
  <div class="card sum"><div class="kk"><span class="dot" style="background:${DCOL[i]}"></span>DAY ${i+1}・${dlabel(i)}</div><div class="ti">${esc(d.title)}</div><div class="small mute">${esc(LOC[d.loc].n)}・日出 ${sr}・日落 ${ss}</div>
  <div style="margin:10px 0">${td?`<span class="pill p-todo">還有 ${td} 項沒訂</span>`:`<span class="pill p-ok">${ic('check')}訂位、門票都處理好了</span>`}</div>
  <div class="sline"><div><div class="b">${lg?'今晚住 '+esc(lg.n):'今天回台灣'}</div><div class="tiny mute">${lg?esc(lg.dates):'14:30 抵達桃園'}</div></div>${lg?navBtn({map:lg.map,jp:lg.jp,n:lg.n}):''}</div>
  <button class="sline" style="width:100%;text-align:left" data-act="${spend.length?'gledger':'addexp'}" data-day="${i}"><div class="row"><span class="ico">${ic('receipt')}</span><div><div class="b">當日消費</div><div class="tiny mute">${spend.length?spend.length+' 筆・≈ '+yen(spend.reduce((a,e)=>a+toJ(e),0)):'還沒記帳'}</div></div></div><span class="b" style="color:var(--blued)">${spend.length?nt(sum)+' ›':'＋記一筆'}</span></button></div>
  <div class="tl">${dayItems(i).map(x=>`<div class="ti-row"><div class="ti-time">${x.tx||x.t||'待定'}${x.e?`<small>–${x.e}</small>`:''}${x.tl?`<small>${x.tl}</small>`:''}</div>${itemCard(x)}</div>`).join('')}</div>`}

function settle(){
  const bal={};S.members.forEach(m=>bal[m.id]=0);
  S.exp.forEach(e=>{const v=toT(e),sp=(e.split&&e.split.length?e.split:S.members.map(m=>m.id)).filter(id=>id in bal);if(e.payer in bal)bal[e.payer]+=v;sp.forEach(id=>bal[id]-=v/(sp.length||1))});
  const cr=[],db=[];Object.entries(bal).forEach(([k,v])=>{if(v>0.5)cr.push([k,v]);else if(v<-0.5)db.push([k,-v])});
  cr.sort((a,b)=>b[1]-a[1]);db.sort((a,b)=>b[1]-a[1]);const out=[];let a=0,b=0;
  while(a<db.length&&b<cr.length){const x=Math.min(db[a][1],cr[b][1]);out.push([db[a][0],cr[b][0],x]);db[a][1]-=x;cr[b][1]-=x;if(db[a][1]<0.5)a++;if(cr[b][1]<0.5)b++}
  return out}
function expRow(e){const c=CATS.find(c=>c[0]===e.cat)||CATS[10],sp=e.split&&e.split.length&&e.split.length<S.members.length?'只算 '+e.split.map(mname).join('、'):'大家均分';
  return `<button class="exp" data-act="editexp" data-id="${e.id}"><span class="ico">${ic(c[1])}</span><div><div class="b">${esc(e.name||e.cat)}</div><div class="tiny mute">${esc(mname(e.payer))} 付・${esc(sp)}・${e.m==='cash'?'現金':e.m==='ic'?'IC 卡':'刷卡'}</div></div><div class="amt"><b>${e.cur==='JPY'?yen(e.amt):nt(e.amt)}</b><span class="tiny mute">≈ ${e.cur==='JPY'?nt(toT(e)):yen(toJ(e))}</span></div></button>`}
function ledger(){
  const tot=S.exp.reduce((a,e)=>a+toT(e),0),totJ=S.exp.reduce((a,e)=>a+toJ(e),0),paid={};S.members.forEach(m=>paid[m.id]=0);S.exp.forEach(e=>{if(e.payer in paid)paid[e.payer]+=toT(e)});
  const tr=settle(),groups=[['pre','行前花費','機票、住宿這些先付的']].concat(DAYS.map((d,i)=>[i,`Day ${i+1}・1/${d.d}`,d.title]));
  return `<h1>記帳</h1><p class="lead">記一筆會自動換算台幣；點一筆可以修改或刪除。匯率用首頁的設定。</p>
  <div class="total"><div class="small" style="opacity:.9">整趟總花費</div><div class="big">${nt(tot)}</div><div class="small" style="opacity:.9">≈ ${yen(totJ)}・${S.exp.length} 筆</div>
  <div class="paid">${S.members.map(m=>`<div><span class="tiny">${esc(m.n)} 付了</span><b>${nt(paid[m.id])}</b></div>`).join('')}</div>
  ${tr.length?tr.map(([f,t,v])=>`<div class="settle">${ic('swap')}${esc(mname(f))} 要給 ${esc(mname(t))} <span style="margin-left:auto">${nt(v)}</span></div>`).join(''):`<div class="settle">${ic('check')}目前大家都打平了</div>`}</div>
  ${syncHTML()}
  ${groups.map(([k,t,s])=>{const L=S.exp.filter(e=>e.day===k).sort((a,b)=>a.ts-b.ts),sm=L.reduce((a,e)=>a+toT(e),0);
    return `<div class="ghd"><div class="l">${k==='pre'?`<span class="dot" style="background:var(--mute)"></span>`:`<span class="dot" style="background:${DCOL[k]}"></span>`}${esc(t)} <small>${esc(s)}</small></div><span>${L.length?nt(sm):''}</span></div>
    ${L.length?`<div class="card" style="padding:4px 12px">${L.map(expRow).join('')}</div>`:''}<button class="addline" data-act="addexp" data-day="${k}">＋ 記一筆</button>`}).join('')}
  <button class="btn fab" data-act="addexp" data-day="${nowDay()<0?'pre':nowDay()}">${ic('plus')}記一筆</button>`}

function food(){
  const F=ITEMS.filter(x=>x.ty==='food'),todo=F.filter(x=>st(x.id)==='todo'),op=U.open.bn;
  return `<h1>吃</h1><p class="lead">點餐廳旁的狀態標籤，可以改成已訂位、不用訂。吃不到就看備案，或按「附近還有什麼」。</p>
  ${todo.length?`<div class="banner todo"><span class="num" style="background:var(--card);color:var(--rose)">${todo.length}</span><div style="flex:1"><button class="row between" style="width:100%;text-align:left" data-act="tog" data-k="bn"><span><span class="ttl">間餐廳還沒訂位</span><br><span class="tiny">點開看是哪幾間；訂好後改成「已訂位」，旅伴也會看到</span></span>${ic(op?'down':'right')}</button>${op?`<div class="bn-list">${todo.map(x=>`<button data-act="stsheet" data-id="${x.id}"><span>Day ${x.day+1}・${esc(x.n)}</span>${stPill(x.id,false)}</button>`).join('')}</div>`:''}</div></div>`:`<div class="banner ok">${ic('check')}<div><div class="ttl">該訂的位子都訂好了</div><div class="tiny">狀態會在旅伴的手機同步</div></div></div>`}
  ${DAYS.map((d,i)=>{const L=F.filter(x=>x.day===i);return L.length?`<div class="ghd"><div class="l"><span class="dot" style="background:${DCOL[i]}"></span>Day ${i+1}・${dlabel(i)} <small>${esc(d.title)}</small></div></div>${L.map(x=>itemCard(x,{meal:1})).join('')}`:''}).join('')}`}

function acc(k,icon,t,s,body,right=''){const o=U.open[k];return `<div class="card acc ${o?'open':''}"><button class="acc-h" data-act="tog" data-k="${k}" aria-expanded="${!!o}"><span class="badge">${ic(icon)}</span><div><div class="tt">${t}</div><div class="tiny mute">${s}</div></div>${right}${ic('down','chev')}</button>${o?`<div class="acc-b">${body}</div>`:''}</div>`}
function info(){
  const pk=S.pack.filter(p=>p.l!=='pre'),pkd=pk.filter(p=>p.d).length,pre=S.pack.filter(p=>p.l==='pre'),pred=pre.filter(p=>!p.d).length;
  const todoAll=ITEMS.filter(x=>st(x.id)==='todo');
  const wx=DAYS.map((d,i)=>{const l=LOC[d.loc],[sr]=sun(i);return `<div><b>1/${d.d}</b>${ic(l.wx)}<b>${l.lo}～${l.hi}°</b><span class="mute">${esc(l.n.split('・')[0])}</span><br><span class="mute">日出 ${sr}</span></div>`}).join('');
  const lodges=Object.values(LODGE).map(l=>`<div class="kv"><div><div class="b">${esc(l.n)}</div><div class="tiny mute">${esc(l.dates)}・${esc(l.ci)}</div></div>${navBtn({map:l.map,jp:l.jp,n:l.n})}</div>`).join('');
  return `<h1>資訊</h1><p class="lead">天氣、住宿、交通、緊急電話，點開來看。</p>
  <button class="card acc" style="width:100%" data-act="go" data-r="pack"><div class="acc-h"><span class="badge">${ic('list')}</span><div><div class="tt">打包清單</div><div class="tiny mute">每人各自的行李、出發前要辦的事</div></div><span class="count">${pkd}/${pk.length}</span>${ic('right')}</div></button>
  ${acc('wx','snow','天氣','1 月平均氣溫（約）・日出時間',`<div class="wx">${wx}</div><p class="tiny mute">出發前兩週左右再看即時預報。奧飛驒、白川鄉一月大雪是常態，雪鞋、暖暖包要帶。</p><a class="btn out sm" href="https://tenki.jp/" target="_blank" rel="noopener">tenki.jp 預報 ↗</a> <a class="btn out sm" href="https://www.jma.go.jp/bosai/forecast/" target="_blank" rel="noopener">日本氣象廳 ↗</a>`)}
  ${acc('bk','ticket','訂位、買票',todoAll.length?`還有 ${todoAll.length} 項沒處理`:'全部處理好了',todoAll.length?todoAll.map(x=>`<div class="kv"><span>Day ${x.day+1}・${esc(x.n)}</span>${stPill(x.id)}</div>`).join(''):'<p>全部都訂好了。</p>')}
  ${acc('lg','bed','住宿','3 間・點導航直接開 Google Maps',lodges+`<p class="tiny mute">界 奧飛驒地址：岐阜県高山市奥飛騨温泉郷平湯138。</p>`)}
  ${acc('car','car','租車','Toyota・高山段＋常滑段',`<div class="kv"><span>高山段：1/19 13:00 取車 → 1/20 早上還車</span><b class="nowrap">約 ¥115XX</b></div><div class="kv"><span>常滑段：1/22 09:00 取車 → 18:00 還車</span><b class="nowrap">約 ¥7,590</b></div><h4>開車要帶</h4><p>在日本開車要帶<b>台灣駕照正本＋監理站核發的日文譯本</b>；國際駕照在日本不適用。打包清單寫的是「駕照+國際駕照」，記得改帶日文譯本。</p><h4>還沒處理</h4><ul><li>加油站分布</li></ul><a class="btn out sm" href="https://rent.toyota.co.jp/" target="_blank" rel="noopener">Toyota 租車官網 ↗</a>`)}
  ${acc('tr','train','交通與管制','白川鄉點燈・平湯溫泉',`<h4>白川鄉</h4><ul><li>點燈日（預計週日）15:00 起管制，沒預約的車不能進村，17:00 前要撤離。</li><li>非點燈日白天可自駕到せせらぎ公園停車場，不用預約。</li><li>合掌屋核心區九成以上全年禁止外來車輛。</li></ul><h4>高山 → 平湯溫泉</h4><p>冬季路況、交通 Q&A：</p><a class="btn out sm" href="https://www.hirayuonsen.or.jp/qa.php" target="_blank" rel="noopener">平湯溫泉 Q&A ↗</a> <a class="btn out sm" href="https://okuhida.or.jp/" target="_blank" rel="noopener">奧飛驒觀光協會 ↗</a><h4>還沒處理</h4><ul><li>第一天的新幹線及前往星野飯店的交通</li><li>名古屋住處到吉卜力的高速巴士預約</li></ul>`)}
  ${acc('pay','card','付款與分帳','刷卡為主・用記帳頁分帳',`<ul><li>吉卜力訂票：聽說用 JCB 比較容易刷過。</li><li>退稅新制款項可以選退回信用卡（最推薦）、電子錢包或日幣現金。</li><li>這個 APP 的「記帳」會算出誰要給誰多少。</li></ul>`)}
  ${acc('sun','sunrise','日出日落','每天依住宿地點計算',DAYS.map((d,i)=>{const[a,b]=sun(i);return `<div class="kv"><span>Day ${i+1}・${dlabel(i)}・${esc(LOC[d.loc].n)}</span><span class="nowrap">${a} / ${b}</span></div>`}).join(''))}
  ${acc('warn','warn','要注意的事',`出發前 ${pred} 件・旅途中 5 件`,`<h4>出發前還沒做</h4><ul>${pre.filter(p=>!p.d).map(p=>`<li>${esc(p.t)}</li>`).join('')||'<li>全部完成了</li>'}</ul><h4>旅途中</h4><ul><li>開車要帶台灣駕照正本＋日文譯本。</li><li>白川鄉 16:00 前進停車場；核心區不能開車進去。</li><li>吉卜力要 Premium Pass 才能逛內部。</li><li>1/23 回程：提早 3–4 小時到機場辦退稅；Airbnb 11:00 退房，要早點出門。</li><li>液體退稅品托運前，要主動告知地勤。</li></ul>`)}
  ${acc('tax','tax','退稅新制','先付含稅價，機場再退',`<ol><li><b>市區購物：</b>先付含稅價，店員掃護照上傳紀錄；紙本發票還是留著。</li><li><b>機場報到：</b>提早 3–4 小時到。行李箱有要退稅的液體（B 商品），掛行李前主動告訴地勤，讓海關開箱確認或貼標籤。</li><li><b>過海關：</b>名牌包、電器等 A 商品隨身帶著，海關會抽查。</li><li><b>自動退稅機：</b>掃護照，選退回信用卡、電子錢包或領日幣。</li></ol><a class="btn out sm" href="https://www.youtube.com/watch?v=gSD6NYuZOVY" target="_blank" rel="noopener">退稅新制影片 ↗</a>`)}
  ${acc('sos','phone','緊急聯絡','報警、救護、駐日辦事處',`<div class="kv"><span>警察</span><b>110</b></div><div class="kv"><span>救護車・消防</span><b>119</b></div><div class="kv"><span>Japan Visitor Hotline（24 小時，可說中文）</span><b class="nowrap">050-3816-2787</b></div><div class="kv"><span>台北駐大阪經濟文化辦事處（轄區含愛知、岐阜）</span><b class="nowrap">06-6227-8623</b></div><div class="kv"><span>外交部旅外急難救助（台灣境內撥打）</span><b class="nowrap">0800-085-095</b></div><p class="tiny mute">有些手機在這個頁面按不了電話連結，直接照號碼撥。</p>`)}
  ${acc('set','gear','旅伴與設定','名字、匯率、預覽旅程中的首頁',`<h4>旅伴（記帳用）</h4>${S.members.map(m=>`<div class="mem"><input data-mem="${m.id}" value="${esc(m.n)}" aria-label="旅伴名字">${S.members.length>1?`<button class="ib" data-act="delmem" data-id="${m.id}" aria-label="移除">${ic('x')}</button>`:''}</div>`).join('')}<button class="btn out sm" data-act="addmem">${ic('plus')}加一位旅伴</button>
  <h4>預覽旅程中的首頁</h4><div class="chips">${[-1,0,1,2,3,4,5,6,7].map(k=>`<button class="chip ${U.preview===k?'on':''}" data-act="preview" data-i="${k}">${k<0?'關閉':'Day '+(k+1)}</button>`).join('')}</div>
  <h4>同步</h4>${syncHTML()}${MODE==='cloud'?`<p class="tiny mute">旅行代碼：<b>${esc(TRIP)}</b>。記帳、打包清單、訂位狀態、旅伴名字、匯率都存在 Firebase，打開邀請連結的旅伴會即時同步。</p><div class="acts"><button class="btn pri sm" data-act="copyinv">${ic('link')}複製邀請連結</button><button class="btn out sm" data-act="leavetrip">${U.leave?'再按一次離開':'換一個旅行代碼'}</button></div><p class="tiny mute" style="word-break:break-all">${esc(inviteLink())}</p>`:`<p class="tiny mute">${window.FIREBASE_CONFIG?'還沒加入旅行。':'還沒設定 Firebase（見 README），目前資料只存在這支手機。'}</p>${window.FIREBASE_CONFIG?`<button class="btn pri sm" data-act="go" data-r="join">加入或建立旅行</button>`:''}`}<h4>資料來源</h4><p class="tiny mute">行程資料來自 Notion「2027 名古屋冬日大縱走」。</p><a class="btn out sm" href="https://app.notion.com/p/dacfc322965f835d8a7201d5dff51586" target="_blank" rel="noopener">打開 Notion 行程 ↗</a>`)}`}

function pack(){
  const tabs=S.members.map(m=>['m:'+m.id,m.n,'個人']).concat([['pre','出發前','待辦']]);
  const cur=tabs.find(t=>t[0]===U.pk)?U.pk:tabs[0][0];U.pk=cur;const _c=0,L=S.pack.filter(p=>p.l===cur).sort((a,b)=>(a.o||0)-(b.o||0)),done=L.filter(p=>p.d).length;
  const cats=[...new Set(L.map(p=>p.c))],allCats=cur==='pre'?['待辦事項']:[...new Set(Object.keys(PACK).concat(cats))];
  if(!allCats.includes(U.pc))U.pc=allCats[0];
  return `<button class="back" data-act="go" data-r="info">${ic('left')}資訊</button><h1>清單</h1>${syncHTML()}
  <div class="seg">${tabs.map(t=>{const l=S.pack.filter(p=>p.l===t[0]);return `<button class="${t[0]===cur?'on':''}" data-act="pk" data-k="${esc(t[0])}">${esc(t[1])}<span>${l.filter(p=>p.d).length}/${l.length}</span></button>`}).join('')}</div>
  <div class="row" style="margin:14px 2px"><span class="small mute nowrap">已完成 ${done} / ${L.length}</span><div class="bar"><i style="width:${L.length?done/L.length*100:0}%"></i></div></div>
  ${cats.length?cats.map(c=>{const I=L.filter(p=>p.c===c),col=U.col[cur+c];return `<div class="card"><button class="pk-h" data-act="col" data-k="${esc(cur+c)}">${esc(c)} <span class="n">${I.filter(p=>p.d).length}/${I.length}</span><span style="margin-left:auto" class="mute">${ic(col?'right':'down')}</span></button>${col?'':I.map(p=>`<div class="pk ${p.d?'done':''}"><input type="checkbox" data-act="pkchk" data-id="${p.id}" ${p.d?'checked':''} aria-label="${esc(p.t)}"><div class="tx">${U.edit===p.id?`<input data-pkedit="${p.id}" value="${esc(p.t)}">`:esc(p.t)}</div><button class="ib" data-act="pkedit" data-id="${p.id}" aria-label="修改">${ic(U.edit===p.id?'check':'edit')}</button><button class="ib" data-act="pkdel" data-id="${p.id}" aria-label="刪除">${ic('x')}</button></div>`).join('')}</div>`}).join(''):`<div class="card empty">這份清單還是空的，從下面加第一項。</div>`}
  ${cur==='pre'?'':`<div class="lbl">新增到哪個分類</div><div class="chips scroll">${allCats.map(c=>`<button class="chip ${U.pc===c?'on':''}" data-act="pc" data-k="${esc(c)}">${esc(c)}</button>`).join('')}</div>`}
  <form class="addrow" data-form="pkadd"><input id="pknew" placeholder="新增一項…" aria-label="新增項目"><button class="btn dark">加入</button></form>`}

/* ---------- sheets ---------- */
function openSheet(type,arg){SHEET={type,arg};paintSheet()}
function closeSheet(){SHEET=null;D=null;paintSheet()}
function paintSheet(){const w=document.getElementById('sheetwrap');if(!SHEET){w.innerHTML='';w.dataset.t='';return}
  let b='';const {type,arg}=SHEET;
  if(type==='st'){const x=ITEMS.find(i=>i.id===arg);b=`<h3>${esc(x.n)}</h3><p class="small mute" style="margin:0">點一下換狀態，旅伴的手機會同步。</p><div class="opt">${Object.entries(ST).map(([k,v])=>`<button class="${st(arg)===k?'on':''}" data-act="setst" data-id="${arg}" data-v="${k}"><span class="radio"></span><span><b>${v[0]}</b><small>${v[1]}</small></span></button>`).join('')}</div>`}
  if(type==='driver'){const x=ITEMS.find(i=>i.id===arg);b=`<div class="driver"><div class="small mute">請給司機看</div><div class="big">${esc(x.addr||x.jp||x.n).replace(/\n/g,'<br>')}</div><div class="b" style="font-size:20px">までお願いします</div><p class="small mute">${esc(x.n)}</p><button class="btn dark" data-act="close">關閉</button></div>`}
  if(type==='exp'){const picks=D.day==='pre'?PRE_PICK:dayItems(D.day).map(x=>x.n);
    b=`<h3>${D.id?'修改這筆':'記一筆'}<button data-act="close">取消</button></h3>
    <div class="lbl">哪一天</div><div class="chips scroll">${['pre',0,1,2,3,4,5,6,7].map(k=>`<button class="chip ${D.day===k?'on':''}" data-act="dday" data-k="${k}">${k==='pre'?'行前':'Day '+(k+1)}</button>`).join('')}</div>
    <div class="lbl">從這天的行程挑</div><div class="chips">${picks.map(n=>`<button class="chip ${D.name===n?'on':''}" data-act="dname" data-k="${esc(n)}">${esc(n)}</button>`).join('')}</div>
    <div class="lbl">款項與金額</div><label class="field"><span>款項</span><input id="dn" value="${esc(D.name)}" placeholder="例如：晚餐、伴手禮"></label>
    <div class="field" style="margin-top:8px"><span>金額</span><input id="da" inputmode="decimal" value="${D.amt||''}" placeholder="0"><button class="cur" data-act="dcur">${D.cur==='JPY'?'¥ 日圓':'NT$ 台幣'}${ic('swap')}</button></div>
    <div class="tiny mute" id="dconv" style="margin:6px 4px">${convLine()}</div>
    <div class="lbl">類別</div><div class="chips">${CATS.map(c=>`<button class="chip ${D.cat===c[0]?'on':''}" data-act="dcat" data-k="${c[0]}">${ic(c[1])}${c[0]}</button>`).join('')}</div>
    <div class="lbl">誰付的</div><div class="chips">${S.members.map(m=>`<button class="chip ${D.payer===m.id?'on':''}" data-act="dpay" data-k="${m.id}">${esc(m.n)}</button>`).join('')}</div>
    <div class="lbl">分給誰（預設大家均分）</div><div class="chips">${S.members.map(m=>`<button class="chip ${D.split.includes(m.id)?'on':''}" data-act="dsplit" data-k="${m.id}">${D.split.includes(m.id)?ic('check'):''}${esc(m.n)}</button>`).join('')}</div>
    <div class="lbl">付款方式</div><div class="chips">${[['card','刷卡'],['cash','現金'],['ic','IC 卡']].map(([k,v])=>`<button class="chip ${D.m===k?'on':''}" data-act="dm" data-k="${k}">${v}</button>`).join('')}</div>
    <div class="row" style="margin-top:20px">${D.id?`<button class="btn out" data-act="ddel" style="color:var(--rose)">${D.confirm?'再按一次刪除':'刪除'}</button>`:''}<button class="btn dark" style="flex:1" data-act="dsave">記好了</button></div><p class="tiny mute" id="derr" style="color:var(--rose)"></p>`}
  /* 同一張單子重畫時：不重播滑入動畫、保留捲動位置 */
  const old=w.querySelector('.sheet'),same=old&&w.dataset.t===type,top=same?old.scrollTop:0;
  w.dataset.t=type;
  w.innerHTML=`<div class="scrim${same?' still':''}" data-act="close"></div><div class="sheet${same?' still':''}" role="dialog" aria-modal="true"><div class="grab"></div>${b}</div>`;
  if(same){const n=w.querySelector('.sheet');n.scrollTop=top;requestAnimationFrame(()=>{n.scrollTop=top})}}
function convLine(){const a=parseFloat(D.amt)||0;return a?(D.cur==='JPY'?'≈ '+nt(a*S.rate.r):'≈ '+yen(a/S.rate.r))+`（¥1,000 = NT$${(S.rate.r*1000).toFixed(1)}）`:`¥1,000 = NT$${(S.rate.r*1000).toFixed(1)}（用首頁的匯率）`}
function newExp(day,name,ty){const cat={food:'餐飲',stay:'住宿',spot:'門票',move:'交通'}[ty]||'餐飲';D={day,name:name||'',amt:'',cur:'JPY',cat,payer:S.members[0].id,split:S.members.map(m=>m.id),m:'card'};openSheet('exp')}

/* ---------- render ---------- */
const NAV=[['home','首頁','home'],['plan','行程','route'],['ledger','記帳','receipt'],['food','吃','food'],['info','資訊','info']];
function render(){const y0=window.scrollY,root=document.getElementById('root');
  /* 先把高度撐住，換內容時頁面不會因為暫時變短而跳回頂端 */
  root.style.minHeight=root.offsetHeight+'px';
  const r=U.route,pg={home,plan,ledger,food,info,pack,join}[r]||home;
  document.getElementById('root').innerHTML=pg()+(r==='join'?'':`<nav class="bn" aria-label="主選單">${NAV.map(([k,t,i])=>`<button class="${r===k||(r==='pack'&&k==='info')?'on':''}" data-act="go" data-r="${k}" aria-label="${t}"><span class="bub">${ic(i)}</span>${t}</button>`).join('')}</nav>`);
  if(r==='home')fxCalc('j');
  if(r==='plan'){const t=document.querySelector('.tab.on'),bx=document.getElementById('tabs');if(t&&bx)bx.scrollLeft=t.offsetLeft-bx.clientWidth/2+t.offsetWidth/2}
  const keep=()=>{if(Math.abs(window.scrollY-y0)>2)window.scrollTo(0,y0)};keep();
  if(document.activeElement&&document.activeElement!==document.body&&!root.contains(document.activeElement)&&!document.getElementById('sheetwrap').contains(document.activeElement))document.activeElement.blur();
  requestAnimationFrame(()=>{root.style.minHeight='';keep()});
  saveUI()}
function go(r){U.route=r;try{history.replaceState(null,'','#'+r)}catch(e){}render();requestAnimationFrame(()=>scrollTo(0,0))}
function toast(t){const n=document.createElement('div');n.className='toast';n.textContent=t;document.body.appendChild(n);setTimeout(()=>n.remove(),1800)}
function fxCalc(from){const j=document.getElementById('fxj'),t=document.getElementById('fxt');if(!j)return;
  if(from==='j'){const v=parseFloat(j.value.replace(/,/g,''));t.value=isNaN(v)?'':Math.round(v*S.rate.r).toLocaleString('en-US')}
  else{const v=parseFloat(t.value.replace(/,/g,''));j.value=isNaN(v)?'':Math.round(v/S.rate.r).toLocaleString('en-US')}
  U.fxj=j.value;U.fxt=t.value}

document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act,id=el.dataset.id;
  if(el.tagName==='INPUT'&&el.type==='checkbox'){} else if(el.tagName!=='A')e.preventDefault();
  switch(a){
  case 'go':go(el.dataset.r);break;
  case 'gday':U.day=+el.dataset.i;go('plan');break;
  case 'day':U.day=+el.dataset.i;render();break;
  case 'gledger':go('ledger');break;
  case 'tog':U.open[el.dataset.k]=!U.open[el.dataset.k];render();break;
  case 'auto':S.rate.auto=el.checked;W.meta();break;
  case 'fxswap':U.fxj='';U.fxt='';render();document.getElementById('fxj').focus();break;
  case 'stsheet':openSheet('st',id);break;
  case 'setst':{const v=el.dataset.v;closeSheet();W.st(id,v);break}
  case 'driver':openSheet('driver',id);break;
  case 'close':closeSheet();break;
  case 'addexp':{const d=el.dataset.day;newExp(d==='pre'?'pre':+d,el.dataset.name,el.dataset.ty);break}
  case 'editexp':{const x=S.exp.find(x=>x.id===id);if(!x)break;D=JSON.parse(JSON.stringify(x));D.split=D.split&&D.split.length?D.split:S.members.map(m=>m.id);openSheet('exp');break}
  case 'dday':D.day=el.dataset.k==='pre'?'pre':+el.dataset.k;paintSheet();break;
  case 'dname':D.name=el.dataset.k;{const it=ITEMS.find(x=>x.n===D.name);if(it)D.cat={food:'餐飲',stay:'住宿',spot:'門票',move:'交通'}[it.ty]||D.cat;else D.cat=({機票:'交通',住宿:'住宿',租車:'交通',吉卜力門票:'門票',雪券:'滑雪',滑雪教練:'滑雪'})[D.name]||'其他'}paintSheet();break;
  case 'dcur':D.cur=D.cur==='JPY'?'TWD':'JPY';paintSheet();break;
  case 'dcat':D.cat=el.dataset.k;paintSheet();break;
  case 'dpay':D.payer=el.dataset.k;paintSheet();break;
  case 'dsplit':{const k=el.dataset.k,i=D.split.indexOf(k);if(i>=0){if(D.split.length>1)D.split.splice(i,1)}else D.split.push(k);paintSheet();break}
  case 'dm':D.m=el.dataset.k;paintSheet();break;
  case 'dsave':{const a=parseFloat(String(D.amt).replace(/,/g,''));if(!(a>0)){document.getElementById('derr').textContent='請輸入金額';break}
    const rec={id:D.id||uid(),day:D.day,name:(D.name||'').trim()||D.cat,amt:a,cur:D.cur,cat:D.cat,payer:D.payer,split:D.split.length===S.members.length?[]:D.split.slice(),m:D.m,ts:D.ts||Date.now()};
    closeSheet();W.exp(rec);toast('記好了');break}
  case 'ddel':if(!D.confirm){D.confirm=1;paintSheet();break}{const did=D.id;closeSheet();W.delExp(did);toast('已刪除')}break;
  case 'pk':U.pk=el.dataset.k;U.edit=null;render();break;
  case 'pc':U.pc=el.dataset.k;render();break;
  case 'col':U.col[el.dataset.k]=!U.col[el.dataset.k];render();break;
  case 'pkchk':{const p=S.pack.find(p=>p.id===id);if(p)W.pack([{...p,d:el.checked?1:0}]);break}
  case 'pkedit':if(U.edit===id){const inp=document.querySelector(`[data-pkedit="${id}"]`),p=S.pack.find(p=>p.id===id);U.edit=null;if(p&&inp&&inp.value.trim())W.pack([{...p,t:inp.value.trim()}]);else render()}else{U.edit=id;render();const n=document.querySelector(`[data-pkedit="${id}"]`);if(n)n.focus()}break;
  case 'pkdel':W.delPack([id]);break;
  case 'addmem':{const m={id:'m'+uid(),n:'旅伴 '+(S.members.length+1)};S.members.push(m);W.meta();W.pack(personalPack(m.id).map((p,i)=>({...p,o:Date.now()+i})));toast('已加入，並幫他建好個人打包清單');break}
  case 'delmem':{if(S.exp.some(x=>x.payer===id||(x.split||[]).includes(id))){toast('這位旅伴有記帳紀錄，先改名就好');break}S.members=S.members.filter(m=>m.id!==id);W.delPack(S.pack.filter(p=>p.l==='m:'+id).map(p=>p.id));W.meta();break}
  case 'newtrip':{const c=newCode();try{localStorage.setItem(TK,c)}catch(err){}location.reload();break}
  case 'copyinv':navigator.clipboard.writeText(inviteLink()).then(()=>toast('邀請連結已複製，傳給旅伴就好'),()=>toast('無法複製，請手動複製下面的連結'));break;
  case 'leavetrip':if(!U.leave){U.leave=1;render();break}U.leave=0;try{localStorage.removeItem(TK)}catch(err){}location.reload();break;
  case 'preview':U.preview=+el.dataset.i;render();toast(U.preview<0?'已回到出發前首頁':'首頁改成 Day '+(U.preview+1)+' 的樣子');break;
  }});
document.addEventListener('input',e=>{const t=e.target;
  if(t.id==='fxj')fxCalc('j');else if(t.id==='fxt')fxCalc('t');
  else if(t.id==='dn')D.name=t.value;
  else if(t.id==='da'){D.amt=t.value;document.getElementById('dconv').textContent=convLine()}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='rate'){const v=parseFloat(t.value);if(v>50&&v<500){S.rate.r=v/1000;S.rate.auto=false;const n=new Date();S.rate.date=`${n.getFullYear()}/${n.getMonth()+1}/${n.getDate()}`;S.rate.src='手動';W.meta()}else{t.value=(S.rate.r*1000).toFixed(1);toast('匯率看起來不對，請輸入 1,000 日圓換多少台幣')}}
  if(t.dataset.mem){const m=S.members.find(m=>m.id===t.dataset.mem);if(m&&t.value.trim()){m.n=t.value.trim().slice(0,12);W.meta()}}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.form==='join'){const c=document.getElementById('tripcode').value.trim();if(!validTrip(c)){toast('代碼至少 12 個英數字');return}try{localStorage.setItem(TK,c)}catch(err){}location.reload();return}if(e.target.dataset.form==='pkadd'){const i=document.getElementById('pknew'),v=i.value.trim();if(!v)return;const cur=U.pk||'s';W.pack([{id:uid(),l:cur,c:cur==='pre'?'待辦事項':(U.pc||'隨身物品'),t:v,d:0,o:Date.now()}]);const n=document.getElementById('pknew');if(n)n.focus()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&SHEET)closeSheet();if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.pkedit){e.preventDefault();document.querySelector(`[data-act="pkedit"][data-id="${e.target.dataset.pkedit}"]`).click()}});
addEventListener('hashchange',()=>{const r=location.hash.slice(1);if(r&&r!==U.route&&['home','plan','ledger','food','info','pack'].includes(r)){U.route=r;render()}});
addEventListener('scroll',()=>{clearTimeout(window.__st);window.__st=setTimeout(saveUI,200)},{passive:true});
setInterval(()=>{if(U.route==='home'&&!SHEET&&!(document.activeElement&&document.activeElement.tagName==='INPUT'))render()},30000);

render();
if(U.y)requestAnimationFrame(()=>scrollTo(0,U.y));
initCloud();
/* 從背景切回來時檢查有沒有新版，有就自動重新載入 */
async function checkUpdate(){try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});const {v}=await r.json();if(window.APP_VERSION&&v&&v!==window.APP_VERSION&&!SHEET){toast('有新版本，更新中…');setTimeout(()=>location.reload(),600)}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate()});
setInterval(checkUpdate,10*60*1000);
}
