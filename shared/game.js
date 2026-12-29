/* ==========================================================
   STIX: shared game code
   Every game page loads this file and calls SticksGame.init().
   A fix or change here applies to every mode.
   ========================================================== */
(function(){
  var MAP = {0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg"};
  var SEGS = "abcdefg".split("");
  var lookup = {};
  Object.keys(MAP).forEach(function(n){ lookup[MAP[n].split("").sort().join("")] = n; });

  /* ---- Daily puzzle helpers ---- */
  function hashStr(s){
    var h = 2166136261;
    for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed){
    var a = seed >>> 0;
    return function(){
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /* Current date (YYYY-MM-DD) and seconds since midnight in the daily time zone. */
  function zonedNow(tz){
    var opts = {hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit",
                hour: "2-digit", minute: "2-digit", second: "2-digit"};
    var f;
    try { opts.timeZone = tz; f = new Intl.DateTimeFormat("en-US", opts); }
    catch (e) { delete opts.timeZone; f = new Intl.DateTimeFormat("en-US", opts); }
    var o = {};
    f.formatToParts(new Date()).forEach(function(p){ o[p.type] = p.value; });
    return { key: o.year + "-" + o.month + "-" + o.day, secs: (+o.hour % 24) * 3600 + (+o.minute) * 60 + (+o.second) };
  }
  function dayNumber(key){ var p = key.split("-"); return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000); }
  function prettyDate(key){
    var p = key.split("-");
    return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).toLocaleDateString("en-US", {month: "long", day: "numeric", timeZone: "UTC"});
  }
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function keyFromDay(n){
    var d = new Date(n * 86400000);
    return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
  }

  /* ---- Holiday helpers ---- */
  function holidayDay(h, year){
    var d = h.date;
    if (d.nth){
      var first = new Date(Date.UTC(year, d.month - 1, 1)).getUTCDay();
      var day = 1 + ((d.weekday - first + 7) % 7) + (d.nth - 1) * 7;
      return Date.UTC(year, d.month - 1, day) / 86400000;
    }
    return Date.UTC(year, d.month - 1, d.day) / 86400000;
  }
  /* Finds the holiday (if any) whose window includes the given date. */
  function findHoliday(list, key){
    var day = dayNumber(key), year = +key.slice(0, 4);
    for (var y = year - 1; y <= year + 1; y++){
      for (var i = 0; i < list.length; i++){
        var h = list[i];
        if (!h.questions || !h.questions.length) continue;
        var d = holidayDay(h, y), start = d - (h.daysBefore || 0), end = d + (h.daysAfter || 0);
        if (day >= start && day <= end) return {h: h, start: start, year: y};
      }
    }
    return null;
  }
  function localKey(){
    var n = new Date();
    return n.getFullYear() + "-" + pad(n.getMonth() + 1) + "-" + pad(n.getDate());
  }

  /* ---- Confetti: stick-shaped pieces that rain down after a correct answer ---- */
  function confetti(){
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50";
    var ctx = cv.getContext && cv.getContext("2d");
    if (!ctx) return;
    document.body.appendChild(cv);
    var dpr = window.devicePixelRatio || 1, W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var colors = ["#e6b25c", "#3fb07a", "#e0ac2b", "#c98a3b", "#2f8f5b", "#f2f5f1", "#d9764a"];
    var parts = [], begin = null, SPAWN_MS = 1500;
    function spawn(n){
      for (var i = 0; i < n; i++){
        parts.push({x: Math.random() * W, y: -20 - Math.random() * 40, w: 4 + Math.random() * 3, h: 10 + Math.random() * 8,
          vy: 3 + Math.random() * 3.5, vx: (Math.random() - 0.5) * 1.2, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3,
          sway: Math.random() * 6.28, color: colors[Math.floor(Math.random() * colors.length)]});
      }
    }
    function frame(now){
      if (begin === null) begin = now;
      var t = now - begin;
      if (t < SPAWN_MS) spawn(4);
      ctx.clearRect(0, 0, W, H);
      parts = parts.filter(function(p){ return p.y < H + 30; });
      parts.forEach(function(p){
        p.sway += 0.05; p.x += p.vx + Math.sin(p.sway); p.y += p.vy; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (t < SPAWN_MS || parts.length) window.requestAnimationFrame(frame);
      else if (cv.parentNode) cv.parentNode.removeChild(cv);
    }
    window.requestAnimationFrame(frame);
  }

  function init(opts){
    opts = opts || {};
    var app = document.getElementById("app");
    var CFG = window.STICKS_CONFIG;
    if (!CFG){
      app.innerHTML = "<p>Could not load data/config.js. Make sure the data folder sits next to this page.</p>";
      return;
    }
    var showQuestion = opts.showQuestion !== false;
    var MIN_DIGITS = CFG.minAnswerDigits || 1, MAX_DIGITS = CFG.maxAnswerDigits || 9;
    function fitsDigits(q){ var n = String(q.answer).length; return n >= MIN_DIGITS && n <= MAX_DIGITS; }
    var QUESTIONS = showQuestion ? (window.STICKS_QUESTIONS || []).filter(fitsDigits) : [];
    var HOLIDAYS = (showQuestion && CFG.holidayQuestions !== false) ? (window.STICKS_HOLIDAYS || []).map(function(h){
      return {name: h.name, emoji: h.emoji, date: h.date, daysBefore: h.daysBefore, daysAfter: h.daysAfter, questions: (h.questions || []).filter(fitsDigits)};
    }) : [];
    var fallbackDigits = (showQuestion ? CFG.randomDigits : CFG.hardModeDigits) || 3;
    var LIVES = CFG.lives || 6;
    var BASE_BUDGET = (CFG.stickBudget === undefined) ? "exact" : CFG.stickBudget;
    var HINT_COST = (CFG.hintCost === undefined) ? 1 : CFG.hintCost;
    var DAILY = !!opts.daily, TZ = CFG.dailyTimeZone || "America/Chicago";
    var today = DAILY ? zonedNow(TZ) : null;
    var storeKey = DAILY ? "sticks-daily-" + (showQuestion ? "normal" : "hard") + "-" + today.key : "";
    var streakKey = DAILY ? "sticks-streak-" + (showQuestion ? "normal" : "hard") : "", streakCount = 0;
    var introText = opts.intro || "";
    if (DAILY) introText += " Today\u2019s puzzle: " + prettyDate(today.key) + ".";

    var TOPICS = !!opts.topics && showQuestion && !DAILY;

    app.innerHTML =
      '<div class="topbar"><a class="back" href="index.html">← Home</a><span id="helpslot"></span></div>' +
      '<h1>' + (opts.title || "Stix") + '</h1>' +
      '<p class="sub">' + introText + '</p>' +
      (TOPICS ? '<div class="topic"><label for="topic">Topic</label><select id="topic"></select></div>' : '') +
      (showQuestion ? '<div class="q" id="question" aria-live="polite"></div>' : '') +
      '<section class="board" aria-label="Game board">' +
        '<div class="stats"><div>Sticks left: <b id="left"></b></div><div>Lives: <b id="lives"></b></div></div>' +
        '<div class="digits" id="digits"></div>' +
        '<p class="hintline" id="hintline" aria-live="polite"></p>' +
        '<div class="actions">' +
          '<button class="btn" id="hint">Hint</button>' +
          '<button class="btn" id="clear">Clear sticks</button>' +
          '<button class="btn main" id="submit" disabled>Submit guess</button>' +
        '</div>' +
        '<p id="msg" role="status" aria-live="polite"></p>' +
      '</section>' +
      '<h2>Your guesses</h2><div id="history"></div>' +
      '<h2>How it works</h2>' +
      '<p class="rules">Tap a slot to place or remove a stick. Every digit is drawn like a calculator display, so a <b>0</b> takes 6 sticks, a <b>1</b> takes 2 and an <b>8</b> takes 7. After each guess, <b>green</b> means the right digit in the right place, <b>yellow</b> means the digit is in the answer but elsewhere, and <b>gray</b> means it isn’t in the answer. A wrong guess costs one life.</p>';

    var $ = function(id){ return app.querySelector("#" + id); };
    if (window.SticksHelp) window.SticksHelp.mount($("helpslot"), {page: DAILY ? "daily" : "unlimited", hasQuestion: showQuestion, topics: TOPICS});
    var digitsEl = $("digits"), leftEl = $("left"), livesEl = $("lives"), submitEl = $("submit"),
        clearEl = $("clear"), msgEl = $("msg"), histEl = $("history"), qEl = $("question"),
        hintBtn = $("hint"), hintLine = $("hintline");
    var target, digitCount, budget, livesLeft, guesses, state, over, current, hintUsed, holiday = null, queuePool = null, queue = [];
    var readEls = [], segEls = [];

    /* ---- Choosing the question or number ---- */
    /* Unlimited mode: every regular question and every holiday question,
       in any order, no matter what day it is. */
    var allPool = QUESTIONS.map(function(q){ return {q: q, h: null, c: q.category || ""}; });
    HOLIDAYS.forEach(function(h){ h.questions.forEach(function(q){ allPool.push({q: q, h: h, c: "Holidays"}); }); });
    var topic = "all";

    function poolForTopic(){
      if (topic === "all") return allPool;
      var p = allPool.filter(function(i){ return i.c === topic; });
      return p.length ? p : allPool;
    }

    function nextQuestion(){
      var pool = poolForTopic();
      if (!pool.length) return null;
      if (!queue.length){
        queue = pool.slice();
        if (CFG.shuffleQuestions !== false){
          for (var i = queue.length - 1; i > 0; i--){
            var j = Math.floor(Math.random() * (i + 1)), t = queue[i]; queue[i] = queue[j]; queue[j] = t;
          }
        }
      }
      var item = queue.shift();
      holiday = item.h;
      return item.q;
    }

    /* Same question for everyone on a given day. Each pass through the list
       uses every question once, in an order that is fixed by the pass number. */
    function dailyQuestion(){
      var day = dayNumber(today.key), found = findHoliday(HOLIDAYS, today.key);
      var pool = found ? found.h.questions : QUESTIONS, seed = found ? "sticks-holiday-" + found.h.name + "-" + found.year : null;
      var N = pool.length;
      if (!N) return null;
      var pos, cycle = Math.floor(day / N);
      if (found){ holiday = found.h; pos = (day - found.start) % N; }
      else { pos = day % N; seed = "sticks-cycle-" + cycle; }
      var order = [], i;
      for (i = 0; i < N; i++) order.push(i);
      var r = rng(hashStr(seed));
      for (i = N - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
      return pool[order[pos]];
    }

    function hintText(){
      var h = 0, v = 0;
      target.forEach(function(d){ MAP[d].split("").forEach(function(s){ if ("adg".indexOf(s) > -1) h++; else v++; }); });
      return "Hint: " + h + " horizontal and " + v + " vertical sticks.";
    }

    /* ---- Daily progress is saved in the browser so a refresh can't reset it ---- */
    function saveDaily(){
      if (!DAILY) return;
      try { localStorage.setItem(storeKey, JSON.stringify({guesses: guesses, lives: livesLeft, hint: hintUsed, over: over})); } catch (e) {}
    }

    function restore(){
      var saved = null;
      try {
        for (var k = localStorage.length - 1; k >= 0; k--){
          var key = localStorage.key(k);
          if (key && key.indexOf("sticks-daily-") === 0 && key.indexOf(today.key) === -1) localStorage.removeItem(key);
        }
        var raw = localStorage.getItem(storeKey);
        if (raw) saved = JSON.parse(raw);
      } catch (e) { return; }
      if (!saved || !saved.guesses || !saved.guesses.every(function(s){ return typeof s === "string" && s.length === digitCount; })) return;
      saved.guesses.forEach(function(gs){ var g = gs.split(""); addRow(g, score(g, target)); guesses.push(gs); });
      livesLeft = saved.lives; hintUsed = !!saved.hint;
      if (hintUsed) hintLine.textContent = hintText();
      if (saved.over){
        over = true;
        var won = guesses.length && guesses[guesses.length - 1] === target.join("");
        endRound(won ? "Correct! You got it in " + guesses.length + (guesses.length === 1 ? " guess." : " guesses.")
                     : "Out of lives. The answer was " + target.join("") + ".");
      }
      render();
    }

    function updateCountdown(){
      var now = zonedNow(TZ);
      if (now.key !== today.key){ location.reload(); return; }
      var left = Math.max(0, 86400 - now.secs), el = app.querySelector("#countdown");
      if (el) el.textContent = "Next puzzle in " + pad(Math.floor(left / 3600)) + ":" + pad(Math.floor(left % 3600 / 60)) + ":" + pad(left % 60) + ".";
    }

    /* ---- Streaks: consecutive days won, kept in this browser (no account needed) ---- */
    function isWon(){ return guesses.length > 0 && guesses[guesses.length - 1] === target.join(""); }
    function readStreak(){
      try {
        var s = JSON.parse(localStorage.getItem(streakKey));
        if (s && typeof s.count === "number" && typeof s.last === "string") return s;
      } catch (e) {}
      return null;
    }
    function recordWin(){
      var s = readStreak();
      if (s && s.last === today.key) return s.count;
      var count = (s && s.last === keyFromDay(dayNumber(today.key) - 1)) ? s.count + 1 : 1;
      try { localStorage.setItem(streakKey, JSON.stringify({last: today.key, count: count})); } catch (e) {}
      return count;
    }

    /* ---- Sharing (daily modes) ---- */
    function shareText(){
      var won = guesses.length && guesses[guesses.length - 1] === target.join("");
      var icons = {hit: "\uD83D\uDFE9", near: "\uD83D\uDFE8", miss: "\u2B1B"};
      var lines = [
        (showQuestion ? "Stix Daily: Normal" : "Stix Daily: Hard") + (holiday ? " " + holiday.emoji : ""),
        prettyDate(today.key) + " \u00B7 " + (won ? guesses.length : "X") + "/" + LIVES + (hintUsed ? " \u00B7 hint used" : "") +
          (won && streakCount ? " \u00B7 \uD83D\uDD25 " + streakCount + "-day streak" : "")
      ];
      guesses.forEach(function(gs){
        lines.push(score(gs.split(""), target).map(function(r){ return icons[r]; }).join(""));
      });
      lines.push(location.origin && location.origin !== "null" ? location.origin + location.pathname.replace(/[^\/]*$/, "") : location.href);
      return lines.join("\n");
    }

    function shareResults(){
      var text = shareText(), note = app.querySelector("#sharemsg");
      function manual(){
        note.textContent = "Copy your results from the box:";
        var ta = document.createElement("textarea");
        ta.className = "sharebox"; ta.readOnly = true; ta.rows = guesses.length + 3; ta.value = text;
        note.appendChild(ta); ta.focus(); ta.select();
      }
      function copy(){
        if (navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(text).then(function(){
            note.textContent = "Results copied. Paste them anywhere to share.";
          }, manual);
        } else manual();
      }
      if (navigator.share && window.matchMedia && window.matchMedia("(pointer: coarse)").matches){
        navigator.share({text: text}).catch(function(e){ if (!e || e.name !== "AbortError") copy(); });
      } else copy();
    }

    /* ---- Board ---- */
    function build(){
      digitsEl.innerHTML = ""; readEls = []; segEls = [];
      digitsEl.classList.toggle("compact", digitCount > 3);
      for (var i = 0; i < digitCount; i++){
        var wrap = document.createElement("div"); wrap.className = "digit";
        var cell = document.createElement("div"); cell.className = "cell";
        segEls[i] = {};
        SEGS.forEach(function(s){
          var b = document.createElement("button");
          b.type = "button";
          b.className = "seg " + ("adg".indexOf(s) > -1 ? "h " : "v ") + s;
          b.setAttribute("aria-label", "Digit " + (i + 1) + ", stick " + s);
          b.setAttribute("aria-pressed", "false");
          b.addEventListener("click", (function(idx, seg){ return function(){ toggle(idx, seg); }; })(i, s));
          cell.appendChild(b); segEls[i][s] = b;
        });
        var r = document.createElement("div"); r.className = "read";
        wrap.appendChild(cell); wrap.appendChild(r); digitsEl.appendChild(wrap); readEls.push(r);
      }
    }

    function used(){ var n = 0; state.forEach(function(d){ n += Object.keys(d).length; }); return n; }
    function digitOf(i){ return lookup[Object.keys(state[i]).sort().join("")]; }
    function emptyState(){ var s = []; for (var i = 0; i < digitCount; i++) s.push({}); return s; }
    function say(t){ msgEl.textContent = t; }

    function toggle(i, s){
      if (over) return;
      if (state[i][s]) delete state[i][s];
      else {
        if (used() >= budget){ say("You are out of sticks. Remove one to place another."); return; }
        state[i][s] = true;
      }
      say(""); render();
    }

    function render(){
      var ok = true;
      for (var i = 0; i < digitCount; i++){
        SEGS.forEach(function(s){
          var on = !!state[i][s];
          segEls[i][s].classList.toggle("on", on);
          segEls[i][s].setAttribute("aria-pressed", on);
        });
        var d = digitOf(i), has = Object.keys(state[i]).length > 0;
        readEls[i].textContent = d !== undefined ? d : (has ? "?" : "");
        readEls[i].classList.toggle("bad", d === undefined && has);
        if (d === undefined) ok = false;
      }
      leftEl.textContent = budget - used();
      livesEl.textContent = livesLeft;
      submitEl.disabled = !ok || over;
      hintBtn.disabled = over || (!hintUsed && livesLeft <= HINT_COST);
      hintBtn.textContent = (hintUsed || HINT_COST <= 0) ? "Hint" : "Hint (-" + HINT_COST + (HINT_COST === 1 ? " life)" : " lives)");
    }

    function score(g, t){
      var res = [], pool = {};
      for (var i = 0; i < digitCount; i++){
        res.push("miss");
        if (g[i] === t[i]) res[i] = "hit"; else pool[t[i]] = (pool[t[i]] || 0) + 1;
      }
      for (var j = 0; j < digitCount; j++){
        if (res[j] !== "hit" && pool[g[j]]){ res[j] = "near"; pool[g[j]]--; }
      }
      return res;
    }

    function addRow(g, res){
      if (!guesses.length) histEl.innerHTML = "";
      var row = document.createElement("div"); row.className = "row";
      var label = [];
      for (var i = 0; i < digitCount; i++){
        var t = document.createElement("div"); t.className = "tile " + res[i]; t.textContent = g[i];
        row.appendChild(t);
        label.push(g[i] + " " + ({hit:"correct",near:"wrong place",miss:"not in the answer"})[res[i]]);
      }
      row.setAttribute("aria-label", label.join(", "));
      histEl.appendChild(row);
    }

    function submit(){
      if (over || submitEl.disabled) return;
      var g = []; for (var i = 0; i < digitCount; i++) g.push(digitOf(i));
      var res = score(g, target);
      addRow(g, res); guesses.push(g.join(""));
      if (res.every(function(r){ return r === "hit"; })){
        over = true; endRound("Correct! You got it in " + guesses.length + (guesses.length === 1 ? " guess." : " guesses."));
        confetti();
      } else {
        livesLeft--;
        if (livesLeft <= 0){ over = true; endRound("Out of lives. The answer was " + target.join("") + "."); }
        else { state = emptyState(); say(""); }
      }
      saveDaily();
      render();
    }

    function endRound(text){
      msgEl.textContent = text;
      if (current && current.note){
        var n = document.createElement("span"); n.className = "note"; n.textContent = current.note; msgEl.appendChild(n);
      }
      if (DAILY){
        var st = document.createElement("span"), prev;
        st.className = "streak";
        if (isWon()){
          streakCount = recordWin();
          st.textContent = "\uD83D\uDD25 " + streakCount + "-day streak";
          msgEl.appendChild(st);
        } else if ((prev = readStreak()) && prev.count > 0 && prev.last === keyFromDay(dayNumber(today.key) - 1)){
          st.textContent = "Your " + prev.count + "-day streak has ended.";
          msgEl.appendChild(st);
        }
        var sb = document.createElement("button");
        sb.type = "button"; sb.className = "btn main"; sb.textContent = "Share results";
        sb.style.cssText = "margin-top:12px;width:100%"; sb.addEventListener("click", shareResults);
        var sm = document.createElement("span"); sm.className = "note"; sm.id = "sharemsg";
        msgEl.appendChild(sb); msgEl.appendChild(sm);
        var c = document.createElement("span"); c.className = "note"; c.id = "countdown"; msgEl.appendChild(c);
        updateCountdown(); return;
      }
      var b = document.createElement("button");
      b.className = "btn main"; b.textContent = "Play again"; b.style.cssText = "margin-top:12px;width:100%";
      b.addEventListener("click", start); msgEl.appendChild(b); b.focus();
    }

    function start(){
      var rand = Math.random;
      holiday = null;
      if (DAILY){
        rand = rng(hashStr((showQuestion ? "sticks-normal-" : "sticks-hard-") + today.key));
        current = showQuestion ? dailyQuestion() : null;
      } else {
        current = showQuestion ? nextQuestion() : null;
      }
      if (current){
        target = String(current.answer).split("");
      } else {
        target = [];
        for (var i = 0; i < fallbackDigits; i++) target.push(String(Math.floor(rand() * 10)));
      }
      if (qEl){
        qEl.innerHTML = "";
        if (holiday){
          var tag = document.createElement("span"); tag.className = "holiday"; tag.textContent = holiday.emoji + " " + holiday.name;
          qEl.appendChild(tag);
        }
        var p = document.createElement("p"), s = document.createElement("small");
        p.textContent = current ? current.question : "Guess the hidden number.";
        s.textContent = "The answer has " + target.length + (target.length === 1 ? " digit." : " digits.");
        qEl.appendChild(p); qEl.appendChild(s);
      }
      digitCount = target.length;
      var needed = 0; target.forEach(function(d){ needed += MAP[d].length; });
      budget = (BASE_BUDGET === "exact") ? needed : Math.max(Number(BASE_BUDGET) || 0, needed);
      livesLeft = LIVES; guesses = []; state = emptyState(); over = false; hintUsed = false;
      histEl.innerHTML = '<p class="rules">No guesses yet. Tap a slot to place a stick.</p>';
      hintLine.textContent = "";
      say(""); build(); render();
      if (DAILY) restore();
    }

    /* Topic menu (Unlimited Normal): "All questions" plus each category. */
    if (TOPICS){
      var sel = $("topic"), counts = {}, names = [], saved = null;
      allPool.forEach(function(i){
        if (!i.c) return;
        if (!counts[i.c]){ counts[i.c] = 0; names.push(i.c); }
        counts[i.c]++;
      });
      names.sort();
      try { saved = localStorage.getItem("sticks-topic"); } catch (e) {}
      if (saved && counts[saved]) topic = saved;
      var addOption = function(value, label){
        var o = document.createElement("option"); o.value = value; o.textContent = label; sel.appendChild(o);
      };
      addOption("all", "All questions (" + allPool.length + ")");
      names.forEach(function(n){ addOption(n, n + " (" + counts[n] + ")"); });
      sel.value = topic;
      sel.addEventListener("change", function(){
        topic = sel.value; queue = [];
        try { localStorage.setItem("sticks-topic", topic); } catch (e) {}
        start();
      });
    }

    if (CFG.hintsEnabled === false) hintBtn.style.display = "none";
    hintBtn.addEventListener("click", function(){
      if (over) return;
      if (!hintUsed){
        if (livesLeft <= HINT_COST){ say("You need more than " + HINT_COST + (HINT_COST === 1 ? " life" : " lives") + " left to use a hint."); return; }
        livesLeft -= HINT_COST; hintUsed = true;
      }
      hintLine.textContent = hintText();
      saveDaily();
      render();
    });
    submitEl.addEventListener("click", submit);
    clearEl.addEventListener("click", function(){ if (!over){ state = emptyState(); say(""); render(); } });
    if (DAILY) setInterval(updateCountdown, 1000);
    start();
  }

  window.SticksGame = { init: init };
})();