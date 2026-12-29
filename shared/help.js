/* ==========================================================
   STIX: Help button and pop-up
   Adds a Help button (top left) that opens a window with how to
   play, the sticks needed for each digit, and more. The text reads
   your settings from data/config.js, so it stays accurate when you
   change lives, hint cost and so on.
   ========================================================== */
(function(){
  var MAP = {0:"abcdef",1:"bc",2:"abdeg",3:"abcdg",4:"bcfg",5:"acdfg",6:"acdefg",7:"abc",8:"abcdefg",9:"abcdfg"};
  var RECTS = {a:[5,0,20,5], g:[5,22,20,5], d:[5,45,20,5], f:[0,4,5,19], b:[25,4,5,19], e:[0,27,5,19], c:[25,27,5,19]};

  function esc(s){
    return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; });
  }
  function glyph(d){
    var on = MAP[d], out = '<svg viewBox="0 0 30 50" width="26" height="44" aria-hidden="true" focusable="false">';
    "abcdefg".split("").forEach(function(s){
      var r = RECTS[s];
      out += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="2" style="fill:var(' +
             (on.indexOf(s) > -1 ? "--stick" : "--slot") + ')"/>';
    });
    return out + "</svg>";
  }
  function plural(n, one, many){ return n + " " + (n === 1 ? one : many); }

  function content(o, CFG){
    var lives = CFG.lives || 6;
    var cost = (CFG.hintCost === undefined) ? 1 : CFG.hintCost;
    var exact = (CFG.stickBudget === undefined || CFG.stickBudget === "exact");
    var minD = CFG.minAnswerDigits || 2, maxD = CFG.maxAnswerDigits || 4;
    var tz = CFG.dailyTimeZone || "America/Chicago";
    var tzLabel = (tz === "America/Chicago") ? "Central Time" : tz;
    var page = o.page || "home", hasQ = o.hasQuestion !== false;
    var h = "";

    if (page === "home"){
      h += '<h3>Ways to play</h3><ul>' +
        '<li><b>Daily</b>: one puzzle a day, the same for everyone, with one attempt. It changes at midnight ' + esc(tzLabel) + '.</li>' +
        '<li><b>Unlimited</b>: play as many rounds as you like.</li>' +
        '<li><b>Normal</b> gives you a question whose answer is a number. <b>Hard</b> gives you no question at all.</li></ul>';
    } else if (page === "daily"){
      h += '<h3>This is the daily puzzle</h3><ul>' +
        '<li>Everyone gets the same puzzle, and a new one appears at midnight ' + esc(tzLabel) + '.</li>' +
        '<li>You get one attempt a day. Your guesses are saved, so refreshing the page will not reset them.</li>' +
        '<li>Win on days in a row to build a streak. When you finish, <b>Share results</b> copies your guesses as colored squares without giving away the answer.</li></ul>';
    } else {
      h += '<h3>This is Unlimited mode</h3><ul>' +
        '<li>Play as many rounds as you like. Tap <b>Play again</b> after a round for a new puzzle.</li>' +
        (o.topics ? '<li>Use the <b>Topic</b> menu to choose a subject, or pick <b>All questions</b> to mix everything.</li>' : '') +
        '</ul>';
    }

    h += '<h3>How to play</h3><ol>' +
      '<li>' + (hasQ ? 'Read the question. The answer is a number.' : 'There is no question. Guess the hidden number using the clues from your sticks and guesses.') + '</li>' +
      '<li><b>Build your guess.</b> Tap a slot to place a stick and tap it again to take it away. Each digit is drawn like a calculator display. The boxes show how many digits the answer has.</li>' +
      '<li><b>Watch your sticks.</b> ' + (exact
        ? 'You get exactly as many sticks as the answer needs, so the <b>Sticks left</b> count is a clue. Use the table below to see which numbers fit.'
        : 'You only have a limited number of sticks, shown as <b>Sticks left</b>.') + '</li>' +
      '<li><b>Press Submit guess.</b> Each digit is marked: ' +
        '<span class="chip hit">4</span> right digit in the right place, ' +
        '<span class="chip near">1</span> in the answer but in a different place, ' +
        '<span class="chip miss">9</span> not in the answer.</li>' +
      '<li><b>Lives.</b> Each wrong guess costs a life. You have ' + lives + '. If you run out, the round is over.</li>' +
      (CFG.hintsEnabled === false ? '' :
        '<li><b>Hint.</b> Shows how many horizontal and how many vertical sticks the answer uses. ' +
        (cost > 0 ? 'It costs ' + plural(cost, 'life', 'lives') + ' and can be used once per round.' : 'It is free and can be used once per round.') + '</li>') +
      (hasQ ? '<li>Answers are whole numbers with ' + minD + ' to ' + maxD + ' digits.</li>' : '') +
      '</ol>';

    h += '<h3>Sticks for each digit</h3><div class="digitgrid">';
    for (var d = 0; d <= 9; d++){
      h += '<div class="dcell">' + glyph(d) + '<b>' + d + '</b><span>' + plural(MAP[d].length, "stick", "sticks") + '</span></div>';
    }
    h += '</div><p class="hnote">Add up the sticks for each digit. For example, 18 needs 2 sticks for the 1 and 7 for the 8, so 9 sticks in all.</p>';

    if (hasQ && CFG.questionFormUrl){
      h += '<h3>Suggest a question</h3><p>Have a good one? Send it in. The answer needs to be a whole number with ' + minD + ' to ' + maxD +
           ' digits, and a short fun fact to show afterward is a bonus.</p>' +
           '<p><a class="helplink" id="helpformlink" target="_blank" rel="noopener">Submit a question</a></p>';
    }

    var know = [];
    if (page === "daily") know.push("Your progress and streak are saved in this browser only. Clearing your browser data or switching devices starts them over.");
    if (page === "unlimited" && o.topics) know.push("The topic you pick is remembered in this browser.");
    if (page === "home") know.push("Your daily progress and streaks are saved in the browser you play in.");
    know.push("You can still pinch to zoom if the text is small.");
    h += '<h3>Good to know</h3><ul>' + know.map(function(k){ return '<li>' + esc(k) + '</li>'; }).join("") + '</ul>';
    return h;
  }

  function mount(slot, o){
    o = o || {};
    if (!slot) return;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "helpbtn"; btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML = '<span class="hb-icon" aria-hidden="true">?</span>Help';
    slot.appendChild(btn);

    var overlay = null, prevOverflow = "";

    function close(){
      if (!overlay) return;
      document.removeEventListener("keydown", onKey, true);
      overlay.parentNode.removeChild(overlay); overlay = null;
      document.body.style.overflow = prevOverflow;
      btn.focus();
    }
    function onKey(e){
      if (e.key === "Escape"){ e.preventDefault(); close(); return; }
      if (e.key !== "Tab" || !overlay) return;
      var f = overlay.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
    }
    function open(){
      if (overlay) return;
      var CFG = window.STICKS_CONFIG || {};
      overlay = document.createElement("div");
      overlay.className = "helpoverlay";
      overlay.innerHTML =
        '<div class="helppanel" role="dialog" aria-modal="true" aria-labelledby="helptitle">' +
          '<div class="helphead"><h2 id="helptitle">Help</h2><button type="button" class="helpclose">Close</button></div>' +
          content(o, CFG) +
        '</div>';
      var link = overlay.querySelector("#helpformlink");
      if (link){
        var url = String(CFG.questionFormUrl || "");
        if (/^https?:\/\//i.test(url)) link.setAttribute("href", url); else link.parentNode.removeChild(link);
      }
      overlay.addEventListener("click", function(e){ if (e.target === overlay) close(); });
      overlay.querySelector(".helpclose").addEventListener("click", close);
      prevOverflow = document.body.style.overflow; document.body.style.overflow = "hidden";
      document.body.appendChild(overlay);
      document.addEventListener("keydown", onKey, true);
      overlay.querySelector(".helpclose").focus();
    }
    btn.addEventListener("click", open);
  }

  window.SticksHelp = { mount: mount };
})();