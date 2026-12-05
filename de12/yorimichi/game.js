const plansStorageKey = "yorimichi-saved-plans";
const $ = (id) => document.getElementById(id);

const companyNames = { friends:"友達", family:"家族", couple:"恋人" };
const moodNames = {
  relax:"のんびり癒やされたい",
  active:"体を動かしたい",
  food:"おいしいものを食べたい",
  culture:"新しいものに出会いたい",
  surprise:"おまかせ"
};
const durationNames = { short:"3時間くらい", half:"半日", full:"1日たっぷり" };
const transportNames = { transit:"電車・バス", walk:"徒歩", bike:"自転車", car:"車" };
const mapTravelModes = { transit:"transit", walk:"walking", bike:"bicycling", car:"driving" };

const ideas = {
  friends: {
    start: [
      place("集合したら、まずはコーヒー", "近況を話しながら、今日の作戦会議。", "☕", "カフェ", 700, true),
      place("商店街で気になるもの探し", "食べ歩きや雑貨を見ながら、ゆるくスタート。", "⌖", "商店街 食べ歩き", 600, false),
      place("ベーカリーで軽く腹ごしらえ", "それぞれ気になるパンを選んでシェア。", "♧", "ベーカリー", 600, true)
    ],
    finish: [
      place("今日の写真を見返すカフェ時間", "撮った写真を見せ合って、次の予定も相談。", "▧", "カフェ", 700, true),
      place("最後に甘いものをひとつ", "今日の感想を話しながら、デザート休憩。", "♡", "スイーツ カフェ", 800, true),
      place("夕暮れまで公園をぶらぶら", "話し足りない分は、歩きながらゆっくり。", "☼", "公園", 0, false)
    ]
  },
  family: {
    start: [
      place("みんなで選ぶ朝ごはん", "好きなものを選んで、今日の予定を相談。", "☕", "ファミリー カフェ", 800, true),
      place("地元のパン屋さんでピクニック準備", "好きなパンや飲み物を選んで出発。", "♧", "ベーカリー", 650, true),
      place("駅前で待ち合わせて街探検", "気になる看板をひとつずつ見つけながら歩こう。", "⌖", "駅前 商店街", 300, false)
    ],
    finish: [
      place("おやつ休憩でひと息", "みんなで好きなおやつを選んで休憩。", "♡", "ファミリー カフェ", 650, true),
      place("広場で自由時間", "ベンチで休む人も、走り回る人も、それぞれのペースで。", "☼", "広場 公園", 0, false),
      place("帰り道におみやげ探し", "今日の思い出になる小さなものを探そう。", "✳", "おみやげ 雑貨", 500, true)
    ]
  },
  couple: {
    start: [
      place("静かなカフェで待ち合わせ", "コーヒーを飲みながら、行き先を決めよう。", "☕", "落ち着く カフェ", 900, true),
      place("ベーカリーで好きなものを半分こ", "焼きたてを選んだら、街歩きへ。", "♡", "ベーカリー", 700, true),
      place("川沿いを歩いて、ゆっくりスタート", "景色を眺めながら、ふたりのペースで。", "☼", "川沿い 散歩", 0, false)
    ],
    finish: [
      place("窓辺の席で、今日の余韻を", "帰る前にもう一度、ゆっくり話す時間。", "☕", "景色のいい カフェ", 900, true),
      place("小さなデザートをシェア", "気になるお店で、今日の締めくくり。", "♡", "デザート カフェ", 1000, true),
      place("夕暮れスポットで写真を一枚", "今日のふたりを、景色と一緒に残そう。", "▧", "夕日 展望スポット", 0, false)
    ]
  }
};

