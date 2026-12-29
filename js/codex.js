/* ------------------------------------------------------------
   Brotherhood Codex — the machinery.
   You should not need to edit this file to change the words;
   those all live in content.js.
   ------------------------------------------------------------ */

(function () {
  "use strict";

  var settings = CODEX.settings;
  var files = CODEX.files;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Saved preferences ---------- */

  function load(key, fallback) {
    try { return localStorage.getItem("codex-" + key) || fallback; }
    catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem("codex-" + key, value); } catch (e) {}
  }

  var prefersStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = {
    color: load("color", "green"),
    sound: load("sound", "off"),
    motion: load("motion", prefersStill ? "off" : "on")
  };

  function applyState() {
    document.documentElement.dataset.color = state.color;
    document.body.classList.toggle("motion", state.motion === "on");
    $("btn-color").textContent = "COLOR [" + state.color.toUpperCase() + "]";
    $("btn-sound").textContent = "SOUND [" + state.sound.toUpperCase() + "]";
    $("btn-motion").textContent = "MOTION [" + state.motion.toUpperCase() + "]";
  }

  function toggle(key, a, b) {
    state[key] = state[key] === a ? b : a;
    save(key, state[key]);
    applyState();
  }

  /* ---------- Sound (quiet key ticks, off by default) ---------- */

  var audio = null;
  function tick(pitch) {
    if (state.sound !== "on") return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var osc = audio.createOscillator();
      var gain = audio.createGain();
      osc.type = "square";
      osc.frequency.value = pitch || 900 + Math.random() * 300;
      gain.gain.setValueAtTime(0.025, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.04);
      osc.connect(gain).connect(audio.destination);
      osc.start();
      osc.stop(audio.currentTime + 0.05);
    } catch (e) {}
  }

  /* ---------- Turning the simple markup in content.js into HTML ---------- */

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function inline(s) {
    return escapeHtml(s)
      .replace(/\[\[(.+?)\]\]/g, '<mark class="todo">[$1]</mark>')
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\*(.+?)\*/g, "<i>$1</i>");
  }

  function render(text) {
    var lines = text.replace(/\r/g, "").split("\n");
    var html = [];
    var i = 0;

    function collect(test) {
      var out = [];
      while (i < lines.length && test(lines[i].trim())) { out.push(lines[i].trim()); i++; }
      return out;
    }
    // Same, for lists: a plain line straight after a list item carries that item on.
    function collectItems(test) {
      var out = [];
      while (i < lines.length) {
        var l = lines[i].trim();
        if (test(l)) out.push(l);
        else if (out.length && isPlain(l)) out[out.length - 1] += " " + l;
        else break;
        i++;
      }
      return out;
    }
    var isBullet = function (l) { return /^- /.test(l); };
    var isNumber = function (l) { return /^\d+\. /.test(l); };
    var isTable  = function (l) { return /^\|/.test(l); };
    var isQuote  = function (l) { return /^> ?/.test(l); };
    var isPlain  = function (l) {
      return l !== "" && !/^## /.test(l) && !isBullet(l) && !isNumber(l) && !isTable(l) && !isQuote(l);
    };

    while (i < lines.length) {
      var line = lines[i].trim();

      if (line === "") { i++; continue; }

      if (/^## /.test(line)) {
        html.push("<h3>" + inline(line.slice(3)) + "</h3>");
        i++;
      } else if (isBullet(line)) {
        html.push("<ul>" + collectItems(isBullet).map(function (l) {
          return "<li>" + inline(l.slice(2)) + "</li>";
        }).join("") + "</ul>");
      } else if (isNumber(line)) {
        html.push("<ol>" + collectItems(isNumber).map(function (l) {
          return "<li>" + inline(l.replace(/^\d+\. /, "")) + "</li>";
        }).join("") + "</ol>");
      } else if (isTable(line)) {
        var rows = collect(isTable).map(function (l) {
          return l.replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); });
        });
        html.push('<div class="table-wrap"><table>' + rows.map(function (cells, r) {
          // The header is the first row that has more than one cell.
          var tag = cells.length > 1 && !rows.slice(0, r).some(function (x) { return x.length > 1; }) ? "th" : "td";
          // A row with only one cell stretches across the whole table.
          var span = cells.length === 1 ? ' class="wide" colspan="' + rows.reduce(function (m, x) { return Math.max(m, x.length); }, 1) + '"' : "";
          return "<tr>" + cells.map(function (c) {
            // " / " inside a table cell starts a new line
            return "<" + tag + span + ">" + inline(c).replace(/ \/ /g, "<br>") + "</" + tag + ">";
          }).join("") + "</tr>";
        }).join("") + "</table></div>");
      } else if (isQuote(line)) {
        html.push("<blockquote>" + collect(isQuote).map(function (l) {
          return inline(l.replace(/^> ?/, ""));
        }).join("<br>") + "</blockquote>");
      } else {
        html.push("<p>" + collect(isPlain).map(inline).join(" ") + "</p>");
      }
    }
    return html.join("\n");
  }

  /* ---------- Typewriter ---------- */

  var typing = null; // the running animation, if any

  function finishTyping() {
    if (!typing) return;
    cancelAnimationFrame(typing.frame);
    typing.nodes.forEach(function (n) { n.node.nodeValue = n.text; });
    typing.root.querySelectorAll(".pending").forEach(function (el) { el.classList.remove("pending"); });
    typing = null;
  }

  function typeOut(root) {
    finishTyping();
    // No typing when motion is off, or when the tab is in the background.
    if (state.motion !== "on" || document.hidden) return;

    // Empty every piece of text, then put it back a few letters at a time.
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    var total = 0;
    while (walker.nextNode()) {
      var node = walker.currentNode;
      if (!node.nodeValue.trim()) continue;
      nodes.push({ node: node, text: node.nodeValue });
      total += node.nodeValue.length;
      node.nodeValue = "";
    }
    root.querySelectorAll("*").forEach(function (el) { el.classList.add("pending"); });

    // Long files type faster so nothing takes more than a few seconds.
    var perSecond = Math.max(160, total / 3.5);
    var job = { root: root, nodes: nodes, frame: 0 };
    var index = 0, shown = 0, done = 0, last = performance.now(), sinceTick = 0;
    typing = job;

    function reveal(node) {
      for (var el = node.parentElement; el && el !== root; el = el.parentElement) {
        el.classList.remove("pending");
      }
    }

    function step(now) {
      if (typing !== job) return;
      var budget = Math.max(1, Math.round((now - last) / 1000 * perSecond));
      last = now;
      sinceTick += budget;

      while (budget > 0 && index < nodes.length) {
        var item = nodes[index];
        if (shown === 0) reveal(item.node);
        var take = Math.min(budget, item.text.length - shown);
        shown += take;
        budget -= take;
        item.node.nodeValue = item.text.slice(0, shown);
        if (shown >= item.text.length) { index++; shown = 0; }
      }

      if (sinceTick > 6) { tick(); sinceTick = 0; }

      if (index < nodes.length) job.frame = requestAnimationFrame(step);
      else finishTyping();
    }
    job.frame = requestAnimationFrame(step);
  }

  /* ---------- Pages ---------- */

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function showHome() {
    finishTyping();
    $("view-file").hidden = true;
    $("view-home").hidden = false;
    $("ftr-status").textContent = "> ACCESS GRANTED // " + files.length + " FILES ONLINE";
    document.title = settings.tabTitle;
    window.scrollTo(0, 0);
  }

  function showFile(n) {
    var file = files[n - 1];
    $("view-home").hidden = true;
    $("view-file").hidden = false;

    $("file-title").textContent = pad(n) + " / " + file.title;
    $("file-body").innerHTML = render(file.body);

    $("nav-prev").href = "#" + (n - 1);
    $("nav-next").href = "#" + (n + 1);
    $("nav-prev").classList.toggle("off", n === 1);
    $("nav-next").classList.toggle("off", n === files.length);

    $("ftr-status").textContent = "> ACCESS GRANTED // FILE " + pad(n) + " OF " + pad(files.length);
    document.title = file.title + " • " + settings.tabTitle;
    window.scrollTo(0, 0);
    tick(520);
    typeOut($("file-body"));
  }

  function currentFile() {
    var n = parseInt(location.hash.slice(1), 10);
    return n >= 1 && n <= files.length ? n : 0;
  }

  function route() {
    var n = currentFile();
    if (n) showFile(n); else showHome();
  }

  /* ---------- Setting up ---------- */

  function setup() {
    $("hdr-name").textContent = settings.headerName;
    $("hdr-terminal").textContent = settings.headerTerminal;
    $("cover-org").textContent = settings.coverLine;
    $("cover-title").textContent = settings.title;
    $("cover-motto").textContent = settings.motto;
    $("cover-credits").innerHTML = inline(settings.credits);
    $("ftr-right").textContent = settings.footerRight;

    $("dir-list").innerHTML = files.map(function (file, i) {
      return '<li><a href="#' + (i + 1) + '"><span class="num">[' + pad(i + 1) + "]</span>" +
        escapeHtml(file.title) + "</a></li>";
    }).join("");

    $("btn-color").addEventListener("click", function () { toggle("color", "green", "amber"); });
    $("btn-sound").addEventListener("click", function () { toggle("sound", "off", "on"); tick(700); });
    $("btn-motion").addEventListener("click", function () {
      toggle("motion", "on", "off");
      if (state.motion === "off") finishTyping();
    });

    // Click the text (or press space/enter) to skip the typing.
    $("file-body").addEventListener("click", finishTyping);

    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var n = currentFile();
      if (e.key === "ArrowRight" && n && n < files.length) location.hash = "#" + (n + 1);
      else if (e.key === "ArrowLeft" && n > 1) location.hash = "#" + (n - 1);
      else if (e.key === "Escape" && n) location.hash = "#";
      else if ((e.key === " " || e.key === "Enter") && typing && e.target === document.body) {
        e.preventDefault();
        finishTyping();
      }
    });

    window.addEventListener("hashchange", route);
    applyState();
    route();
  }

  setup();
})();
