/* Cambridge IELTS Listening Paraphrases — 269 Pairs across 30 Days
   IELTS Warriors Design: Forest Green (#0e332d) · White · Crimson Red (#be123c) */
(function () {
  'use strict';

  const DATA = [
    [1, "max", "no more than"],
    [2, "understanding", "learn about"],
    [3, "information", "everything you need to know"],
    [4, "club members", "members / join the club"],
    [5, "all inclusive", "everything's included"],
    [6, "useful", "really good / helpful"],
    [7, "at the end of the course", "on completion of the course"],
    [8, "bring", "need to bring / might want to bring"],
    [9, "suitable clothing", "swimming trunks, old trainers"],
    [10, "course participants", "people"],
    [11, "travel expenses", "transport costs"],
    [12, "expect to get", "make sure ... covered"],
    [13, "difficult", "impatient / unhappy"],
    [14, "dealing with", "work with"],
    [15, "very shy", "could hardly speak"],
    [16, "basic kit", "just the essentials"],
    [17, "always", "at all times"],
    [18, "carry", "have with them"],
    [19, "permission", "approval"],
    [20, "quickly", "without wasting any time"],
    [21, "well-organised", "kept in good order"],
    [22, "flexible", "willing to do whatever is asked"],
    [23, "quickly", "swift pace"],
    [24, "broad", "wide-ranging"],
    [25, "issues", "things / threats"],
    [26, "type", "more long-term"],
    [27, "new technology", "improvements in systems, robots"],
    [28, "large range", "so many"],
    [29, "specialists", "experts"],
    [30, "range", "different backgrounds"],
    [31, "insufficient", "didn't ... much"],
    [32, "evidence", "information"],
    [33, "rather outdated", "showing its age"],
    [34, "predictable", "obvious"],
    [35, "useful", "get anything out of it"],
    [36, "clear explanation", "well-written summary"],
    [37, "problems", "issues"],
    [38, "very specialist", "way above my head"],
    [39, "not balanced", "one-sided"],
    [40, "account", "picture"],
    [41, "resources", "natural resource"],
    [42, "essential", "without which ... could not exist"],
    [43, "growth", "start producing"],
    [44, "adjusted", "change"],
    [45, "increasing", "rising"],
    [46, "decreasing", "falling"],
    [47, "near", "around"],
    [48, "only grows", "can't be grown ... only"],
    [49, "after production", "when we've finished using them"],
    [50, "lack of", "very little"],
    [51, "danger", "vulnerable / threat"],
    [52, "new", "last few years / recent"],
    [53, "extreme", "extreme types"],
    [54, "events", "hit by"],
    [55, "less ... than", "not anything like as ... compared with"],
    [56, "wild flower", "wild plant with yellow flowers"],
    [57, "has rubber", "contain rubber"],
    [58, "many locations", "all sorts of places"],
    [59, "does not require", "don't need"],
    [60, "good", "rich"],
    [61, "trained", "did her training"],
    [62, "bring", "take ... to the class"],
    [63, "used as presents", "make really good presents"],
    [64, "only natural", "all made out of natural"],
    [65, "apron", "something to protect their clothing"],
    [66, "old", "that you don't use any more"],
    [67, "beginners", "learn how to"],
    [68, "use", "how to use"],
    [69, "put up a shelf", "fixing a shelf to a wall"],
    [70, "Don't worry about getting lost", "don't even need to take a map"],
    [71, "ruins", "just a pile of stones"],
    [72, "certain building", "a castle"],
    [73, "on the site of", "situated where there was once"],
    [74, "older structure", "seventeenth century hunting lodge"],
    [75, "exhibition", "history of the mine, photos"],
    [76, "baths", "bathhouse / tin baths"],
    [77, "early tools", "hand implements"],
    [78, "vehicles", "wagons"],
    [79, "accessed", "approached"],
    [80, "ponies", "field with ponies"],
    [81, "education centre", "where school groups go"],
    [82, "new information", "hadn't realised / had no idea"],
    [83, "number of diseases", "more than 200 different diseases"],
    [84, "contaminated food", "unsafe food"],
    [85, "result of", "partly because"],
    [86, "treating animals with antibiotics", "animals are treated with antibiotics"],
    [87, "project aiming to prevent", "project to prevent"],
    [88, "food fraud", "incorrect information to consumers"],
    [89, "variety of", "so many different"],
    [90, "dietary requirements", "religious rules, vegetarians, vegans"],
    [91, "multiple tests", "tests ... at different stages"],
    [92, "food items", "food's journey"],
    [93, "recommend", "would be a good topic"],
    [94, "sustainable fishing", "keeping seafood stocks up"],
    [95, "global differences", "variety around the world"],
    [96, "consumption", "eating habits"],
    [97, "initial aim", "wanted to create"],
    [98, "easy to decide on", "made up our minds pretty quickly"],
    [99, "guidelines provided", "handout with advice"],
    [100, "helped by", "very useful"],
    [101, "selecting", "decided to use"],
    [102, "new ingredient", "never tasted before"],
    [103, "challenging", "harder than I expected"],
    [104, "enjoyable", "had a lot of fun"],
    [105, "challenges / problems", "issues"],
    [106, "worst", "among the greatest threats"],
    [107, "being introduced", "imposing"],
    [108, "reduce numbers", "deter enough people"],
    [109, "limit", "limit / manageable level"],
    [110, "nearby port", "port of Zeebrugge"],
    [111, "many shops", "shops"],
    [112, "stocking", "selling"],
    [113, "managing", "control"],
    [114, "arrivals", "entries to the port"],
    [115, "perception", "image / perceived"],
    [116, "associated with", "perceived as"],
    [117, "assumption", "survey showed / don't realise"],
    [118, "too many", "lots of"],
    [119, "elderly", "retirees / older generations"],
    [120, "younger customers", "age range of 21 to 45"],
    [121, "wide range", "variety"],
    [122, "diverse selection of food", "updated menus"],
    [123, "reliable", "can be relied upon"],
    [124, "providing", "guarantee"],
    [125, "marketing", "TV ads / social media"],
    [126, "high quality", "first rate"],
    [127, "ferries depart", "ferry leaving"],
    [128, "a little less than", "just under"],
    [129, "cancellation", "cancel"],
    [130, "receive", "give"],
    [131, "required", "you just need to provide"],
    [132, "children", "kids"],
    [133, "try to see", "keeping a lookout for"],
    [134, "if time", "rather than hang around"],
    [135, "visit", "go"],
    [136, "nearby village", "village nearby"],
    [137, "popularity", "continues to grow"],
    [138, "freshly made", "prepared in front of them"],
    [139, "unusual food", "something different"],
    [140, "new businesses", "start"],
    [141, "second-hand equipment", "hobs and fridges second hand"],
    [142, "it's best to", "I'd try to"],
    [143, "presentation", "how you're going to serve it"],
    [144, "important factor", "got to look attractive"],
    [145, "very long hours", "working til midnight"],
    [146, "too expensive", "price was so high"],
    [147, "took a long time", "more than 15 minutes"],
    [148, "meals", "dishes"],
    [149, "permit to sell food", "special licence"],
    [150, "difficult", "complicated process"],
    [151, "often used imprecisely", "deliberately vague"],
    [152, "definitions", "difference"],
    [153, "long-lasting", "lasts a long time"],
    [154, "easy to recycle", "can be recycled"],
    [155, "involves few chemicals", "doesn't use many chemicals"],
    [156, "less environmental damage", "better for the environment"],
    [157, "livestock", "cattle"],
    [158, "disagree", "wasn't convinced / couldn't find any evidence"],
    [159, "chemicals", "dissolving agents"],
    [160, "reused", "used again"],
    [161, "least sustainable", "doesn't compare favourably"],
    [162, "in a certain way", "only organic"],
    [163, "fuel efficient", "half as much energy"],
    [164, "wholly sustainable", "fundamentally sustainable"],
    [165, "source", "cork trees"],
    [166, "health benefits", "protect from the sun, antibacterial"],
    [167, "additional", "also"],
    [168, "causes harm", "harmful"],
    [169, "introduces", "bring"],
    [170, "takes food from", "losing their sources of food"],
    [171, "threatens", "puts its survival at risk"],
    [172, "entire", "ecosystem"],
    [173, "accidentally", "accidental"],
    [174, "returning", "come back"],
    [175, "intentionally", "deliberately / intentional"],
    [176, "pest control", "control pests"],
    [177, "damaging", "destroying"],
    [178, "widespread", "found all over"],
    [179, "poisonous", "toxic at every stage, they will die"],
    [180, "popular among gardeners", "considered it beautiful"],
    [181, "prevent from reaching", "block out"],
    [182, "native plants", "native wild flowers"],
    [183, "reduce sources of food", "outcompeted, eat the same food"],
    [184, "spread", "carry"],
    [185, "kills", "deadly to"],
    [186, "understand", "learning about"],
    [187, "impact", "negative impact"],
    [188, "national", "for the whole country"],
    [189, "track", "keep track of"],
    [190, "asking the public", "public ... should be encouraged"],
    [191, "report them", "report when and where"],
    [192, "today's journey", "how did you get into town today"],
    [193, "used", "I'm on"],
    [194, "purpose", "reason"],
    [195, "visited", "been to"],
    [196, "looking for", "on my way to buy"],
    [197, "collecting", "pick up / ready for collection"],
    [198, "repair", "get it fixed"],
    [199, "preferred", "choose / prefer"],
    [200, "excellent service", "what I like best is the service"],
    [201, "too many places", "too many of them"],
    [202, "selling", "shops"],
    [203, "would like more", "nice to have a choice"],
    [204, "likes best", "favourite thing"],
    [205, "unnecessary", "can't see any advantage"],
    [206, "promote", "raised our corporate profile"],
    [207, "all members", "every member"],
    [208, "exhibiting companies", "your organisation"],
    [209, "food", "grocery chains"],
    [210, "clothing", "fashion outlets"],
    [211, "unexpectedly", "rather to his surprise"],
    [212, "rapid expansion", "in a remarkably short time, 76 restaurants"],
    [213, "charities", "organisations helping those in need"],
    [214, "contributions", "donations"],
    [215, "global", "around the world"],
    [216, "business experiences", "business practices"],
    [217, "job seekers", "people gain employment"],
    [218, "supporting", "helping"],
    [219, "changing markets", "new directions"],
    [220, "developing", "turned around"],
    [221, "personal problems", "obstacles in people's own lives"],
    [222, "dealing with", "overcome"],
    [223, "concerned about", "a bit concerned / a lot of work"],
    [224, "suitable examples", "specific cases"],
    [225, "family groups", "different generations living together"],
    [226, "single people", "accommodation for one person"],
    [227, "old people", "the elderly"],
    [228, "demand be met", "meeting that demand"],
    [229, "tall buildings", "multi-storey apartment blocks"],
    [230, "constructing", "building up"],
    [231, "city residents", "urban high-rise"],
    [232, "beneficial", "greatly improve how you feel"],
    [233, "encourage creativity", "new ideas get generated"],
    [234, "moveable", "can be adapted"],
    [235, "new members of a household", "elderly relative moves in"],
    [236, "existing members", "children ... live with their parents"],
    [237, "unnecessary anxiety", "worry about conditions which aren't serious"],
    [238, "environmental benefits", "better for the planet"],
    [239, "restriction of cars", "cars had to be left outside"],
    [240, "certain areas", "pedestrianised area"],
    [241, "cause problems for others", "wouldn't be so good for people"],
    [242, "retired people", "older people no longer working"],
    [243, "share a project", "doing something together"],
    [244, "surgical patients", "patients who undergo surgery"],
    [245, "discomfort", "feel uncomfortable"],
    [246, "unwelcome changes", "routine disturbed"],
    [247, "current strategies", "main strategy"],
    [248, "pain relief", "medication to control pain"],
    [249, "reviewed", "assess"],
    [250, "data", "evidence"],
    [251, "about 100", "nearly a hundred"],
    [252, "sense of wellbeing", "happier and more satisfied"],
    [253, "reduced", "shorter"],
    [254, "effect", "quality"],
    [255, "mostly", "more often"],
    [256, "played through", "mode of delivery"],
    [257, "absence or low levels", "no feelings ... only slight"],
    [258, "medical records", "medical notes"],
    [259, "confirmed", "cross-checked"],
    [260, "needed less", "didn't need as much"],
    [261, "best results", "positive effects were greater"],
    [262, "concluded", "came to the conclusion"],
    [263, "served as", "worked by"],
    [264, "recommend", "should be available"],
    [265, "all surgical patients", "all patients undergoing operations"],
    [266, "sounds from", "recordings taken from"],
    [267, "future study", "next research"],
    [268, "investigate", "focus on"],
    [269, "best", "most appropriate"]
  ];

  const TOTAL_DAYS = 30;
  const STORAGE_KEY = 'ielts_lp_done_v1';
  let currentDay = 1;
  let currentRange = 'all';
  let fontSize = 16;
  let hideAnswers = false;

  function getDoneDays() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveDoneDays(arr) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (_) {}
  }

  function getDayItems(day) {
    const start = (day - 1) * 9;
    return DATA.slice(start, start + 9);
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function hideAllViews() {
    document.querySelectorAll('.view-screen').forEach(function (v) {
      v.classList.remove('active-view');
    });
  }

  function renderGrid() {
    const grid = document.getElementById('lp-days-grid');
    if (!grid) return;
    const done = getDoneDays();
    let startD = 1, endD = TOTAL_DAYS;
    if (currentRange === '1-10') { startD = 1; endD = 10; }
    else if (currentRange === '11-20') { startD = 11; endD = 20; }
    else if (currentRange === '21-30') { startD = 21; endD = 30; }

    let html = '';
    for (let d = startD; d <= endD; d++) {
      const isDone = done.includes(d);
      const count = getDayItems(d).length;
      html += `<button type="button" class="lp-day-btn${isDone ? ' is-done' : ''}" aria-pressed="${isDone ? 'true' : 'false'}" onclick="window.ListeningParaphrases.openDay(${d})" title="Day ${d} (${count} paraphrases)">${d}</button>`;
    }
    grid.innerHTML = html;

    document.querySelectorAll('#listening-paraphrase-view .lp-filter-pill').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.range === currentRange);
    });

    const pct = Math.round((done.length / TOTAL_DAYS) * 100);
    const pctEl = document.getElementById('lp-progress-pct');
    const barEl = document.getElementById('lp-progress-bar');
    const txtEl = document.getElementById('lp-progress-text');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = done.length + ' of ' + TOTAL_DAYS + ' days done';
  }

  function filterRange(range) {
    currentRange = range || 'all';
    renderGrid();
  }

  function openNextDay() {
    const done = getDoneDays();
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (!done.includes(d)) { openDay(d); return; }
    }
    openDay(1);
  }

  function syncMarkDoneBtn(day) {
    const btn = document.getElementById('lp-mark-done-btn');
    if (!btn) return;
    const isDone = getDoneDays().includes(day);
    if (isDone) {
      btn.textContent = '✓ Marked as Done';
      btn.classList.add('is-done');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.textContent = 'Mark as Done';
      btn.classList.remove('is-done');
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  function renderDayTable(filterText) {
    const tbody = document.getElementById('lp-table-body');
    const table = document.getElementById('lp-table');
    if (!tbody || !table) return;
    const items = getDayItems(currentDay);
    const q = (filterText || '').trim().toLowerCase();
    const filtered = q
      ? items.filter(function (row) {
          return String(row[0]).includes(q) || row[1].toLowerCase().includes(q) || row[2].toLowerCase().includes(q);
        })
      : items;

    table.classList.toggle('lp-hide-ans', hideAnswers);

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="3" class="lp-empty">No matching paraphrases in Day ' + currentDay + '.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (row) {
      return `<tr><td class="lp-num">${row[0]}</td><td class="lp-q">${esc(row[1])}</td><td class="lp-a" onclick="this.classList.toggle('is-revealed')" title="${hideAnswers ? 'Tap to reveal' : ''}">${esc(row[2])}</td></tr>`;
    }).join('');
  }

  function openHub() {
    hideAllViews();
    const v = document.getElementById('listening-paraphrase-view');
    if (v) v.classList.add('active-view');
    renderGrid();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToListening() {
    hideAllViews();
    const v = document.getElementById('listening-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay(day) {
    currentDay = Math.max(1, Math.min(TOTAL_DAYS, Number(day) || 1));
    hideAllViews();
    const v = document.getElementById('lp-day-view');
    if (v) v.classList.add('active-view');

    const items = getDayItems(currentDay);
    const first = items[0] ? items[0][0] : 1;
    const last = items[items.length - 1] ? items[items.length - 1][0] : first;

    const ey = document.getElementById('lp-day-eyebrow');
    const ti = document.getElementById('lp-day-title');
    const sub = document.getElementById('lp-day-sub');
    const sr = document.getElementById('lp-search-input');
    const hc = document.getElementById('lp-hide-cb');
    const prevBtn = document.getElementById('lp-prev-day-btn');
    const nextBtn = document.getElementById('lp-next-day-btn');

    if (ey) ey.textContent = `CAMBRIDGE IELTS LISTENING · DAY ${currentDay} OF ${TOTAL_DAYS}`;
    if (ti) ti.textContent = `Day ${currentDay}: Listening Paraphrases`;
    if (sub) sub.textContent = `Paraphrases #${first}–#${last} (${items.length} pairs) · Question wording vs. Audio wording`;
    if (sr) sr.value = '';
    if (hc) hc.checked = hideAnswers;
    if (prevBtn) prevBtn.disabled = currentDay <= 1;
    if (nextBtn) nextBtn.disabled = currentDay >= TOTAL_DAYS;

    applyFontSize();
    syncMarkDoneBtn(currentDay);
    renderDayTable('');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function toggleHideAnswers(checked) {
    hideAnswers = !!checked;
    const table = document.getElementById('lp-table');
    if (table) {
      table.classList.toggle('lp-hide-ans', hideAnswers);
      table.querySelectorAll('.is-revealed').forEach(function (el) {
        el.classList.remove('is-revealed');
      });
    }
  }

  function searchDay(val) {
    renderDayTable(val);
  }

  function toggleDone() {
    let done = getDoneDays();
    if (done.includes(currentDay)) {
      done = done.filter(function (d) { return d !== currentDay; });
    } else {
      done.push(currentDay);
    }
    saveDoneDays(done);
    syncMarkDoneBtn(currentDay);
    renderGrid();
  }

  function applyFontSize() {
    const sheet = document.getElementById('lp-sheet');
    if (sheet) sheet.style.setProperty('--lp-fs', fontSize + 'px');
  }

  function adjustFont(delta) {
    fontSize = Math.max(13, Math.min(22, fontSize + delta));
    applyFontSize();
  }

  window.ListeningParaphrases = {
    openHub,
    backToListening,
    openDay,
    openNextDay,
    filterRange,
    toggleHideAnswers,
    searchDay,
    toggleDone,
    adjustFont
  };
})();