const mainIdeas = {
  relax: {
    friends: [
      place("緑の多い公園をのんびり散歩", "ベンチを見つけたら休憩。話題を決めずに歩くのが今日のテーマ。", "☼", "大きい 公園", 0, false),
      place("大型書店とブックカフェ", "お互いに一冊選んで、気になったページを見せ合おう。", "▤", "大型書店 ブックカフェ", 700, true)
    ],
    family: [
      place("植物園や花のある公園へ", "季節の植物を探しながら、ゆっくり園内を一周。", "❀", "植物園", 700, false),
      place("水族館でのんびり観察", "気になる生きものをひとつずつ見つけよう。", "♧", "水族館", 2400, true)
    ],
    couple: [
      place("庭園をゆっくり一周", "景色のいい場所で、急がず写真を撮ろう。", "❀", "庭園", 600, false),
      place("ブックカフェで読書デート", "それぞれ好きな本を選んで、同じ空間を楽しむ。", "▤", "ブックカフェ", 1000, true)
    ]
  },
  active: {
    friends: [
      place("ボウリングでゆるく勝負", "チームを分けて2ゲーム。負けた人が次のスイーツを選ぶ？", "◎", "ボウリング", 1800, true),
      place("レンタサイクルで街を探検", "気になる場所を見つけたら寄り道してOK。", "↗", "レンタサイクル", 1200, false, ["bike","transit"])
    ],
    family: [
      place("アスレチックや大型公園へ", "遊具や広場で、体を動かしてリフレッシュ。", "↗", "アスレチック 公園", 1200, false),
      place("屋内の遊び場で思いきり遊ぶ", "天気を気にせず、みんなで体験できる遊びを探そう。", "◎", "屋内 キッズ 遊び場", 1800, true)
    ],
    couple: [
      place("ボルダリングに初挑戦", "初めてでも大丈夫。初心者体験がある施設を探そう。", "↗", "ボルダリング 初心者体験", 2500, true),
      place("街歩きフォトミッション", "交互にお題を出して、今日だけの写真を撮ろう。", "▧", "街歩き フォトスポット", 300, false)
    ]
  },
  food: {
    friends: [
      place("市場でご当地おやつを食べ比べ", "気になる味を少しずつ試して、今日の一番を決めよう。", "♨", "市場 ご当地 おやつ", 900, true),
      place("フードホールで新しい味を発見", "いつもなら選ばないメニューを、一品ずつ選んでみよう。", "♧", "フードホール", 1300, true),
      place("屋台やテラスの食べ歩き", "外の空気を楽しみながら、気になる味を少しずつ。", "☼", "屋台 テラス 食べ歩き", 1300, false)
    ],
    family: [
      place("親子でお菓子づくり体験", "作ったおやつをみんなで味見。対象年齢や予約を確認しよう。", "✳", "親子 お菓子づくり 体験", 1800, true),
      place("果物狩りや収穫体験を探す", "季節の味を楽しもう。開催時期と予約の確認を忘れずに。", "♧", "果物狩り 収穫体験", 1500, false),
      place("公園ピクニックとテイクアウト", "好きなお店で買って、外でのんびり食べよう。", "☼", "公園 テイクアウト", 1000, false)
    ],
    couple: [
      place("パン屋さんを2軒めぐってみる", "気になるパンをひとつずつ選んで、あとで半分こ。", "♡", "ベーカリー パン屋", 1000, true),
      place("テイクアウト片手にスイーツ散歩", "好きな甘いものを選んで、景色のいい場所へ。", "♨", "テイクアウト スイーツ", 1200, false),
      place("テイクアウトして川辺でランチ", "好きなお店で買って、景色のいい場所で食べよう。", "☼", "テイクアウト 川辺", 1600, false)
    ]
  },
  culture: {
    friends: [
      place("企画展や小さなギャラリーへ", "見終わったら「好きだった作品」をひとつずつ紹介。", "▧", "美術館 ギャラリー", 1200, true),
      place("ものづくりワークショップ", "陶芸・キャンドルなど、持ち帰れる体験を探そう。", "✳", "ものづくり ワークショップ", 2500, true),
      place("建築や壁画を探す街歩き", "いつもの街にある、気になる建物やアートを探そう。", "⌖", "建築 アート 散歩", 0, false)
    ],
    family: [
      place("科学館や博物館を探検", "体験展示がある施設なら、年齢が違っても楽しみやすい。", "⚗", "科学館 博物館", 1000, true),
      place("親子でできる工作体験", "当日参加できるワークショップがあるか確認してみよう。", "✳", "親子 工作 体験", 1500, true),
      place("歴史のある公園を探検", "建物や石碑を見つけながら、外で小さな発見探し。", "⌖", "史跡 公園", 300, false)
    ],
    couple: [
      place("小さな美術館をゆっくり巡る", "気になった作品を選んで、お互いの感想を話そう。", "▧", "美術館", 1400, true),
      place("ふたりで初めての体験教室", "陶芸や香水づくりなど、記念に残る体験を。", "✳", "カップル 体験教室", 3000, true),
      place("街の歴史を見つける散歩", "古い建物や小さな史跡を探して、寄り道しよう。", "⌖", "歴史散歩 史跡", 0, false)
    ]
  },
  surprise: {
    friends: [
      place("商店街でミニ宝探し", "「赤い看板」「変わった自販機」などを見つけるゲーム。", "⌖", "商店街", 0, false),
      place("レトロゲームやアーケードに挑戦", "一人一回ずつ遊びを選んで、交代で体験。", "◎", "レトロゲームセンター", 1000, true)
    ],
    family: [
      place("地図を見ずに公園の新しい入口を探す", "安全な道を選びながら、いつもと違う景色へ。", "⌖", "公園", 0, false),
      place("カプセル玩具・ゲームコーナー探検", "予算を決めて、みんなで一回ずつ選ぼう。", "◎", "ゲームコーナー", 700, true)
    ],
    couple: [
      place("お互いに行き先を一つずつ提案", "交互に曲がる、ゆるい路地裏さんぽ。", "⌖", "街歩き 路地", 0, false),
      place("小さな雑貨屋を見つける散歩", "お互いに相手に似合うものを一つ探そう。", "✳", "雑貨屋", 500, true)
    ]
  }
};

