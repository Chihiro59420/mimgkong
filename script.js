(() => {
  const navigation = document.querySelector(".site-nav");
  if (!navigation) return;

  const toggle = navigation.querySelector(".site-nav__toggle");
  if (!toggle) return;

  const list = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!list) return;

  const links = list.querySelectorAll(".site-nav__link");
  const desktop = window.matchMedia("(min-width: 769px)");

  function pageName(url) {
    const fileName = url.pathname.split("/").pop() || "index.html";
    try {
      return decodeURIComponent(fileName);
    } catch (error) {
      if (!(error instanceof URIError)) throw error;
      return fileName;
    }
  }

  function initializeActiveLink() {
    const currentPage = pageName(window.location);
    const activeLink = Array.from(links).find((link) => pageName(new URL(link.href)) === currentPage);
    if (!activeLink) return;


    links.forEach((link) => {
      const isCurrentPage = link === activeLink;
      link.classList.toggle("active", isCurrentPage);
      link.classList.toggle("is-active", isCurrentPage);

      if (isCurrentPage) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function setMenuOpen(open) {
    list.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
  }

  function closeMenu({ restoreFocus = false } = {}) {
    if (!isOpen()) return;

    if (restoreFocus || list.contains(document.activeElement)) {
      toggle.focus();
    }
    setMenuOpen(false);
  }

  function syncMenuToViewport() {
    if (desktop.matches) {
      navigation.classList.remove("site-nav--collapsed");
      if (document.activeElement === toggle) {
        (list.querySelector('[aria-current="page"]') || links[0]).focus();
      }
      toggle.hidden = true;
    } else {
      toggle.hidden = false;
      if (list.contains(document.activeElement)) toggle.focus();
      navigation.classList.add("site-nav--collapsed");
    }
    setMenuOpen(false);
  }

  toggle.addEventListener("click", () => setMenuOpen(!isOpen()));
  list.addEventListener("click", (event) => {
    if (event.target.closest(".site-nav__link")) closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (!navigation.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    event.preventDefault();
    closeMenu({ restoreFocus: true });
  });
  desktop.addEventListener("change", syncMenuToViewport);

  initializeActiveLink();
  navigation.classList.add("site-nav--ready");
  syncMenuToViewport();
})();

(() => {
  const stage = document.querySelector(".particle-tree");
  if (!stage) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const narrowViewport = window.matchMedia("(width < 769px)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");
  const hint = document.querySelector(".interaction-hint");
  const copy = document.querySelector(".hero__copy");
  const header = document.querySelector(".site-header");
  const playlist = document.querySelector(".music-playlist");
  const sidePlaylist = playlist && window.matchMedia("(min-width: 960px)");
  const completion = document.querySelector(".completion-message");
  const sparksLayer = stage.querySelector(".particle-tree__sparks");
  const photo = stage.querySelector(".particle-tree__photo");
  const caption = photo.querySelector(".particle-tree__caption");
  const closeButton = photo.querySelector(".particle-tree__close");

  const memories = [
    ["001", "五位朋友坐在木桌後比手勢", "那天我們笑得超大聲"],
    ["002", "朋友們在紅磚牆前的攤位合照", "這張攤位合照要留著"],
    ["003", "兩位訪客靠近紅磚走廊的攤位", "你也來逛我們這一攤"],
    ["004", "攤主在走廊長桌旁向訪客介紹展示品", "這個我可以慢慢介紹"],
    ["005", "朋友在攤位海報旁分成前後兩排合照", "再靠近一點拍張照啦"],
    ["006", "兩人坐在擺有標本和紙杯的展示桌旁", "我們這攤什麼都有耶"],
    ["007", "一位訪客站在戶外陽傘下的桌邊", "站在這裡剛好有遮陰"],
    ["008", "訪客站在走廊展示桌前低頭查看展品", "你猜桌上那個是什麼"],
    ["009", "四位朋友坐在擺放標本的長桌後", "忙完這攤來拍一張吧"],
    ["010", "背著背包的訪客在走廊攤位前停留", "有空記得再回來看看"],
    ["011", "朋友們坐在大片落地窗旁聊天", "坐在窗邊聊到忘了走"],
    ["012", "三位朋友圍著市集攤位的展示品", "等等也帶我去那一攤"],
    ["013", "朋友在窗邊望向水面與對岸的樹", "窗外那邊風景很好欸"],
    ["014", "朋友站在黃色立柱旁拿飲料合照", "先拍照再乾杯好不好"],
    ["015", "背著包包的人走過有黃色立柱的長廊", "等等前面要往哪走啊"],
    ["016", "一群朋友圍坐在黑色沙發區合照", "這裡坐得下我們全部"],
    ["017", "朋友聚在室內遊樂場入口合照", "先排好隊再一起進去"],
    ["018", "一群朋友穿過兩側有店家的窄巷", "這條小巷好適合散步"],
    ["019", "朋友在窗前舉著手繪布旗合照", "把我們的旗子舉高點"],
    ["020", "朋友在黑色沙發旁合照，橘衣朋友蹲在前面", "蹲前面就不會擋到啦"],
    ["021", "四位朋友在投影幕前舉著卡牌", "每個人都把牌舉起來"],
    ["022", "朋友在吊扇下圍著黑色桌子合照", "先別走再拍一張就好"],
    ["023", "幾位朋友站在沙發前，其他人坐在兩側", "坐那邊也拍得到啦"],
    ["024", "朋友們在黑色沙發區比出各種手勢", "大家的手勢都不一樣"],
    ["025", "朋友沿著深色牆壁坐成一排", "借這面牆坐一下啦"],
    ["026", "幾人走在鐵欄杆與塗鴉牆旁的平台", "走慢一點我還在拍照"],
    ["027", "朋友在便利商店門口集合", "到超商門口再一起走"],
    ["028", "朋友在車站通道看著鏡頭合照", "我們在這邊等你過來"],
    ["029", "朋友們在車站指示牌下自拍", "車站裡也能拍成一團"],
    ["030", "朋友搭著手扶梯回頭看鏡頭", "回頭一下鏡頭在這裡"],
    ["031", "幾位朋友在街邊低頭品嚐小吃", "這攤小吃分我一口啦"],
    ["032", "穿著螢光裝備的朋友在昏暗場地合照", "我們這隊今天超亮"],
    ["033", "兩位背著包包的朋友走在木造長廊", "你走前面我跟著走"],
    ["034", "朋友在窗邊的地圖旁聚在一起", "地圖拿來一起看看吧"],
    ["035", "一群朋友站在有遮蔭的街邊走廊", "在這邊躲一下太陽吧"],
    ["036", "幾位朋友在街邊商店前拿著飲料", "你的飲料借我喝一口"],
    ["037", "五位朋友在街角排成一排", "街角這裡剛好有空位"],
    ["038", "幾位朋友走過有黃色招牌的街口", "就從那個黃招牌走吧"],
    ["039", "朋友們蹲在大樹旁看著地上的物品", "蹲下來比較看得清楚"],
    ["040", "有人走過塗鴉牆上方的欄杆步道", "那面塗鴉還蠻好看的"],
    ["041", "朋友們聚在行道樹與戶外階梯旁", "我們在樹旁邊等等你"],
    ["042", "一群朋友站在戶外階梯前聊天", "先站這裡聊兩句啦"],
    ["043", "穿著螢光裝備的朋友在暗色背景前合照", "關燈以後大家還是亮"],
    ["044", "幾位朋友站在紅磚建築前交談", "你們先聊我在這等"],
    ["045", "四位朋友站在手扶梯旁比出手勢", "往這邊看手再舉高點"],
    ["046", "朋友在戶外廣場舉著布旗合照", "這張一定要傳給大家"],
    ["047", "朋友在遊樂場入口前排成兩排合照", "分成兩排才拍得進去"],
    ["048", "兩位朋友面向鏡頭比出手勢", "說好要一起比手勢啦"],
    ["049", "近拍兩隻手比出向上和向下的拇指", "你覺得這個好不好"],
    ["050", "兩位朋友站在窗邊合照，後方有其他人", "這邊光線好來拍一張"],
    ["051", "幾位朋友坐在窗邊聽站在一旁的人說話", "坐下來一起聽你說"],
    ["052", "兩位朋友坐在窗前望向一側", "在窗邊發呆也不錯"],
    ["053", "四人圍桌使用彩色筆與紙張", "那支紫色的借我一下"],
    ["054", "朋友們在木桌上分組繪圖", "我們這桌畫得超認真"],
    ["055", "幾個人圍著擺有彩色筆的木桌", "你覺得這邊畫什麼好"],
    ["056", "教室裡的分組桌與前方投影幕", "我們坐同一桌好不好"],
    ["057", "多位朋友在教室投影幕前合照", "終於把大家都拍進來"],
    ["058", "朋友們坐在教室裡看投影片", "再往下一張看一下"],
    ["059", "朋友們坐在淺木色長桌旁", "這張桌子夠我們坐啦"],
    ["060", "朋友圍坐擺有筆電的桌子並比出手勢", "筆電先放著來拍照"],
    ["061", "朋友們在擺有小物和紙張的桌邊自拍", "桌上那堆先不用收"],
    ["062", "從教室後方望向正在看投影片的同學", "後面這排也看得清楚"],
    ["063", "講者站在投影幕旁向台下說明", "你剛剛那句再說一次"],
    ["064", "朋友圍著教室木桌討論", "我們這組一起想辦法"],
    ["065", "幾位朋友在桌旁看向說話的人", "等等換誰來講一下"],
    ["066", "兩組朋友分別坐在教室木桌旁", "坐這桌就有得聊啦"],
    ["067", "朋友們圍圓桌聊天，有人手上拿著紙張", "都坐好了就開始吧"],
    ["068", "同學們在教室分桌進行活動", "每一桌都好熱鬧欸"],
    ["069", "訪客聚集在紅磚走廊的展示攤位前", "要不要來看看這一攤"],
    ["070", "兩人站在紅磚走廊的展板之間", "這張展板我們一起看"],
    ["071", "一位戴眼鏡的朋友在走廊比出勝利手勢", "看這裡比個勝利手勢"],
    ["072", "三位朋友站在展板旁交談", "再陪我逛下一張展板"],
    ["073", "穿黑色上衣的朋友站在室內", "在這裡拍一張就好啦"],
    ["074", "訪客聚在紅磚柱旁的展板前", "這裡人好多先靠過去"],
    ["075", "紅磚廊道裡的人群在展示桌旁閱讀資料", "這份資料我也想看"],
    ["076", "幾位朋友站在紅磚柱旁低頭看手上的資料", "先看完手上這張再走"],
    ["077", "兩位朋友站在擺著展示牌的長桌旁", "那塊牌子寫了什麼"],
    ["078", "訪客在紅磚走廊的長桌前查看展品", "這桌的小東西好多喔"],
    ["079", "朋友們站在一整排展台後合照", "收攤前再合照一張吧"],
    ["080", "戴眼鏡的朋友拿著活動資料比出手勢", "拿著這個拍一張啦"],
    ["081", "背著背包的訪客在走廊展板前停留", "逛到這張記得等等我"],
    ["082", "朋友在紅磚柱旁拿著資料，另一人為她拍照", "你拿著先別動我要拍"],
    ["083", "一位朋友站在展板前低頭看手上的物品", "這個小東西好可愛欸"],
    ["084", "一位穿黑衣的朋友站在展示桌旁", "我就在這張桌旁等你"],
    ["085", "一位戴眼鏡的朋友在磚牆旁抬起雙手", "雙手舉高才有氣氛呀"],
    ["086", "戴黑色帽子的朋友手持手機比出手勢", "手機舉高一點才好拍"],
    ["087", "從走廊對面看向一整排展桌和攤主", "在對面看得好清楚"],
    ["088", "有兩位攤主站在紅磚走廊的長桌旁", "待會來長桌找我們吧"],
    ["089", "戴紅帽的朋友站在走廊對著鏡頭微笑", "你笑這樣剛剛好欸"],
    ["090", "一群朋友圍在桌旁舉手自拍", "再靠近一點就拍得到"],
    ["091", "戴口罩的朋友低頭整理手上的物品", "手上的先整理好再走"],
    ["092", "坐在桌後的朋友拿著小物看向鏡頭", "這個拿近一點給我看"],
    ["093", "穿淺色上衣的朋友在磚牆旁低頭看手機", "你收到剛才的照片嗎"],
    ["094", "一位朋友在走廊展桌旁看手機", "等我回完這則再走"],
    ["095", "一位朋友站在柱旁低頭看手機", "我在柱子旁回個訊息"],
    ["096", "三位朋友走過有紅磚柱的長廊", "我們三個慢慢走就好"],
    ["097", "朋友坐在展桌後舉起兩張活動資料", "這兩張都可以帶回家"],
    ["098", "幾位訪客站在展桌旁與攤主交談", "你看這桌有好多東西"],
    ["099", "朋友隔著長桌在紅磚走廊說話", "你站那邊聽得到嗎"],
    ["100", "幾位朋友站在有木框的展板前", "這張展板我們看過嗎"],
    ["101", "四位朋友靠近鏡頭並比出手勢", "靠過來全部才拍得到"],
    ["102", "展板沿紅磚走廊排列，訪客在展板旁停留", "跟著這排展板走就好"],
    ["103", "訪客彎身查看紅磚廊道裡的展桌", "彎下去看會更清楚"],
    ["104", "幾位訪客閱讀木架上的展示海報", "這張海報可以再看嗎"],
    ["105", "朋友們在擺著立牌的長桌前交談", "在這邊聊一下再逛"],
    ["106", "多位訪客圍在展攤前看桌上的展品", "大家都在看桌上那個"],
    ["107", "訪客在走廊排在擺滿物品的桌旁", "排到這裡記得叫我"],
    ["108", "朋友們站在展桌後對著鏡頭比手勢", "最後一起比個手勢吧"],
    ["109", "一位短髮朋友站在磚柱連成的走廊", "在走廊碰到你真好欸"],
    ["110", "戴口罩的攤主和展桌前的訪客交談", "這個可以問攤主一下"],
    ["111", "一位朋友低頭整理手上的小物", "手上這個等等給你看"],
    ["112", "朋友們在擺滿展示品的桌邊伸手比手勢", "我們在桌邊拍一張吧"],
    ["113", "從樓梯上方往下看，幾位朋友在階梯上", "樓梯上面在拍我們欸"],
    ["114", "幾位朋友在活動攤位前拿著資料自拍", "傳單拿好我們來自拍"],
    ["115", "朋友們在展桌前舉著活動傳單自拍", "把這張傳單舉高一點"],
    ["116", "一位穿淺色外套的朋友拿著小物看向鏡頭", "我拿著這個可以拍嗎"],
    ["117", "兩位朋友走過架有展板的走廊", "逛完這邊再去下一站"],
    ["118", "俯拍朋友們在桌邊拿著黃色的物品", "把黃色的那個給我吧"],
    ["119", "由上方拍攝四位朋友圍著木桌玩遊戲", "這一局換我先開始啦"],
    ["120", "幾位朋友坐在堆著小盒子的桌子旁", "桌上那盒是誰帶的"],
    ["121", "牆上掛著節日彩帶，朋友在木桌旁活動", "看到彩帶就有過節感"],
    ["122", "朋友圍坐在有彩色海報的房間裡", "有你們在就好熱鬧"],
    ["123", "被灰色椅子圍繞的幾位朋友看向鏡頭", "坐下以後也要看鏡頭"],
    ["124", "幾位朋友站在木地板中央舉手比手勢", "手舉高點我才看得見"],
    ["125", "參與者分散站在木地板會議室裡", "別站太遠等等要集合"],
    ["126", "活動參與者在投影幕前排成一列", "先排成一列就拍得到"],
    ["127", "幾位朋友坐在木地板上聽活動說明", "坐地上聽也不錯欸"],
    ["128", "朋友坐在木地板上，幾人轉頭看鏡頭", "等一下誰在後面拍"],
    ["129", "參與者三五成群坐在木地板上交談", "你們這組在聊什麼啦"],
    ["130", "有些人席地坐下，其他人靠著椅子旁觀", "沒位子就直接坐地上"],
    ["131", "幾位朋友背靠椅子坐在木地板上", "靠椅子坐真的舒服欸"],
    ["132", "一位穿橘色上衣的朋友坐在活動場地中央", "中間那個位子讓給你"],
    ["133", "一位站著的朋友面對席地而坐的人群", "站起來講大家才聽到"],
    ["134", "活動參與者手持紙張在投影幕前合照", "拿好手上的紙再笑"],
    ["135", "幾位參與者從木地板上轉身看向站立的人", "我轉過來你剛說什麼"],
    ["136", "穿橘色上衣的人在投影幕前面對一排朋友", "我們先聽這一組講完"],
    ["137", "一位站在投影幕前的人抬腳，其他人在旁觀看", "動作慢一點我跟不上"],
    ["138", "朋友們在投影幕前站成一排交談", "這一排都準備好了嗎"],
    ["139", "一位朋友從坐在木地板上的人群中走過", "借過一下我快走到了"],
    ["140", "有人站在活動教室中央面對靠牆的觀眾", "站中間大家都看得到"],
    ["141", "從桌椅後方看向活動教室前方的投影幕", "後面這裡看得清楚"],
    ["142", "幾組朋友圍成小圈席地而坐", "我們再坐近一點聊吧"],
    ["143", "參與者站在投影幕旁低頭看手上的資料", "先低頭看一眼資料"],
    ["144", "一位朋友站在木地板中央面向投影幕前的人群", "台前那一組準備好了"],
    ["145", "一位講者站在白板前的講台後", "慢慢講我們都在聽"],
    ["146", "講者站在投影幕旁，參與者坐在白色桌邊", "我坐這邊剛好看得到"],
    ["147", "從觀眾席望向活動教室前方的投影片", "現在是投影片第幾頁"],
    ["148", "幾組參與者坐在寬敞教室的木地板上", "地板夠大一起坐就好"],
    ["149", "幾位朋友站著和坐在地上的人說話", "你站著講我們坐著聽"],
    ["150", "參與者在木地板上分散坐著，兩側有人站立", "我們先在這邊等一下"],
    ["151", "朋友在掛著節日彩帶的房間裡玩色塊遊戲", "這樣放色塊才不會倒"],
    ["152", "三位朋友在木桌邊移動彩色方塊", "等等我還沒想好怎麼放"],
    ["153", "四位朋友在節日彩帶下合照", "彩帶底下來拍一張啦"],
    ["154", "朋友們在木桌旁靠近鏡頭比出手勢", "下次還要約這一桌啦"],
    ["155", "一位朋友坐在桌後，前方放著發光的蠟燭", "這一盞光看起來好暖"],
    ["156", "一群朋友圍著木桌玩桌上遊戲", "你再想一下輪到你了"],
    ["157", "朋友們在節日彩帶前站在一起比手勢", "站近一點大家都入鏡"],
    ["158", "朋友們圍坐在掛著節日彩帶的房間地板上", "一起坐地上也很舒服"],
    ["159", "多雙手的指尖在木桌上拼成一顆星星", "原來我們也會拼星星"],
    ["160", "兩位朋友在房間中央並肩站著", "你們兩個並排剛剛好"],
    ["161", "兩位朋友在暖色燈光下坐著聊天", "這燈光下聊天好舒服"],
    ["162", "五位朋友坐在矮桌後的沙發上比手勢", "再聊一下就回家啦"],
    ["164", "四位朋友在掛滿星星的聖誕樹前自拍", "這張就掛在聖誕樹上"],
    ["165", "五位朋友圍坐餐桌，對著鏡頭比出勝利手勢", "吃飽還要記得拍合照"],
    ["166", "五位朋友站在店門口比手勢合照", "手勢對好再拍一張啦"],
    ["167", "朋友們在投影幕前圍著長桌比出勝利手勢", "先放下筆一起拍一張"],
    ["168", "一群朋友在投影幕和暖色落地燈前自拍", "暖燈下再拍一張合照"],
  ];

  const pointStride = 9;
  const turn = Math.PI * 2;
  const explorationDuration = 30_000;
  const activityGrace = 5_000;
  const scatterDuration = 1_080;
  const gatherDuration = 720;
  const primaryMouseButton = 0;
  const primaryMouseButtonMask = 1;
  const theme = getComputedStyle(stage);
  const palette = ["--color-primary", "--color-highlight"].map((property) => {
    const color = theme.getPropertyValue(property).trim().slice(1);
    return [0, 2, 4].map((index) => parseInt(color.slice(index, index + 2), 16) / 255);
  });
  const cursor = { x: 0, y: 0, inside: false, force: 0 };
  const motion = { spread: 0, time: 0 };
  let renderer = initializeRenderer(stage.querySelector(".particle-tree__canvas"));
  let layout;
  let particleCount = 0;
  let frame = 0;
  let lastTick = 0;
  let lastPaint = -Infinity;
  let needsPaint = true;
  let exploration = null;
  let transitionAt = 0;
  let transitionFrom = 0;
  let positionedSpread = -1;
  let activeUntil = 0;
  let activeTime = 0;
  let complete = false;
  let heldMousePointerId = null;
  let hoverSpark = null;
  let hoverSince = 0;
  let touchGesture = null;
  let activeSpark = null;
  let photoImage = null;
  let photoPlacement = null;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function makeParticles(count) {
    const data = new Float32Array(count * pointStride);
    let offset = 0;
    let seed = 384521;

    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    function addPoint(x, y, size, opacity, tone, travel, snow = false) {
      const angle = random() * turn;
      data[offset++] = x;
      data[offset++] = y;
      data[offset++] = snow ? 0 : x * 0.35 + Math.cos(angle) * travel;
      data[offset++] = snow ? 0 : y * 0.1 + Math.sin(angle) * travel * 0.62;
      data[offset++] = size;
      data[offset++] = opacity;
      data[offset++] = tone;
      data[offset++] = angle;
      data[offset++] = Number(snow);
    }

    const needles = Math.floor(count * 0.748);
    const ribbon = Math.floor(count * 0.125);
    const heart = Math.floor(count * 0.046);
    const ground = Math.floor(count * 0.035);

    // Project tapered tiers of branches and a continuous spiral onto the scene plane.
    for (let i = 0; i < needles; i++) {
      const height = Math.pow(random(), 0.57);
      const angle = random() * turn;
      const tier = (height * 9.25) % 1;
      const reach = (0.014 + 0.415 * Math.pow(height, 1.04)) * (0.65 + 0.35 * tier);
      const radius = reach * Math.pow(random(), 0.48) * (0.93 + 0.07 * Math.cos(angle * 6 + height * 49));
      const depth = Math.sin(angle) * radius;
      const x = Math.cos(angle) * radius + (random() - 0.5) * 0.021;
      const y = -0.39 + height * 0.817 + depth * 0.16 + (random() - 0.5) * 0.022;
      const tone = random();
      const size = 1.1 + 2.9 * Math.pow(random(), 3.8) + (tone > 0.985 ? 1.7 : 0);
      addPoint(x, y, size, 0.28 + random() * 0.55, Math.pow(tone, 2.5), 0.1 + random() * 0.23);
    }

    for (let i = 0; i < ribbon; i++) {
      const height = random();
      const angle = 0.82 + height * turn * 5.35 + (random() - 0.5) * 0.14;
      const radius = 0.015 + Math.pow(height, 1.025) * 0.445 + (random() - 0.5) * 0.026;
      const depth = Math.sin(angle);
      const x = Math.cos(angle) * radius;
      const y = -0.385 + height * 0.823 + depth * radius * 0.155 + (random() - 0.5) * 0.014;
      addPoint(x, y, 1.35 + Math.pow(random(), 3.2) * 3.4,
        0.25 + (depth + 1) * 0.21 + random() * 0.25, 0.75 + random() * 0.25, 0.07 + random() * 0.22);
    }

    for (let i = 0; i < heart; i++) {
      const angle = random() * turn;
      const noise = (random() - 0.5) * 0.009;
      const x = 0.00445 * 16 * Math.pow(Math.sin(angle), 3) + noise;
      const y = -0.474 - 0.004 * (13 * Math.cos(angle) - 5 * Math.cos(2 * angle)
        - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) + noise * 0.62;
      const neck = i % 7 === 0;
      addPoint(neck ? noise * 2.8 : x, neck ? -0.407 + random() * 0.047 : y,
        1.15 + Math.pow(random(), 4) * 4, 0.36 + random() * 0.58, 0.67 + random() * 0.33, 0.055 + random() * 0.12);
    }

    for (let i = 0; i < ground; i++) {
      const angle = random() * turn;
      const radius = 0.08 + Math.pow(random(), 0.79) * 0.46;
      const x = Math.cos(angle) * radius;
      const y = 0.456 + Math.sin(angle) * radius * 0.12 + (random() - 0.5) * 0.051;
      addPoint(x, y, 0.8 + Math.pow(random(), 3) * 2, 0.13 + random() * 0.42, random() * 0.65, 0.09);
    }

    while (offset < data.length) {
      const glint = random() > 0.985;
      addPoint(random(), random(), glint ? 2.5 + random() * 2.4 : 0.75 + Math.pow(random(), 3) * 1.7,
        glint ? 0.76 : 0.1 + random() * 0.41, 0.45 + random() * 0.55, 0, true);
    }

    return data;
  }

  function createProgram(gl) {
    const vertexSource = `
      attribute vec4 a_position;
      attribute vec4 a_style;
      attribute float a_snow;
      uniform vec2 u_viewport;
      uniform vec2 u_center;
      uniform vec2 u_scale;
      uniform vec2 u_cursor;
      uniform float u_repulsion;
      uniform float u_time;
      uniform float u_spread;
      uniform float u_ratio;
      uniform float u_reduced;
      uniform float u_travelX;
      uniform vec3 u_primary;
      uniform vec3 u_highlight;
      varying vec3 v_color;
      varying float v_opacity;

      void main() {
        float phase = a_style.w;
        float drift = (1.0 - u_reduced) * u_spread;
        vec2 wave = vec2(sin(u_time * 0.75 + phase), cos(u_time * 0.57 + phase));
        vec2 point;
        if (a_snow > 0.5) {
          point = a_position.xy * u_viewport + wave * drift * 6.0;
        } else {
          vec2 travel = vec2(a_position.z * u_travelX, a_position.w);
          point = u_center + u_scale * (a_position.xy + travel * u_spread + wave * drift * vec2(0.027, 0.018));
          vec2 away = point - u_cursor;
          float distanceToCursor = length(away);
          float influence = 1.0 - min(1.0, distanceToCursor / 132.0);
          point += away / max(distanceToCursor, 1.0) * (influence * influence * u_repulsion);
        }

        vec2 clip = point / u_viewport * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
        gl_PointSize = max(1.0, a_style.x * u_ratio);
        v_color = mix(u_primary, u_highlight, a_style.z);
        v_opacity = a_style.y * (1.0 - 0.12 * u_reduced) * (1.0 + wave.x * drift * 0.16);
      }
    `;
    const fragmentSource = `
      precision mediump float;
      varying vec3 v_color;
      varying float v_opacity;

      void main() {
        float distanceFromCenter = length(gl_PointCoord - vec2(0.5)) * 2.0;
        float glow = 1.0 - smoothstep(0.08, 1.0, distanceFromCenter);
        gl_FragColor = vec4(v_color, glow * v_opacity);
      }
    `;

    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(log || "Particle shader did not compile");
      }
      return shader;
    }

    const vertex = compile(gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(log || "Particle shaders did not link");
    }
    return program;
  }

  function createWebGLRenderer(canvas) {
    const gl = canvas.getContext("webgl", { depth: false, antialias: false });
    if (!gl) return null;

    const program = createProgram(gl);
    const buffer = gl.createBuffer();
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    for (const [name, size, offset] of [["a_position", 4, 0], ["a_style", 4, 4], ["a_snow", 1, 8]]) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, pointStride * 4, offset * 4);
    }

    const uniforms = {};
    for (const name of ["viewport", "center", "scale", "cursor", "repulsion", "time", "spread", "ratio", "reduced", "travelX", "primary", "highlight"]) {
      uniforms[name] = gl.getUniformLocation(program, `u_${name}`);
    }

    gl.uniform3fv(uniforms.primary, palette[0]);
    gl.uniform3fv(uniforms.highlight, palette[1]);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    return {
      accelerated: true,
      canvas,
      setParticles(data) {
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      },
      resize(scene) {
        resizeCanvas(canvas, scene);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uniforms.viewport, scene.width, scene.height);
        gl.uniform2f(uniforms.center, scene.centerX, scene.centerY);
        gl.uniform2f(uniforms.scale, scene.scaleX, scene.scaleY);
        gl.uniform1f(uniforms.ratio, scene.ratio);
        gl.uniform1f(uniforms.travelX, scene.travelX);
      },
      draw() {
        gl.uniform2f(uniforms.cursor, cursor.x, cursor.y);
        gl.uniform1f(uniforms.repulsion, cursor.force * motion.spread * 58);
        gl.uniform1f(uniforms.time, motion.time);
        gl.uniform1f(uniforms.spread, motion.spread);
        gl.uniform1f(uniforms.reduced, Number(reducedMotion.matches));
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.POINTS, 0, particleCount);
      },
    };
  }

  function resizeCanvas(canvas, scene) {
    const width = Math.max(1, Math.round(scene.width * scene.ratio));
    const height = Math.max(1, Math.round(scene.height * scene.ratio));
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
  }

  function createCanvasRenderer(original) {
    const canvas = original.cloneNode();
    original.replaceWith(canvas);
    const context = canvas.getContext("2d");
    if (!context) return null;

    const sprites = Array.from({ length: 8 }, (_, index) => {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 24;
      const painter = sprite.getContext("2d");
      const tone = index / 7;
      const color = palette[0].map((channel, i) => Math.round((channel * (1 - tone) + palette[1][i] * tone) * 255));
      const gradient = painter.createRadialGradient(12, 12, 2, 12, 12, 12);
      gradient.addColorStop(0, `rgb(${color.join(" ")})`);
      gradient.addColorStop(1, `rgb(${color.join(" ")} / 0)`);
      painter.fillStyle = gradient;
      painter.fillRect(0, 0, 24, 24);
      return sprite;
    });

    let data;
    return {
      accelerated: false,
      setParticles(points) {
        data = points;
      },
      resize(scene) {
        resizeCanvas(canvas, scene);
        context.setTransform(scene.ratio, 0, 0, scene.ratio, 0, 0);
      },
      draw() {
        const reduced = reducedMotion.matches;
        const drift = reduced ? 0 : motion.spread;
        context.clearRect(0, 0, layout.width, layout.height);

        for (let i = 0; i < data.length; i += pointStride) {
          const phase = data[i + 7];
          const waveX = Math.sin(motion.time * 0.75 + phase) * drift;
          const waveY = Math.cos(motion.time * 0.57 + phase) * drift;
          const snow = data[i + 8] === 1;
          let x = data[i] * layout.width + waveX * 6;
          let y = data[i + 1] * layout.height + waveY * 6;
          if (!snow) {
            x = layout.centerX + (data[i] + data[i + 2] * motion.spread * layout.travelX + waveX * 0.027) * layout.scaleX;
            y = layout.centerY + (data[i + 1] + data[i + 3] * motion.spread + waveY * 0.018) * layout.scaleY;
          }

          const size = data[i + 4] * (snow ? 0.94 : 1.30);
          context.globalAlpha = Math.min(1, data[i + 5] * (reduced ? 0.85 : 1 + waveX * 0.16));
          context.drawImage(sprites[Math.round(data[i + 6] * 7)], x - size / 2, y - size / 2, size, size);
        }
        context.globalAlpha = 1;
      },
    };
  }

  function initializeRenderer(canvas) {
    try {
      const webgl = createWebGLRenderer(canvas);
      if (webgl) {
        webgl.canvas.addEventListener("webglcontextlost", () => {
          renderer = createCanvasRenderer(webgl.canvas);
          particleCount = 0;
          measureScene();
        }, { once: true });
        return webgl;
      }
    } catch {
      // A restricted graphics context can fall back to the 2D renderer.
    }
    return createCanvasRenderer(canvas);
  }

  function measureScene() {
    const bounds = stage.getBoundingClientRect();
    const copyBounds = copy.getBoundingClientRect();
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    const narrow = narrowViewport.matches;
    const mobile = narrow || (coarsePointer.matches && width <= 1100);
    const copyBottom = copyBounds.bottom - bounds.top;
    const headerBottom = header.getBoundingClientRect().bottom - bounds.top;
    const treeLeft = sidePlaylist?.matches ? playlist.getBoundingClientRect().right - bounds.left + 18 : 0;
    const treeWidth = Math.max(1, width - treeLeft);
    const top = mobile
      ? Math.min(copyBottom + 12, height * 0.46)
      : headerBottom + 11;
    const availableHeight = Math.max(100, height - top - 28);
    const scaleY = Math.min(availableHeight / 1.095, width * (mobile ? 1.58 : 1.28));

    layout = {
      width,
      height,
      mobile,
      copyLeft: copyBounds.left - bounds.left,
      copyTop: copyBounds.top - bounds.top,
      copyBottom,
      copyRight: copyBounds.right - bounds.left,
      headerBottom,
      treeLeft,
      centerX: treeLeft ? treeLeft + treeWidth / 2 : width * (mobile ? 0.5 : 0.545),
      centerY: top + availableHeight * 0.5,
      scaleX: Math.min(treeWidth * (mobile ? 0.98 : 0.91), scaleY * (mobile ? 1.08 : 1.27)),
      scaleY,
      travelX: mobile ? 0.61 : 1,
      ratio: Math.min(window.devicePixelRatio || 1, mobile ? 1.4 : 1.65, Math.sqrt(2_800_000 / (width * height))),
    };

    if (renderer) {
      let count = mobile ? 12_000 : 50_000;
      if (!renderer.accelerated) count = mobile ? 5_500 : 8_500;
      if (reducedMotion.matches) count = mobile ? 3_600 : 5_500;
      renderer.resize(layout);
      if (count !== particleCount) {
        particleCount = count;
        renderer.setParticles(makeParticles(count));
      }
    }

    needsPaint = true;
    requestFrame();
  }

  function requestFrame() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(updateScene);
  }

  function countActivity(now) {
    if (!lastTick || now <= lastTick) {
      lastTick ||= now;
      return;
    }

    if (exploration && !complete) {
      const until = exploration === "mouse" ? now : Math.min(now, activeUntil);
      activeTime += Math.max(0, until - lastTick);
      if (activeTime >= explorationDuration) {
        complete = true;
        completion.classList.add("is-complete");
        completion.textContent = "聖誕快樂，願這些片刻一直發光。";
      }
    }
    lastTick = now;
  }

  function setExploration(mode) {
    const now = performance.now();
    countActivity(now);
    if (Boolean(exploration) !== Boolean(mode)) {
      transitionFrom = motion.spread;
      transitionAt = now;
      stage.classList.toggle("is-exploring", Boolean(mode));
      needsPaint = true;
    }
    exploration = mode;
    activeUntil = mode ? now + activityGrace : 0;
    requestFrame();
  }

  function updateScene(now) {
    frame = 0;
    countActivity(now);
    const reduced = reducedMotion.matches;
    const target = exploration ? (reduced ? 0.46 : 1) : 0;
    const duration = exploration ? scatterDuration : gatherDuration;
    const progress = clamp((now - transitionAt) / duration, 0, 1);
    motion.spread = reduced || progress === 1
      ? target
      : target + (transitionFrom - target) * Math.pow(1 - progress, 3);
    motion.time = reduced ? 0 : now / 1000;

    const force = exploration && cursor.inside && !reduced ? 1 : 0;
    cursor.force += (force - cursor.force) * 0.16;
    if (!motion.spread || reduced) cursor.force = 0;

    const frameInterval = renderer?.accelerated && !layout.mobile ? 0 : 29;
    const sparksMoved = positionedSpread !== motion.spread;
    if (needsPaint || (sparksMoved && (reduced || !motion.spread))
        || (!reduced && motion.spread && now - lastPaint >= frameInterval)) {
      renderer?.draw();
      if (needsPaint || sparksMoved) positionSparks();
      if (activeSpark && (needsPaint || sparksMoved)) positionPhoto(activeSpark, needsPaint);
      if (needsPaint) stage.classList.toggle("has-particles", Boolean(renderer));
      needsPaint = false;
      lastPaint = now;
    }

    if (exploration === "mouse") updateMousePhoto(now);
    const animating = !reduced && (motion.spread > 0 || motion.spread !== target);
    if (animating || exploration === "mouse" || (!complete && exploration && now < activeUntil)) requestFrame();
  }

  function createSparks() {
    const rowCount = 18;
    const markers = document.createDocumentFragment();
    const sparks = [];

    // Give wider branches more points while keeping every point's hit area distinct.
    for (let row = 0; row < rowCount; row++) {
      const first = Math.round(memories.length * row * (row + 1) / (rowCount * (rowCount + 1)));
      const last = Math.round(memories.length * (row + 1) * (row + 2) / (rowCount * (rowCount + 1)));
      const count = last - first;
      const height = (row + 0.65) / rowCount;

      for (let index = first; index < last; index++) {
        const [id, alt, phrase] = memories[index];
        const jitter = (index * 37 % 97) / 97 - 0.5;
        const column = count === 1 ? 0 : 2 * (index - first) / (count - 1) - 1;
        const marker = document.createElement("span");
        marker.className = "particle-tree__spark";
        marker.style.setProperty("--spark-delay", `${(index % 13) * -0.23}s`);
        markers.append(marker);

        sparks.push({
          id, alt, phrase, marker, height,
          column: column * 0.96 + jitter * 0.8 / count,
          verticalOffset: jitter * 0.025,
          x: 0, y: 0,
        });
      }
    }

    sparksLayer.append(markers);
    return sparks;
  }

  function positionSparks() {
    const margin = 19;
    const availableWidth = Math.min(layout.centerX - margin, layout.width - layout.centerX - margin);

    for (const spark of sparks) {
      const restWidth = (0.008 + spark.height * 0.384) * layout.scaleX;
      const openWidth = Math.min(
        availableWidth, restWidth + (0.105 + spark.height * 0.135) * layout.scaleX * layout.travelX,
      );
      const width = restWidth + (openWidth - restWidth) * motion.spread;
      const y = -0.388 + spark.height * 0.81 + spark.verticalOffset
        + (spark.height - 0.46) * motion.spread * 0.085;
      spark.x = layout.centerX + spark.column * width;
      spark.y = layout.centerY + y * layout.scaleY;
      spark.marker.style.transform = `translate3d(${spark.x.toFixed(1)}px, ${spark.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    }

    positionedSpread = motion.spread;
    sparksLayer.hidden = false;
  }

  function nearestSpark(point, radius) {
    let nearest = null;
    let distanceLimit = radius * radius;
    for (const spark of sparks) {
      const dx = spark.x - point.x;
      const dy = spark.y - point.y;
      const distance = dx * dx + dy * dy;
      if (distance < distanceLimit) {
        nearest = spark;
        distanceLimit = distance;
      }
    }
    return nearest;
  }

  function shufflePhotoSides() {
    const sides = ["top", "bottom", "left", "right"];
    for (let index = sides.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [sides[index], sides[swap]] = [sides[swap], sides[index]];
    }
    return sides;
  }

  function photoZoom(placement, side, x, y) {
    const { width, height, minX, maxX, minY, maxY } = placement;
    // Grow away from the spark and split the perpendicular growth across the available space.
    const leftRoom = side === "right" ? 0 : x - minX;
    const topRoom = side === "bottom" ? 0 : y - minY;
    const horizontalRoom = leftRoom + (side === "left" ? 0 : maxX - x);
    const verticalRoom = topRoom + (side === "top" ? 0 : maxY - y);
    return {
      scale: Math.min(1.5, 1 + horizontalRoom / width, 1 + verticalRoom / height),
      originX: horizontalRoom ? width * leftRoom / horizontalRoom : width / 2,
      originY: verticalRoom ? height * topRoom / verticalRoom : height / 2,
    };
  }

  function positionPhoto(spark, remeasure = false) {
    const placement = photoPlacement;
    if (remeasure) {
      const stageTop = stage.getBoundingClientRect().top;
      const margin = 10;
      placement.width = photo.offsetWidth;
      placement.height = photo.offsetHeight;
      placement.minX = layout.treeLeft + margin;
      placement.maxX = Math.max(placement.minX, layout.width - placement.width - margin);
      placement.minY = Math.max(layout.headerBottom, -stageTop) + margin;
      placement.maxY = Math.max(placement.minY,
        Math.min(layout.height, window.innerHeight - stageTop) - placement.height - margin);
    }

    const { width, height, minX, maxX, minY, maxY } = placement;
    const gap = 11;
    const centeredX = clamp(spark.x - width / 2, minX, maxX);
    const centeredY = clamp(spark.y - height / 2, minY, maxY);
    const positions = {
      top: { x: centeredX, y: spark.y - height - gap },
      bottom: { x: centeredX, y: spark.y + gap },
      left: { x: spark.x - width - gap, y: centeredY },
      right: { x: spark.x + gap, y: centeredY },
    };

    let best = null;
    for (const side of placement.sides) {
      const position = positions[side];
      const x = clamp(position.x, minX, maxX);
      const y = clamp(position.y, minY, maxY);
      const overlapsCopy = x < layout.copyRight && x + width > layout.copyLeft
        && y < layout.copyBottom && y + height > layout.copyTop;
      const shift = Math.abs(x - position.x) + Math.abs(y - position.y);
      const cost = shift + (overlapsCopy ? width + height : 0);
      const zoom = exploration === "mouse" ? photoZoom(placement, side, x, y) : null;
      const candidate = { side, x, y, cost, zoom };
      // Keep the first chosen side while it still fits as the spark moves.
      if (side === placement.side && cost === 0) {
        best = candidate;
        break;
      }
      if (!best || cost < best.cost || (cost === best.cost && zoom?.scale >= 1.2 && best.zoom?.scale < 1.2)) {
        best = candidate;
      }
    }

    const scale = placement.zoomed && best.zoom ? best.zoom.scale : 1;
    const originX = best.zoom?.originX ?? width / 2;
    const originY = best.zoom?.originY ?? height / 2;
    placement.side = best.side;
    placement.left = best.x - originX * (scale - 1);
    placement.top = best.y - originY * (scale - 1);
    placement.right = placement.left + width * scale;
    placement.bottom = placement.top + height * scale;
    photo.style.setProperty("--photo-x", `${best.x}px`);
    photo.style.setProperty("--photo-y", `${best.y}px`);
    photo.style.setProperty("--photo-origin", `${originX}px ${originY}px`);
    photo.style.setProperty("--photo-scale", String(scale));
  }

  function showPhoto(spark) {
    if (activeSpark !== spark) {
      activeSpark?.marker.classList.remove("is-selected");
      const image = new Image(300, 200);
      image.alt = spark.alt;
      image.decoding = "async";
      image.src = `./img/memory-${spark.id}.webp`;
      if (photoImage) {
        photoImage.replaceWith(image);
      } else {
        photo.insertBefore(image, caption);
      }
      photoImage = image;
      caption.textContent = spark.phrase;
      photoPlacement = { side: null, sides: shufflePhotoSides(), zoomed: false };
    }

    activeSpark = spark;
    const preview = exploration === "mouse";
    photo.classList.toggle("is-preview", preview);
    photo.hidden = false;
    photo.inert = preview;
    spark.marker.classList.add("is-selected");
    positionPhoto(spark, true);
  }

  function hidePhoto() {
    if (!activeSpark) return;
    if (photo.contains(document.activeElement)) stage.closest("main").focus({ preventScroll: true });
    activeSpark.marker.classList.remove("is-selected");
    photo.inert = true;
    photo.hidden = true;
    activeSpark = null;
    photoPlacement = null;
  }

  function highlightSpark(spark, now = 0) {
    if (spark === hoverSpark) return;
    hoverSpark?.marker.classList.remove("is-near");
    hoverSpark = spark;
    hoverSpark?.marker.classList.add("is-near");
    hoverSince = now;
  }

  function updateMousePhoto(now) {
    if (cursor.inside && photoPlacement) {
      const { left, top, right, bottom, zoomed } = photoPlacement;
      const padding = zoomed ? 6 : 3;
      const nearPhoto = cursor.x >= left - padding && cursor.x <= right + padding
        && cursor.y >= top - padding && cursor.y <= bottom + padding;
      if (nearPhoto !== zoomed) {
        photoPlacement.zoomed = nearPhoto;
        positionPhoto(activeSpark);
      }
      if (nearPhoto) {
        highlightSpark(activeSpark, now);
        return;
      }
    }

    const next = cursor.inside ? nearestSpark(cursor, 18) : null;
    highlightSpark(next, now);
    if (!next) {
      hidePhoto();
    } else if (next !== activeSpark && now - hoverSince >= 75) {
      showPhoto(next);
    }
  }

  function localPoint(event) {
    const bounds = stage.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }

  function updateCursor(point) {
    cursor.x = point.x;
    cursor.y = point.y;
    cursor.inside = point.x >= 0 && point.x <= layout.width && point.y >= 0 && point.y <= layout.height;
  }

  function endMouseHold() {
    if (heldMousePointerId === null) return;
    const pointerId = heldMousePointerId;
    heldMousePointerId = null;
    cursor.inside = false;
    highlightSpark(null);
    hidePhoto();
    setExploration(null);
    if (stage.hasPointerCapture(pointerId)) stage.releasePointerCapture(pointerId);
  }

  function beginPointer(event) {
    if (!event.isPrimary || heldMousePointerId !== null) return;
    const point = localPoint(event);

    if (event.pointerType === "mouse" && event.button === primaryMouseButton) {
      if (photo.contains(event.target)) return;
      event.preventDefault();
      hidePhoto();
      heldMousePointerId = event.pointerId;
      highlightSpark(null);
      updateCursor(point);
      setExploration("mouse");
      stage.setPointerCapture(event.pointerId);
    } else if (event.pointerType === "touch" || event.pointerType === "pen") {
      touchGesture = {
        ...point,
        id: event.pointerId,
        dragging: false,
        insidePhoto: photo.contains(event.target),
        closePhoto: closeButton.contains(event.target),
      };
    }
  }

  function trackPointer(event) {
    if (!event.isPrimary) return;
    if (event.pointerType === "mouse") {
      if (heldMousePointerId !== event.pointerId) {
        if (heldMousePointerId === null && exploration && (event.movementX || event.movementY)) {
          hidePhoto();
          setExploration(null);
        }
        return;
      }
      if (!(event.buttons & primaryMouseButtonMask)) {
        endMouseHold();
        return;
      }
      updateCursor(localPoint(event));
      return;
    }

    if (touchGesture?.id !== event.pointerId || touchGesture.insidePhoto) return;
    const point = localPoint(event);
    const dx = Math.abs(point.x - touchGesture.x);
    const dy = Math.abs(point.y - touchGesture.y);
    if (!touchGesture.dragging && (dx < 8 || dx < dy)) return;
    touchGesture.dragging = true;
    updateCursor(point);
    setExploration("touch");
  }

  function finishTouch(event) {
    if (touchGesture?.id !== event.pointerId) return;
    const gesture = touchGesture;
    touchGesture = null;
    cursor.inside = false;
    const point = localPoint(event);
    if (gesture.dragging || Math.hypot(point.x - gesture.x, point.y - gesture.y) >= 12) return;
    if (gesture.closePhoto) {
      hidePhoto();
    } else if (!gesture.insidePhoto) {
      const spark = nearestSpark(point, 24);
      setExploration("touch");
      if (spark) showPhoto(spark);
      else hidePhoto();
    }
  }

  const sparks = createSparks();

  stage.addEventListener("pointerdown", beginPointer);
  stage.addEventListener("pointermove", trackPointer, { passive: true });
  stage.addEventListener("pointerleave", () => { cursor.inside = false; });
  stage.addEventListener("pointerup", finishTouch, { passive: true });
  stage.addEventListener("pointercancel", (event) => {
    if (event.pointerId === heldMousePointerId) endMouseHold();
    if (event.pointerId === touchGesture?.id) {
      touchGesture = null;
      cursor.inside = false;
    }
  });
  stage.addEventListener("lostpointercapture", (event) => {
    if (event.pointerId === heldMousePointerId) endMouseHold();
  });

  window.addEventListener("pointerup", (event) => {
    if (event.pointerId === heldMousePointerId && (event.button === primaryMouseButton || !(event.buttons & primaryMouseButtonMask))) {
      endMouseHold();
    }
  });
  window.addEventListener("mouseup", (event) => {
    if (event.button === primaryMouseButton) endMouseHold();
  });
  window.addEventListener("blur", endMouseHold);
  window.addEventListener("scroll", () => {
    if (activeSpark) positionPhoto(activeSpark, true);
  }, { passive: true });

  closeButton.addEventListener("click", hidePhoto);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.defaultPrevented || (!exploration && !activeSpark)) return;
    event.preventDefault();
    if (heldMousePointerId !== null) endMouseHold();
    else if (activeSpark) hidePhoto();
    else setExploration(null);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      lastTick = 0;
      endMouseHold();
      cancelAnimationFrame(frame);
      frame = 0;
      activeUntil = 0;
      touchGesture = null;
      cursor.inside = false;
    } else {
      needsPaint = true;
      requestFrame();
    }
  });

  hint.hidden = false;
  window.addEventListener("resize", measureScene);
  reducedMotion.addEventListener("change", measureScene);
  coarsePointer.addEventListener("change", measureScene);
  const observer = new ResizeObserver(measureScene);
  observer.observe(stage);
  observer.observe(copy);
  if (playlist) observer.observe(playlist);
  measureScene();
})();

(() => {
  const playlist = document.querySelector(".music-playlist");
  if (!playlist) return;

  const audio = playlist.querySelector(".music-playlist__audio");
  const playButton = playlist.querySelector(".music-playlist__play");
  const previousButton = playlist.querySelector(".music-playlist__previous");
  const nextButton = playlist.querySelector(".music-playlist__next");
  const progress = playlist.querySelector(".music-playlist__progress");
  const elapsed = playlist.querySelector(".music-playlist__elapsed");
  const duration = playlist.querySelector(".music-playlist__duration");
  const status = playlist.querySelector(".music-playlist__status");
  const tracks = Array.from(playlist.querySelectorAll(".music-track"), (button) => ({
    button,
    title: button.querySelector(".music-track__title").textContent,
    source: button.dataset.audio,
  }));
  const autoplayIndex = tracks.findIndex(({ button }) => button.hasAttribute("data-autoplay"));
  let currentIndex = -1;
  let playRequest = 0;
  let autoplayPending = false;

  function formatTime(seconds) {
    const wholeSeconds = Math.floor(seconds);
    const minutes = Math.floor(wholeSeconds / 60);
    return `${minutes}:${String(wholeSeconds % 60).padStart(2, "0")}`;
  }

  function updateTimeline() {
    const length = audio.duration;
    const canSeek = Number.isFinite(length) && length > 0;
    const position = canSeek ? Math.min(audio.currentTime, length) : 0;
    elapsed.textContent = formatTime(position);
    duration.textContent = canSeek ? formatTime(length) : "–:––";
    progress.disabled = !canSeek;
    progress.max = canSeek ? length : 1;
    progress.value = position;
    progress.style.setProperty("--played", canSeek ? `${position / length * 100}%` : "0%");
    progress.setAttribute("aria-valuetext", canSeek ? `${elapsed.textContent} / ${duration.textContent}` : elapsed.textContent);
  }

  function updatePlayback() {
    const playing = !audio.paused && !audio.ended;
    playButton.classList.toggle("is-playing", playing);
    playButton.setAttribute("aria-label", playing ? "暫停" : "播放");

    tracks.forEach(({ button, title }, index) => {
      const current = index === currentIndex;
      const trackPlaying = current && playing;
      if (current) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
      button.classList.toggle("is-playing", trackPlaying);
      button.setAttribute("aria-label", `${trackPlaying ? "暫停" : "播放"} ${title}`);
    });
  }

  function playTrack(index, { automatic = false } = {}) {
    const request = ++playRequest;
    autoplayPending = false;
    status.textContent = "";
    status.classList.remove("is-hint");
    if (index !== currentIndex) {
      currentIndex = index;
      audio.src = tracks[index].source;
      updateTimeline();
    } else if (audio.error) {
      audio.load();
    }
    updatePlayback();
    audio.play().catch((error) => {
      if (request !== playRequest || error.name === "AbortError") return;
      if (automatic && error.name === "NotAllowedError") {
        autoplayPending = true;
        status.classList.add("is-hint");
        status.textContent = `點一下螢幕或按播放鍵，即可開始播放 ${tracks[index].title}。`;
      } else {
        status.textContent = "無法播放這首歌，請再試一次。";
      }
      updatePlayback();
    });
  }

  function pausePlayback() {
    playRequest++;
    if (autoplayPending) {
      autoplayPending = false;
      status.textContent = "";
      status.classList.remove("is-hint");
    }
    audio.pause();
  }

  function retryAutoplay(event) {
    if (!autoplayPending || !event.isTrusted || !event.isPrimary || event.button !== 0) return;
    if (event.type === "pointerdown" && event.pointerType !== "mouse") return;
    if (event.target.closest("a, button, input")) return;
    playTrack(autoplayIndex, { automatic: true });
  }

  function toggleTrack(index) {
    if (index === currentIndex && !audio.paused && !audio.ended) pausePlayback();
    else playTrack(index);
  }

  function playAdjacent(step) {
    const next = currentIndex < 0
      ? (step > 0 ? 0 : tracks.length - 1)
      : (currentIndex + step + tracks.length) % tracks.length;
    playTrack(next);
  }

  tracks.forEach(({ button }, index) => {
    button.addEventListener("click", () => toggleTrack(index));
  });
  playButton.addEventListener("click", () => toggleTrack(Math.max(0, currentIndex)));
  previousButton.addEventListener("click", () => playAdjacent(-1));
  nextButton.addEventListener("click", () => playAdjacent(1));
  progress.addEventListener("input", () => {
    audio.currentTime = Number(progress.value);
    updateTimeline();
  });
  for (const type of ["loadedmetadata", "durationchange", "emptied", "timeupdate"]) {
    audio.addEventListener(type, updateTimeline);
  }
  audio.addEventListener("play", updatePlayback);
  audio.addEventListener("pause", updatePlayback);
  audio.addEventListener("ended", updatePlayback);
  window.addEventListener("pagehide", pausePlayback);

  updateTimeline();
  updatePlayback();
  if (autoplayIndex >= 0) {
    document.addEventListener("pointerdown", retryAutoplay);
    document.addEventListener("pointerup", retryAutoplay);
    playTrack(autoplayIndex, { automatic: true });
  }
})();
