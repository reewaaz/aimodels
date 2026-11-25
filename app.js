/* ============================================================
   AI Stack Guide — rendering
   ============================================================ */
(function () {
  "use strict";

  var D = window.DATA;

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function money(n) {
    if (n === null || n === undefined) return "—";
    if (Math.abs(n - Math.round(n)) < 0.005) return "$" + Math.round(n).toLocaleString("en-US");
    return "$" + n.toFixed(2);
  }

  function bare(n) {
    return Math.abs(n - Math.round(n)) < 0.005 ? String(Math.round(n)) : n.toFixed(2);
  }

  function priceLabel(n) {
    if (n === null || n === undefined) return "No public API";
    return money(n);
  }

  function pct(part, whole) { return Math.max(0, Math.min(100, (part / whole) * 100)); }

  var MAKER_COLORS = {
    "OpenAI": "#19c37d",
    "Microsoft AI": "#4cc2ff",
    "Google": "#4285f4",
    "Meta": "#0866ff",
    "SpaceXAI": "#cfd4e0",
    "xAI / SpaceXAI": "#cfd4e0",
    "Alibaba": "#ff7a18",
    "ByteDance Seed": "#ff4d6d",
    "MiniMax": "#8b5cf6",
    "KlingAI": "#00d4b8",
    "Black Forest Labs": "#f5c518",
    "Sand.ai": "#ff9f43",
    "HeyGen": "#a78bfa",
    "Creatify": "#f472b6",
    "Pika Labs": "#38bdf8",
    "Lightricks": "#22d3ee",
    "Vidu": "#34d399",
    "PixVerse": "#fbbf24",
    "Skywork AI": "#f87171",
    "Video Rebirth": "#fb7185",
    "Utopai Studios": "#94a3b8",
    "Krea": "#c6f24e",
    "Ideogram": "#e879f9",
    "Recraft": "#2dd4bf",
    "Luma Labs": "#f0abfc",
    "Canva": "#00c4cc",
    "HiDream": "#fda4af",
    "Tencent": "#60a5fa",
    "Baidu": "#818cf8",
    "NVIDIA": "#76b900",
    "Apple": "#d1d5db",
    "Leonardo.Ai": "#fbbf24",
    "Pruna AI": "#c084fc",
    "Bria": "#fca5a5",
    "Meituan": "#facc15",
    "Z AI": "#a3e635"
  };

  function makerColor(m) { return MAKER_COLORS[m] || "#9aa0b0"; }

  function tpClass(s) { return s >= 3.8 ? "high" : s >= 2.8 ? "mid" : "low"; }

  /* ============================================================
     Company map
     ============================================================ */
  var companyFilter = "All";

  function renderCompanyFilters() {
    var tags = ["All"];
    D.companies.forEach(function (c) {
      if (tags.indexOf(c.tag) === -1) tags.push(c.tag);
    });
    var host = $("#companyFilters");
    host.innerHTML = tags.map(function (t) {
      return '<button class="chip' + (t === companyFilter ? " on" : "") + '" data-tag="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("");
  }

  function renderCompanies() {
    var list = D.companies.filter(function (c) {
      return companyFilter === "All" || c.tag === companyFilter;
    });
    $("#companyGrid").innerHTML = list.map(function (c) {
      var color = makerColor(c.name);
      return '<article class="company">' +
        '<div class="top"><span class="dot" style="background:' + color + '"></span>' +
        "<h3>" + esc(c.name) + "</h3>" +
        '<span class="tag">' + esc(c.tag) + "</span></div>" +
        "<p>" + esc(c.note) + "</p>" +
        '<div class="models">' + c.models.map(function (m) {
          return "<span>" + esc(m) + "</span>";
        }).join("") + "</div></article>";
    }).join("");
    $("#companyCount").textContent = list.length + " of " + D.companies.length;
  }

  /* ============================================================
     Leaderboards
     ============================================================ */
  var activeBoard = "t2i";
  var CHART_ROWS = 12;

  function renderBoardTabs() {
    var host = $("#boardTabs");
    host.innerHTML = D.boards.map(function (b) {
      return '<button class="tab' + (b.id === activeBoard ? " on" : "") + '" data-board="' + b.id + '">' + esc(b.label) + "</button>";
    }).join("");
  }

  function barChart(board) {
    var models = board.models.slice(0, CHART_ROWS);
    var W = 900;
    var rowH = 34;
    var top = 34;
    var bot = 34;
    var padL = 262;
    var padR = 132;
    var H = top + models.length * rowH + bot;

    var elos = models.map(function (m) { return m.elo; });
    var min = Math.min.apply(null, elos) - 14;
    var max = Math.max.apply(null, elos) + 12;
    var x = function (v) { return padL + ((v - min) / (max - min)) * (W - padL - padR); };

    var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(board.label) + ' leaderboard">';

    // gridlines
    var ticks = 4;
    for (var t = 0; t <= ticks; t++) {
      var v = min + ((max - min) / ticks) * t;
      var gx = x(v);
      s += '<line x1="' + gx + '" y1="' + (top - 8) + '" x2="' + gx + '" y2="' + (H - bot + 6) +
        '" stroke="#232733" stroke-width="1" stroke-dasharray="2 5"/>';
      s += '<text x="' + gx + '" y="' + (H - bot + 22) + '" fill="#6b7183" font-size="10" text-anchor="middle">' + Math.round(v) + "</text>";
    }

    models.forEach(function (m, i) {
      var y = top + i * rowH;
      var barY = y + 9;
      var barH = 15;
      var w = Math.max(2, x(m.elo) - padL);
      var color = makerColor(m.maker);
      var name = m.name.length > 31 ? m.name.slice(0, 30) + "…" : m.name;

      s += '<text x="10" y="' + (barY + 11) + '" fill="#6b7183" font-size="10" font-family="ui-monospace, monospace">' + m.rank + "</text>";
      s += '<circle cx="34" cy="' + (barY + 7) + '" r="3.5" fill="' + color + '"/>';
      s += '<text x="46" y="' + (barY + 11) + '" fill="#e9eaf0" font-size="11.5">' + esc(name) + "</text>";

      s += '<rect x="' + padL + '" y="' + barY + '" width="' + w + '" height="' + barH +
        '" rx="3" fill="' + color + '" opacity="' + (i < 3 ? "0.95" : "0.55") + '"/>';

      var barEnd = padL + w;
      var inside = w > (W - padL - padR) - 48;
      if (inside) {
        s += '<text x="' + (barEnd - 8) + '" y="' + (barY + 11) + '" fill="#0a0b0e" font-weight="700" font-size="10.5" font-family="ui-monospace, monospace" text-anchor="end">' + m.elo + "</text>";
      } else {
        s += '<text x="' + (barEnd + 7) + '" y="' + (barY + 11) + '" fill="' + (i < 3 ? "#e9eaf0" : "#9aa0b0") +
          '" font-size="10.5" font-family="ui-monospace, monospace">' + m.elo + "</text>";
      }

      s += '<text x="' + (W - 16) + '" y="' + (barY + 11) + '" fill="#6b7183" font-size="10" font-family="ui-monospace, monospace" text-anchor="end">' +
        (m.price === null ? "n/a" : money(m.price)) + "</text>";
    });

    s += "</svg>";
    return s;
  }

  function boardTable(board) {
    var rows = board.models.map(function (m) {
      return "<tr>" +
        '<td class="rank">' + m.rank + "</td>" +
        '<td class="name">' + esc(m.name) + (m.tag ? '<span class="pill">' + esc(m.tag) + "</span>" : "") + "</td>" +
        "<td>" + esc(m.maker) + "</td>" +
        '<td class="num">' + m.elo + "</td>" +
        '<td class="num">' + (m.price === null ? "—" : money(m.price)) + "</td>" +
        "</tr>";
    }).join("");
    return '<div class="table-wrap"><table><thead><tr>' +
      "<th>#</th><th>Model</th><th>Maker</th><th style=\"text-align:right\">Elo</th><th style=\"text-align:right\">" +
      esc(board.unit) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  }

  function renderBoard() {
    var board = D.boards.filter(function (b) { return b.id === activeBoard; })[0];
    $("#boardTitle").textContent = board.label;
    $("#boardUnit").textContent = board.unit;
    $("#boardSource").textContent = board.source;
    $("#boardBlurb").textContent = board.blurb;
    $("#boardChart").innerHTML = barChart(board);
    $("#boardTable").innerHTML = boardTable(board);
  }

  /* ============================================================
     Quality vs price scatter
     ============================================================ */
  var scatterMode = "t2i";

  function scatterChart(boardId) {
    var board = D.boards.filter(function (b) { return b.id === boardId; })[0];
    var pts = board.models.filter(function (m) { return m.price !== null; });

    var W = 900, H = 400;
    var padL = 58, padR = 26, padT = 22, padB = 54;
    var prices = pts.map(function (p) { return p.price; });
    var elos = pts.map(function (p) { return p.elo; });

    var xmin = Math.log10(Math.min.apply(null, prices) * 0.8);
    var xmax = Math.log10(Math.max.apply(null, prices) * 1.3);
    var ymin = Math.min.apply(null, elos) - 18;
    var ymax = Math.max.apply(null, elos) + 18;

    var x = function (v) { return padL + ((Math.log10(v) - xmin) / (xmax - xmin)) * (W - padL - padR); };
    var y = function (v) { return H - padB - ((v - ymin) / (ymax - ymin)) * (H - padT - padB); };

    var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Quality versus price">';

    // horizontal grid
    for (var i = 0; i <= 4; i++) {
      var vy = ymin + ((ymax - ymin) / 4) * i;
      s += '<line x1="' + padL + '" y1="' + y(vy) + '" x2="' + (W - padR) + '" y2="' + y(vy) + '" stroke="#232733" stroke-width="1"/>';
      s += '<text x="' + (padL - 10) + '" y="' + (y(vy) + 4) + '" fill="#6b7183" font-size="10" text-anchor="end">' + Math.round(vy) + "</text>";
    }

    // vertical grid at round prices
    var ticks = boardId === "t2i" ? [3, 10, 30, 100, 300] : [2, 5, 10, 20, 40];
    ticks.forEach(function (tv) {
      if (Math.log10(tv) < xmin || Math.log10(tv) > xmax) return;
      s += '<line x1="' + x(tv) + '" y1="' + padT + '" x2="' + x(tv) + '" y2="' + (H - padB) + '" stroke="#232733" stroke-width="1" stroke-dasharray="2 5"/>';
      s += '<text x="' + x(tv) + '" y="' + (H - padB + 20) + '" fill="#6b7183" font-size="10" text-anchor="middle">$' + tv + "</text>";
    });

    // axis labels
    s += '<text x="' + (W / 2) + '" y="' + (H - 8) + '" fill="#6b7183" font-size="10" text-anchor="middle">' +
      (boardId === "t2i" ? "API price per 1,000 images (log scale)" : "API price per minute (log scale)") + "</text>";
    s += '<text x="14" y="' + (H / 2) + '" fill="#6b7183" font-size="10" text-anchor="middle" transform="rotate(-90 14 ' + (H / 2) + ')">Elo</text>';

    // value frontier: best Elo available at or below each price
    var byPrice = pts.slice().sort(function (a, b) { return a.price - b.price; });
    var frontier = [];
    var best = -Infinity;
    byPrice.forEach(function (p) {
      if (p.elo > best) { frontier.push(p); best = p.elo; }
    });
    if (frontier.length > 1) {
      s += '<polyline fill="none" stroke="#c6f24e" stroke-width="1.4" stroke-dasharray="4 5" opacity="0.55" points="' +
        frontier.map(function (p) { return x(p.price) + "," + y(p.elo); }).join(" ") + '"/>';
    }

    // points
    pts.forEach(function (p) {
      var cx = x(p.price), cy = y(p.elo);
      var color = makerColor(p.maker);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + color + '" opacity="0.88" stroke="#0a0b0e" stroke-width="1.5">' +
        "<title>" + esc(p.name) + " — " + esc(p.maker) + " — Elo " + p.elo + " — " + money(p.price) + "</title></circle>";
    });

    // label the leader and the value pick only — the rest is hover territory
    var labelled = pts.filter(function (p) {
      return p.rank === 1 || /Best value|near-top/i.test(p.tag || "");
    });

    labelled.forEach(function (p) {
      var cx = x(p.price), cy = y(p.elo);
      var anchor = cx > W - 250 ? "end" : "start";
      var dx = anchor === "end" ? -11 : 11;
      s += '<text x="' + (cx + dx) + '" y="' + (cy - 9) + '" fill="#e9eaf0" font-size="10.5" text-anchor="' + anchor +
        '" stroke="#0a0b0e" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round">' + esc(p.name) + "</text>";
    });

    s += "</svg>";
    return s;
  }

  function renderScatter() {
    $("#scatterChart").innerHTML = scatterChart(scatterMode);
    $$("#scatterTabs .tab").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-mode") === scatterMode);
    });
  }

  /* ============================================================
     Subscription cards
     ============================================================ */
  function planRow(p) {
    var cur = p.eur ? "€" : "$";
    var annual = (p.annual !== undefined && p.annual !== p.monthly)
      ? '<span class="pannual">' + cur + bare(p.annual) + "/mo annual</span>"
      : '<span class="pannual"></span>';
    return '<div class="plan' + (p.best ? " best" : "") + '">' +
      '<div class="plan-line"><span class="pname">' + esc(p.name) + "</span>" +
      '<span class="pprice">' + cur + bare(p.monthly) + "</span></div>" +
      '<div class="plan-line sub-line"><span class="pdetail">' + esc(p.detail) + "</span>" + annual + "</div>" +
      "</div>";
  }

  function subCard(s) {
    var tp = s.tp
      ? '<div class="tp"><b class="' + tpClass(s.tp.score) + '">' + s.tp.score.toFixed(1) + "</b>Trustpilot · " + s.tp.n.toLocaleString("en-US") + " reviews</div>"
      : '<div class="tp"><b>—</b>No public review base</div>';

    return '<article class="sub" style="--c:' + s.color + '">' +
      '<div class="sub-top"><div><h3>' + esc(s.name) + '</h3><div class="kind">' + esc(s.kind) + "</div></div>" +
      '<span class="verdict ' + s.verdict + '">' + esc(s.verdictLabel) + "</span></div>" +
      '<p class="headline">' + esc(s.headline) + "</p>" +
      '<div class="plans">' + s.plans.map(planRow).join("") + "</div>" +
      (s.models ? '<p class="carries"><b>Carries</b>' + esc(s.models.join(", ")) + "</p>" : "") +
      (s.unlimited ? '<p class="carries"><b>Unlimited</b>' + esc(s.unlimited) + "</p>" : "") +
      '<p class="quality">' + (s.quality || "") + "</p>" +
      '<div class="pros-cons">' +
      '<div class="pros"><h4>Keep</h4><ul>' + s.good.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="cons"><h4>Give up</h4><ul>' + s.bad.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul></div>" +
      "</div>" +
      '<div class="sub-foot"><div class="score"><span class="val">' + s.score + '<span>/10</span></span>' +
      '<span class="meter"><i style="width:' + (s.score * 10) + '%"></i></span></div>' + tp + "</div>" +
      "</article>";
  }

  function renderSubs() {
    $("#dedicatedGrid").innerHTML = D.dedicated.map(subCard).join("");
    $("#aggregatorGrid").innerHTML = D.aggregators.map(subCard).join("");
    $("#audioGrid").innerHTML = D.audio.map(subCard).join("");
  }

  /* ============================================================
     Cost calculator
     ============================================================ */
  var DEFAULT_STACK = ["mj", "runway", "kling"];
  var selected = {};

  function renderCalc() {
    var host = $("#calcList");
    host.innerHTML = D.stackOptions.map(function (o) {
      var on = selected[o.id] ? " checked" : "";
      return '<label class="calc-item"><input type="checkbox" data-id="' + o.id + '"' + on + ">" +
        '<span class="cat">' + esc(o.cat) + "</span>" +
        "<span>" + esc(o.label) + "</span>" +
        '<span class="price">' + money(o.price) + "</span></label>";
    }).join("");

    host.addEventListener("change", function (e) {
      var cb = e.target.closest("input[type=checkbox]");
      if (!cb) return;
      selected[cb.getAttribute("data-id")] = cb.checked;
      updateCalc();
    });
  }

  function updateCalc() {
    var total = 0;
    D.stackOptions.forEach(function (o) {
      if (selected[o.id]) total += o.price;
    });

    $("#calcTotal").innerHTML = money(total) + "<small>/mo</small>";
    $("#calcYear").textContent = "≈ " + money(total * 12) + " per year, before tax and annual discounts";

    var alts = [
      { name: "Higgsfield Plus (annual)", price: 30 },
      { name: "Pollo Pro (annual)", price: 29 },
      { name: "Venice Pro Plus (annual)", price: 68 }
    ];
    var maxBar = Math.max(total, 68, 1);

    var html = alts.map(function (a) {
      return '<div class="bar-row"><div class="lbl"><span>' + esc(a.name) + "</span><b>" + money(a.price) + "</b></div>" +
        '<div class="bar-track"><div class="bar-fill alt" style="width:' + pct(a.price, maxBar) + '%"></div></div></div>';
    }).join("");

    html = '<div class="bar-row"><div class="lbl"><span>Your stack</span><b>' + money(total) + "</b></div>" +
      '<div class="bar-track"><div class="bar-fill you" style="width:' + pct(total, maxBar) + '%"></div></div></div>' + html;

    $("#calcBars").innerHTML = html;

    var cheapest = 29;
    if (total === 0) {
      $("#calcSavings").innerHTML = "Nothing selected. Tick a few subscriptions to see what you are actually spending.";
    } else if (total > cheapest) {
      var save = total - cheapest;
      $("#calcSavings").innerHTML = "A single aggregator at <b>" + money(cheapest) + "</b> would cut <b>" +
        money(save) + "/mo</b> — but you would give up unlimited tiers, stealth mode and editing depth.";
    } else {
      $("#calcSavings").innerHTML = "You are spending <b>" + money(total) + "/mo</b>, which is already below a typical two-aggregator setup. Good discipline.";
    }
  }

  function initCalc() {
    DEFAULT_STACK.forEach(function (id) { selected[id] = true; });
    renderCalc();
    updateCalc();
  }

  /* ============================================================
     Reviews chart
     ============================================================ */
  function renderReviews() {
    var seen = {};
    var all = D.dedicated.concat(D.aggregators, D.audio)
      .filter(function (s) {
        if (!s.tp) return false;
        if (seen[s.tp.n]) return false;   // same Trustpilot page listed twice
        seen[s.tp.n] = true;
        return true;
      })
      .sort(function (a, b) { return b.tp.score - a.tp.score; });

    $("#reviewGrid").innerHTML = all.map(function (s) {
      var color = s.tp.score >= 3.8 ? "#4ade80" : s.tp.score >= 2.8 ? "#fbbf24" : "#f87171";
      return '<div class="rev"><div class="row1"><span class="nm">' + esc(s.name) + "</span>" +
        '<span class="sc ' + tpClass(s.tp.score) + '">' + s.tp.score.toFixed(1) + "</span></div>" +
        '<div class="track"><i style="width:' + (s.tp.score / 5 * 100) + "%;background:" + color + '"></i></div>' +
        '<div class="meta"><span>' + s.tp.n.toLocaleString("en-US") + " reviews</span><span>" + esc(s.kind) + "</span></div></div>";
    }).join("");
  }

  /* ============================================================
     Quiz
     ============================================================ */
  var answers = {};

  function renderQuiz() {
    $("#quizForm").innerHTML = D.quiz.questions.map(function (q) {
      return '<div class="q"><h4>' + esc(q.q) + "</h4><div class=\"opts\">" +
        q.options.map(function (o) {
          return '<button class="opt" data-q="' + q.id + '" data-v="' + o.v + '">' + esc(o.label) + "</button>";
        }).join("") + "</div></div>";
    }).join("");

    $("#quizForm").addEventListener("click", function (e) {
      var b = e.target.closest(".opt");
      if (!b) return;
      var qid = b.getAttribute("data-q");
      answers[qid] = b.getAttribute("data-v");
      $$('.opt[data-q="' + qid + '"]').forEach(function (o) { o.classList.remove("on"); });
      b.classList.add("on");
    });
  }

  function runQuiz() {
    var missing = D.quiz.questions.filter(function (q) { return !answers[q.id]; });
    if (missing.length) {
      $("#quizResult").innerHTML = '<div class="result"><div class="rn">One more thing</div><p>Answer all four questions to get a recommendation.</p></div>';
      return;
    }
    var r = D.quiz.recommend(answers);
    $("#quizResult").innerHTML = '<div class="result"><div class="rn">' + esc(r.name) + '</div><div class="rp">' + esc(r.price) + "</div><p>" + esc(r.why) + "</p></div>";
  }

  function initQuiz() {
    renderQuiz();
    $("#quizRun").addEventListener("click", runQuiz);
    $("#quizReset").addEventListener("click", function () {
      answers = {};
      $$(".opt").forEach(function (o) { o.classList.remove("on"); });
      $("#quizResult").innerHTML = "";
    });
  }

  /* ============================================================
     Init
     ============================================================ */
  function init() {
    $("#updated").textContent = D.updated;

    renderCompanyFilters();
    renderCompanies();
    renderBoardTabs();
    renderBoard();
    renderScatter();
    renderSubs();
    renderReviews();
    initCalc();
    initQuiz();

    $("#companyFilters").addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      companyFilter = b.getAttribute("data-tag");
      renderCompanyFilters();
      renderCompanies();
    });

    $("#boardTabs").addEventListener("click", function (e) {
      var b = e.target.closest(".tab");
      if (!b) return;
      activeBoard = b.getAttribute("data-board");
      renderBoardTabs();
      renderBoard();
    });

    $$("#scatterTabs .tab").forEach(function (b) {
      b.addEventListener("click", function () {
        scatterMode = b.getAttribute("data-mode");
        renderScatter();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