const mealIdeas = {
  friends: place("ランチタイム", "みんなの食べたいものを出し合って、お店を決めよう。", "♨", "ランチ", 1100, true),
  family: place("みんなでお昼ごはん", "座席やメニューを見て、入りやすいお店を探そう。", "♨", "ファミリー ランチ", 1200, true),
  couple: place("ゆっくりランチ", "次の予定を話しながら、落ち着いて食べられるお店へ。", "♡", "ランチ", 1500, true)
};

let savedPlans = loadSavedPlans();
let activePlan = null;
let planCounter = 0;
let toastTimer;

function place(title, description, icon, query, cost, indoor, modes = null) {
  return { title, description, icon, query, cost, indoor, modes };
}

function loadSavedPlans() {
  try {
    const stored = JSON.parse(localStorage.getItem(plansStorageKey) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((plan) =>
      plan && typeof plan.id === "string" && typeof plan.title === "string" &&
      Array.isArray(plan.stops) && typeof plan.area === "string"
    ).slice(0, 30);
  } catch {
    return [];
  }
}

function persistPlans() {
  try {
    localStorage.setItem(plansStorageKey, JSON.stringify(savedPlans));
    $("savedCount").textContent = String(savedPlans.length);
  } catch {
    showToast("保存できませんでした。ブラウザの空き容量をご確認ください。");
  }
}

function initializeHeroSlider() {
  const hero = document.querySelector(".hero");
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".hero-dot"));
  const captions = ["富士山と桜", "京都の町並み", "夜の街を散策", "千本鳥居の参道", "古都の夕景"];
  const count = $("heroSlideCount");
  const caption = $("heroPhotoCaption");
  const pauseButton = $("heroPause");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let timer = null;
  let paused = false;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) =>
      slide.classList.toggle("is-active", slideIndex === activeIndex)
    );
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === activeIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", String(active));
    });
    caption.textContent = captions[activeIndex];
    count.textContent = `0${activeIndex + 1} / 0${slides.length}`;
  }

  function stopAutoplay() {
    window.clearInterval(timer);
    timer = null;
  }

  function startAutoplay() {
    stopAutoplay();
    if (paused || reducedMotion.matches || document.hidden || hero.matches(":hover") || hero.contains(document.activeElement)) return;
    timer = window.setInterval(() => showSlide(activeIndex + 1), 6500);
  }

  $("heroPrevious").addEventListener("click", () => {
    showSlide(activeIndex - 1);
    startAutoplay();
  });
  $("heroNext").addEventListener("click", () => {
    showSlide(activeIndex + 1);
    startAutoplay();
  });
  dots.forEach((dot, index) => dot.addEventListener("click", () => {
    showSlide(index);
    startAutoplay();
  }));
  pauseButton.addEventListener("click", () => {
    paused = !paused;
    pauseButton.textContent = paused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-label", paused ? "スライドショーを再生" : "スライドショーを一時停止");
    startAutoplay();
  });
  hero.addEventListener("mouseenter", stopAutoplay);
  hero.addEventListener("mouseleave", startAutoplay);
  hero.addEventListener("focusin", stopAutoplay);
  hero.addEventListener("focusout", (event) => {
    if (!hero.contains(event.relatedTarget)) startAutoplay();
  });
  document.addEventListener("visibilitychange", startAutoplay);
  if (reducedMotion.matches) pauseButton.hidden = true;
  showSlide(0);
  startAutoplay();
}

