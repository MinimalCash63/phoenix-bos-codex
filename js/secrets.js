/* ------------------------------------------------------------
   Two small secrets. The first has an easy hint in the maintenance log of
   Operating This Terminal; nothing on the site points to the second.

   1. Type AD VICTORIAM into the search box: the terminal answers.
   2. Click the lamp at the top left: it signals "A V" in Morse.

   Delete this file and its line in index.html to remove both.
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
