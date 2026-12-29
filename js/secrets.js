/* ------------------------------------------------------------
   Two small secrets. The first has an easy hint in the maintenance log of
   Operating This Terminal; nothing on the site points to the second.

   1. Type AD VICTORIAM into the search box: the terminal answers.
   2. Click the lamp at the top left: it signals "A V" in Morse.

   3. Click "Head Knight" in the rank table four times: five pictures
      (img/unit-1.webp to unit-5.webp) fade in for a few seconds, then out.
      It has a harder hint in the same maintenance log.

   Delete this file and its line in index.html to remove all three.
   ------------------------------------------------------------ */
(function () {
  "use strict";

  function soundOn() {
    var b = document.getElementById("btn-sound");
    return b && b.textContent.indexOf("ON") >= 0;
  }
  var audio = null;
  function tone(len) {
    if (!soundOn()) return;
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator(), v = audio.createGain();
      o.type = "sine"; o.frequency.value = 620;
      v.gain.setValueAtTime(0.05, audio.currentTime);
      v.gain.setValueAtTime(0.05, audio.currentTime + len - 0.02);
      v.gain.linearRampToValueAtTime(0, audio.currentTime + len);
      o.connect(v); v.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + len);
    } catch (e) {}
  }

  /* ---------- 1. The answer to AD VICTORIAM ---------- */

  var reply = null, timer = 0;
  document.addEventListener("input", function (e) {
    var box = e.target;
    if (!box || box.id !== "dir-search") return;
    if (box.value.trim().toLowerCase().replace(/\s+/g, " ") !== "ad victoriam") return;
    box.value = "";
    box.dispatchEvent(new Event("input", { bubbles: true }));
    if (!reply) {
      reply = document.createElement("p");
      reply.setAttribute("aria-live", "polite");
      reply.style.cssText = "margin:.6rem 0 0;letter-spacing:.2em;color:var(--bright);transition:opacity 1.2s";
      box.parentNode.parentNode.insertBefore(reply, box.parentNode.nextSibling);
    }
    var text = "> SEMPER INVICTUS, BROTHER.", n = 0;
    clearInterval(timer);
    reply.style.opacity = 1;
    timer = setInterval(function () {
      reply.textContent = text.slice(0, ++n);
      if (n % 2) tone(0.03);
      if (n >= text.length) {
        clearInterval(timer);
        setTimeout(function () { reply.style.opacity = 0; }, 3500);
        setTimeout(function () { if (reply.style.opacity === "0") reply.textContent = ""; }, 4800);
      }
    }, 55);
  });

  /* ---------- 3. Four clicks on "Head Knight" ---------- */

  var knocks = [], show = null, showing = false;
  document.addEventListener("click", function (e) {
    var cell = e.target.closest ? e.target.closest("#file-body td, #file-body th") : null;
    if (!cell || cell.textContent.indexOf("Head Knight") < 0) return;
    var now = Date.now();
    knocks.push(now);
    knocks = knocks.filter(function (t) { return now - t < 3000; });
    if (knocks.length < 4 || showing) return;
    knocks = [];
    showing = true;

    if (!show) {
      show = document.createElement("div");
      show.setAttribute("aria-hidden", "true");
      show.style.cssText = "position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;align-items:center;" +
        "justify-content:center;gap:2vh;padding:2vh 3vw;pointer-events:none;opacity:0;transition:opacity 1.6s ease;" +
        "background:radial-gradient(ellipse at center, var(--bg) 45%, transparent 100%)";
      document.body.appendChild(show);
    }
    show.innerHTML = "";
    // one above, three in a row, one below: [file, width / height, height in vh, widest in vw]
    var rows = [
      [["img/unit-4.webp", 420 / 1124, 27, 30]],
      [["img/unit-1.webp", 768 / 1040, 40, 28], ["img/unit-2.webp", 1018 / 1204, 40, 28], ["img/unit-3.webp", 847 / 1407, 40, 28]],
      [["img/unit-5.webp", 1242 / 518, 21, 80]]
    ];
    var left = 5;
    rows.forEach(function (row) {
      var line = document.createElement("div");
      line.style.cssText = "display:flex;align-items:center;justify-content:center;gap:3vw";
      show.appendChild(line);
      row.forEach(function (p) { add(line, p); });
    });
    function add(line, p) {
      // each picture is a stencil filled with the screen colour, like the emblem
      var pic = document.createElement("div");
      pic.style.cssText = "height:min(" + p[2] + "vh, " + (p[3] / p[1]) + "vw);aspect-ratio:" + p[1] + ";background:var(--fg);" +
        "filter:drop-shadow(0 0 4px var(--glow));" +
        "-webkit-mask:url(" + p[0] + ") center/contain no-repeat;mask:url(" + p[0] + ") center/contain no-repeat";
      line.appendChild(pic);
      var img = new Image();
      img.onload = img.onerror = function () {
        if (--left) return;
        show.style.opacity = 1;                                             // fade in
        setTimeout(function () { show.style.opacity = 0; }, 5600);          // hold, then fade out
        setTimeout(function () { show.innerHTML = ""; showing = false; }, 7400);
      };
      img.src = p[0];
    }
  });

  /* ---------- 2. The lamp signals in Morse ---------- */

  var lamp = document.querySelector(".bar .lamp"), busy = false;
  if (lamp) lamp.addEventListener("click", function () {
    if (busy) return;
    busy = true;
    var UNIT = 110, code = ".- ...-", t = 0;      // A V
    lamp.style.animation = "none";
    lamp.style.opacity = 0.15;
    code.split("").forEach(function (c) {
      if (c === " ") { t += UNIT * 3; return; }
      var len = c === "." ? UNIT : UNIT * 3;
      setTimeout(function () { lamp.style.opacity = 1; tone(len / 1000); }, t);
      setTimeout(function () { lamp.style.opacity = 0.15; }, t + len);
      t += len + UNIT;
    });
    setTimeout(function () { lamp.style.opacity = ""; lamp.style.animation = ""; busy = false; }, t + 500);
  });
})();