function initialize() {
  initializeHeroSlider();
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $("dateInput").value = localToday;
  $("dateInput").min = localToday;
  $("savedCount").textContent = String(savedPlans.length);

  document.querySelectorAll('input[name="company"]').forEach((input) => {
    input.addEventListener("change", () => {
      document.querySelectorAll(".choice-card").forEach((card) =>
        card.classList.toggle("selected", card.querySelector("input").checked)
      );
      $("kidsToggle").classList.toggle("hidden", input.value !== "family" || !input.checked);
    });
  });

  document.querySelectorAll('input[name="venue"]').forEach((input) => {
    input.addEventListener("change", () => {
      document.querySelectorAll(".segmented label").forEach((label) =>
        label.classList.toggle("selected", label.querySelector("input").checked)
      );
    });
  });

  $("planForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!$("planForm").reportValidity()) return;
    activePlan = createPlan();
    renderPlan(activePlan);
    $("resultsSection").classList.remove("hidden");
    $("resultsSection").scrollIntoView({ behavior:"smooth", block:"start" });
  });

  $("newPlanButton").addEventListener("click", () => $("planForm").requestSubmit());
  $("savePlanButton").addEventListener("click", saveActivePlan);
  $("sharePlanButton").addEventListener("click", shareActivePlan);
  $("startPlanning").addEventListener("click", () => switchView("planner"));
  document.querySelectorAll(".nav-button").forEach((button) =>
    button.addEventListener("click", () => switchView(button.dataset.view))
  );
  renderSavedPlans();
}

function createPlan() {
  planCounter += 1;
  const company = document.querySelector('input[name="company"]:checked').value;
  const venue = document.querySelector('input[name="venue"]:checked').value;
  const transport = $("transportSelect").value;
  const travelLimit = Number($("travelLimitSelect").value);
  const requestedMood = $("moodSelect").value;
  const mood = requestedMood === "surprise" ? randomChoice(["relax","active","food","culture","surprise"]) : requestedMood;
  const duration = $("durationSelect").value;
  const capValue = Number($("budgetSelect").value);
  const cap = capValue === 20000 ? 20000 : capValue;
  const people = Number($("peopleSelect").value);
  const area = $("areaInput").value.trim();
  const date = $("dateInput").value;
  const startTime = $("startTimeSelect").value;
  const kidFriendly = company === "family" && $("kidsCheckbox").checked;

  const starters = ideas[company].start;
  const finishers = ideas[company].finish;
  const mainPool = mainIdeas[mood][company];
  const compatibleMainPool = mainPool.filter((item) => !item.modes || item.modes.includes(transport));
  const usableMainPool = compatibleMainPool.length ? compatibleMainPool : mainPool;
  const starter = pickForVenue(starters, venue, cap * .14, transport) || randomChoice(starters);
  let main = pickForVenue(usableMainPool, venue, cap * .4, transport) || randomChoice(usableMainPool);
  const finisher = pickForVenue(finishers, venue, cap * .1, transport) || randomChoice(finishers);
  const meal = venue === "outdoor"
    ? place("テイクアウトで外ランチ", "近くのお店で買って、景色のいい場所でひと休み。", "☼", "テイクアウト 公園 ベンチ", company === "couple" ? 1200 : 900, false)
    : mealIdeas[company];
  let stopSpecs;
  if (duration === "short") {
    stopSpecs = [
      { item:starter, label:"待ち合わせ", minutes:40 },
      { item:main, label:"メインのお楽しみ", minutes:80 },
      { item:finisher, label:"ひと休み", minutes:40 }
    ];
  } else if (duration === "half") {
    stopSpecs = [
      { item:starter, label:"待ち合わせ", minutes:45 },
      { item:main, label:"今日のメイン", minutes:110 },
      { item:meal, label:"ごはん", minutes:65 },
      { item:finisher, label:"しめくくり", minutes:50 }
    ];
  } else {
    const remaining = usableMainPool.filter((item) => item.title !== main.title);
    const secondMain = pickForVenue(remaining, venue, cap * .35, transport) || randomChoice(remaining);
    stopSpecs = [
      { item:starter, label:"集合・朝の寄り道", minutes:45 },
      { item:main, label:"午前のお楽しみ", minutes:120 },
      { item:meal, label:"ランチ", minutes:65 },
      { item:secondMain, label:"午後の寄り道", minutes:130 },
      { item:finisher, label:"おやつ・夕方", minutes:50 }
    ];
  }

  const estimatedCost = estimateCost(stopSpecs, cap, duration, people, transport);
  const stops = buildTimedStops(stopSpecs, startTime, area, duration, transport, travelLimit);
  const moodTitle = mood === "surprise" ? "おまかせ寄り道" : moodNames[mood];
  const title = createPlanTitle(company, mood, main, kidFriendly);
  const dateObject = new Date(`${date}T12:00:00`);

  return {
    id: `${Date.now()}-${planCounter}`,
    title,
    company,
    companyName:companyNames[company],
    mood,
    moodName:moodTitle,
    duration,
    durationName:durationNames[duration],
    area,
    date,
    dateLabel:new Intl.DateTimeFormat("ja-JP", { month:"long", day:"numeric", weekday:"short" }).format(dateObject),
    startTime,
    people,
    transport,
    transportName:transportNames[transport],
    travelLimit,
    budgetCap:cap,
    estimatedCost,
    kidFriendly,
    venue,
    stops,
    rainPlan:findRainAlternative(company, mood),
    checklist:makeChecklist(company, kidFriendly, duration)
  };
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function pickForVenue(items, venue, maxCost, transport) {
  let matches = transport
    ? items.filter((item) => !item.modes || item.modes.includes(transport))
    : items;
  if (venue === "indoor") matches = items.filter((item) => item.indoor);
  if (venue === "outdoor") matches = items.filter((item) => !item.indoor);
  if (!matches.length) return null;
  const affordable = matches.filter((item) => item.cost <= maxCost);
  return affordable.length
    ? randomChoice(affordable)
    : matches.reduce((cheapest, item) => item.cost < cheapest.cost ? item : cheapest);
}

function estimateCost(stops, budgetCap, duration, people, transport) {
  const admissionAndActivities = stops.reduce((sum, stop) => sum + stop.item.cost, 0);
  const transportCost = {
    walk:{ short:0, half:0, full:0 },
    bike:{ short:300, half:500, full:800 },
    transit:{ short:500, half:900, full:1500 },
    car:{ short:800, half:1500, full:2500 }
  };
  const localTransit = transportCost[transport][duration];
  const singleEstimate = Math.round((admissionAndActivities + localTransit) / 100) * 100;
  return {
    perPerson:singleEstimate,
    group:singleEstimate * people,
    exceeds:singleEstimate > budgetCap
  };
}

function buildTimedStops(specs, startTime, area, duration, transport, travelLimit) {
  let cursor = parseTime(startTime);
  const usualTravel = { walk:12, bike:12, transit:20, car:20 }[transport];
  const travelMinutes = Math.min(usualTravel, travelLimit);
  const stops = [];
  const first = specs[0].item;
  const departAt = formatTime(cursor);
  cursor += travelMinutes;
  stops.push({
    time:`${departAt} – ${formatTime(cursor)}`,
    label:`出発・${transportNames[transport]}で移動`,
    title:"最初のスポットへ",
    description:`片道${travelLimit}分以内の候補を想定。実際の所要時間は地図で確認してください。`,
    icon:"↗",
    query:first.query,
    cost:0,
    mapUrl:directionsSearch(area, first.query, transport),
    index:-1
  });
  specs.forEach((spec, index) => {
    const start = formatTime(cursor);
    cursor += spec.minutes;
    const end = formatTime(cursor);
    stops.push({
      time:`${start} – ${end}`,
      label:spec.label,
      title:spec.item.title,
      description:spec.item.description,
      icon:spec.item.icon,
      query:spec.item.query,
      cost:spec.item.cost,
      mapUrl:directionsSearch(area, spec.item.query, transport),
      index
    });
    if (index < specs.length - 1) {
      const next = specs[index + 1].item;
      const travelStart = formatTime(cursor);
      cursor += travelMinutes;
      stops.push({
        time:`${travelStart} – ${formatTime(cursor)}`,
        label:"移動・ひと息",
        title:"次の場所へ移動",
        description:`${transportNames[transport]}で移動。片道${travelLimit}分以内の範囲で候補を探そう。`,
        icon:"↗",
        query:next.query,
        cost:0,
        mapUrl:directionsSearch(area, next.query, transport),
        index:index + .5
      });
    }
  });
  return stops;
}

function parseTime(value) {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

function formatTime(totalMinutes) {
  const normalized = totalMinutes % (24 * 60);
  const hours = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  return `${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}`;
}

function mapSearch(area, query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${area} ${query}`)}`;
}

function directionsSearch(area, query, transport) {
  const params = new URLSearchParams({
    api:"1",
    origin:area,
    destination:`${area} ${query}`,
    travelmode:mapTravelModes[transport] || "transit"
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function createPlanTitle(company, mood, main, kidFriendly) {
  if (kidFriendly) return "家族みんなで、わくわく寄り道";
  if (mood === "food") return company === "couple" ? "ふたりの、おいしい寄り道" : "おいしいもの探しの一日";
  if (mood === "active") return company === "couple" ? "ふたりで初めてに挑戦" : "みんなでアクティブな一日";
  if (mood === "culture") return "新しい好きに出会う日";
  if (mood === "relax") return company === "couple" ? "ふたりでのんびり街さんぽ" : "のんびり、気ままな街さんぽ";
  if (mood === "surprise") return "何が見つかる？おまかせ散歩";
  return `${main.title}を楽しむおでかけ`;
}

function findRainAlternative(company, mood) {
  const rainy = mainIdeas[mood][company].find((item) => item.indoor);
  return rainy || place("屋内でできる体験を探す", "雨でも楽しめる展示や体験を地図でチェック。", "☂", "屋内 体験", 1000, true);
}

function makeChecklist(company, kidFriendly, duration) {
  const basics = ["天気と施設の営業日を確認", "歩きやすい靴・スマホの充電"];
  if (company === "family" || kidFriendly) basics.push("飲み物・必要な着替え");
  if (duration === "full") basics.push("交通系ICやモバイルバッテリー");
  else basics.push("予約が必要かチェック");
  return basics.join(" ／ ");
}

function renderPlan(plan) {
  $("planDate").textContent = `${plan.dateLabel} ・ ${plan.startTime} スタート ・ ${plan.companyName}${plan.kidFriendly ? "（子どもと一緒）" : ""}`;
  $("planTitle").textContent = plan.title;
  const capText = plan.budgetCap >= 20000 ? "予算自由" : `ひとり ${yen(plan.budgetCap)} 以内`;
  const warning = plan.estimatedCost.exceeds ? "｜予算を超える可能性があります" : "";
  const peopleLabel = plan.people >= 6 ? "6人以上" : `${plan.people}人`;
  const transportName = plan.transportName || transportNames[plan.transport] || transportNames.transit;
  const travelLimit = plan.travelLimit || 30;
  $("planSubtitle").textContent = `${peopleLabel}で ${plan.moodName}｜${transportName}・片道${travelLimit}分以内｜${capText}${warning}`;
  $("estimatedBudget").textContent = `約 ${yen(plan.estimatedCost.perPerson)} / 人`;
  $("groupBudget").textContent = `約 ${yen(plan.estimatedCost.group)}`;
  $("plannedDuration").textContent = plan.durationName;
  $("planArea").textContent = plan.area;
  $("travelCondition").textContent = `${transportName} / ${travelLimit}分以内`;
  $("rainPlan").textContent = `雨なら「${plan.rainPlan.title}」に変更。`;
  $("rainSearch").href = mapSearch(plan.area, plan.rainPlan.query);
  $("checklist").textContent = plan.checklist;
  $("itinerary").replaceChildren(...plan.stops.map(renderStop));
  $("savePlanButton").classList.toggle("saved", savedPlans.some((item) => item.id === plan.id));
  $("savePlanButton").innerHTML = savedPlans.some((item) => item.id === plan.id)
    ? "♥ <span>保存済み</span>"
    : "♡ <span>保存する</span>";
}

function renderStop(stop) {
  const article = document.createElement("article");
  article.className = "itinerary-item";
  const time = document.createElement("time");
  time.className = "time";
  time.textContent = stop.time;
  const dot = document.createElement("span");
  dot.className = "timeline-dot";
  dot.setAttribute("aria-hidden", "true");
  const icon = document.createElement("span");
  icon.className = "activity-icon";
  icon.textContent = stop.icon;
  icon.setAttribute("aria-hidden", "true");
  const copy = document.createElement("div");
  copy.className = "activity-copy";
  const label = document.createElement("small");
  label.textContent = stop.label;
  const title = document.createElement("h3");
  title.textContent = stop.title;
  const description = document.createElement("p");
  description.textContent = stop.description;
  copy.append(label, title, description);
  const link = document.createElement("a");
  link.className = "map-link";
  link.href = stop.mapUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "地図で候補を見る ↗";
  article.append(time, dot, icon, copy, link);
  return article;
}

function yen(value) {
  return new Intl.NumberFormat("ja-JP").format(value) + "円";
}

function saveActivePlan() {
  if (!activePlan) return;
  const index = savedPlans.findIndex((plan) => plan.id === activePlan.id);
  if (index >= 0) {
    savedPlans.splice(index, 1);
    showToast("保存した計画から削除しました");
  } else {
    savedPlans.unshift(activePlan);
    savedPlans = savedPlans.slice(0, 30);
    showToast("計画を保存しました");
  }
  persistPlans();
  renderPlan(activePlan);
  renderSavedPlans();
}

async function shareActivePlan() {
  if (!activePlan) return;
  const text = formatPlanForSharing(activePlan);
  try {
    if (navigator.share) {
      await navigator.share({ title:activePlan.title, text });
    } else {
      await copyText(text);
      showToast("計画をコピーしました");
    }
  } catch (error) {
    if (error && error.name === "AbortError") return;
    showToast("共有できませんでした。もう一度お試しください。");
  }
}

function formatPlanForSharing(plan) {
  const stops = plan.stops.map((stop) => `${stop.time}　${stop.title}`).join("\n");
  const transportName = plan.transportName || transportNames[plan.transport] || transportNames.transit;
  const travelLimit = plan.travelLimit || 30;
  return `${plan.title}\n${plan.dateLabel} ${plan.startTime} / ${plan.area}\n${plan.people}人・${transportName}・片道${travelLimit}分以内\nひとり約${yen(plan.estimatedCost.perPerson)}\n\n${stops}\n\nよりみちで作成`;
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  if (!copied) throw new Error("Copy failed");
}

function renderSavedPlans() {
  const container = $("savedPlans");
  container.replaceChildren();
  $("savedEmpty").classList.toggle("hidden", savedPlans.length > 0);
  savedPlans.forEach((plan) => {
    const card = document.createElement("article");
    card.className = "saved-plan";
    const top = document.createElement("div");
    top.className = "saved-plan-top";
    const info = document.createElement("div");
    const date = document.createElement("time");
    date.textContent = `${plan.dateLabel} ・ ${plan.area}`;
    const title = document.createElement("h2");
    title.textContent = plan.title;
    const detail = document.createElement("p");
    detail.textContent = `${plan.companyName} ${plan.people}人 ・ ${plan.durationName} ・ 約${yen(plan.estimatedCost.perPerson)}/人`;
    info.append(date, title, detail);
    top.append(info);
    const actions = document.createElement("div");
    actions.className = "saved-plan-actions";
    const viewButton = document.createElement("button");
    viewButton.textContent = "プランを見る";
    viewButton.addEventListener("click", () => {
      activePlan = plan;
      renderPlan(plan);
      $("resultsSection").classList.remove("hidden");
      switchView("planner");
      $("resultsSection").scrollIntoView({ behavior:"smooth", block:"start" });
    });
    const mapLink = document.createElement("a");
    mapLink.href = directionsSearch(plan.area, plan.stops[0].query, plan.transport || "transit");
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
    mapLink.textContent = "地図を開く ↗";
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-plan";
    deleteButton.textContent = "削除";
    deleteButton.addEventListener("click", () => {
      savedPlans = savedPlans.filter((item) => item.id !== plan.id);
      persistPlans();
      renderSavedPlans();
      if (activePlan && activePlan.id === plan.id) renderPlan(activePlan);
      showToast("計画を削除しました");
    });
    actions.append(viewButton, mapLink, deleteButton);
    card.append(top, actions);
    container.appendChild(card);
  });
}

function switchView(view) {
  $("plannerView").classList.toggle("hidden", view !== "planner");
  $("savedView").classList.toggle("hidden", view !== "saved");
  document.querySelectorAll(".nav-button").forEach((button) =>
    button.classList.toggle("active", button.dataset.view === view)
  );
  if (view === "saved") renderSavedPlans();
  window.scrollTo({ top:0, behavior:"smooth" });
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

initialize();