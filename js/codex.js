/* ------------------------------------------------------------
   Brotherhood Codex — the machinery.
   You should not need to edit this file to change the words;
   those all live in content.js.
   ------------------------------------------------------------ */

(function () {
  "use strict";

  var settings = CODEX.settings;
  // Files marked "hidden: true" in content.js are left out of the directory.
  // They are reached only through a {{link}} in the file named as their parent.
  var files = CODEX.files.filter(function (f) { return !f.hidden; });
  var hiddenFiles = CODEX.files.filter(function (f) { return f.hidden; });

  function slug(title) { return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function numberOf(title) {
    for (var i = 0; i < files.length; i++) if (files[i].title.toLowerCase() === String(title).toLowerCase()) return i + 1;
    return 0;
  }
  // The address of file number n. It goes by the file's title ("#tech-mugging"),
  // so a link keeps working when files are added, removed or put in a new order.
  function linkTo(n) { return files[n - 1] ? "#" + slug(files[n - 1].title) : "#"; }
  function hiddenAt(hash) {
    var want = decodeURIComponent(hash.slice(1));
    for (var i = 0; i < hiddenFiles.length; i++) if (slug(hiddenFiles[i].title) === want) return hiddenFiles[i];
    return null;
  }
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
  var COLORS = ["blue", "green", "orange"];   // the COLOR button steps through these; the first is the default
  var state = {
    color: COLORS.indexOf(load("color", "")) >= 0 ? load("color", "") : COLORS[0],
    sound: load("sound", "off"),
    motion: load("motion", prefersStill ? "off" : "on")
  };

  // The hidden Outcast colours: click "Maxson" in the credits six times.
  var outcast = load("outcast", "") === "on";

  function applyState() {
    document.documentElement.dataset.color = outcast ? "outcast" : state.color;
    // files that are listed only in the Outcast colours
    document.querySelectorAll("#dir-list li.oc-file").forEach(function (li) { li.hidden = !outcast; });
    document.body.classList.toggle("motion", state.motion === "on");
    $("btn-color").textContent = "COLOR [" + (outcast ? "OUTCAST" : state.color.toUpperCase()) + "]";
    $("btn-sound").textContent = "SOUND [" + state.sound.toUpperCase() + "]";
    $("btn-motion").textContent = "MOTION [" + state.motion.toUpperCase() + "]";
  }

  function toggle(key, a, b) {
    state[key] = state[key] === a ? b : a;
    save(key, state[key]);
    applyState();
  }

  /* ---------- Sound (off until the SOUND button is pressed) ----------
     The sounds are made in the browser: short bursts of filtered noise
     for the key clacks, a relay clunk for page turns, and a low hum
     underneath. To use your own recordings instead, put the files in a
     "sounds" folder and list them under "sounds" in content.js.        */

  var audio = null, noise = null, hum = null, clips = {};

  function startAudio() {
    if (audio) return audio;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audio = new AC();

    // Half a second of static, reused for every clack.
    noise = audio.createBuffer(1, Math.floor(audio.sampleRate / 2), audio.sampleRate);
    var data = noise.getChannelData(0);
    for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // Any recordings listed in content.js.
    var custom = settings.sounds || {};
    Object.keys(custom).forEach(function (kind) {
      [].concat(custom[kind] || []).forEach(function (url) {
        fetch(url).then(function (r) { return r.arrayBuffer(); })
          .then(function (b) { return audio.decodeAudioData(b); })
          .then(function (buf) { (clips[kind] = clips[kind] || []).push(buf); })
          .catch(function () {});
      });
    });
    return audio;
  }

  // The quiet mains hum of an old monitor.
  function setHum(on) {
    if (!on) { if (hum) { hum.gain.gain.setTargetAtTime(0, audio.currentTime, 0.1); } setBuzz(); return; }
    if (!startAudio()) return;
    if (!hum) {
      var gain = audio.createGain();
      gain.gain.value = 0;
      gain.connect(audio.destination);
      [60, 120, 180].forEach(function (f, i) {
        var osc = audio.createOscillator(), g = audio.createGain();
        osc.type = i ? "sine" : "triangle";
        osc.frequency.value = f;
        g.gain.value = [1, 0.5, 0.2][i];
        osc.connect(g).connect(gain);
        osc.start();
      });
      hum = { gain: gain };
    }
    hum.gain.gain.setTargetAtTime(0.007, audio.currentTime, 0.4);
    setBuzz();
  }

  // One burst of filtered static: pitch in Hz, length in seconds.
  function clack(pitch, length, volume, when, sharpness) {
    var src = audio.createBufferSource(), filter = audio.createBiquadFilter(), gain = audio.createGain();
    var t = audio.currentTime + (when || 0);
    src.buffer = noise;
    filter.type = "bandpass";
    filter.frequency.value = pitch;
    filter.Q.value = sharpness || 1.4;
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    src.connect(filter).connect(gain).connect(audio.destination);
    src.start(t, Math.random() * 0.4, length + 0.02);
  }

  // The low knock under a heavy key or relay.
  function thump(pitch, length, volume, when) {
    var osc = audio.createOscillator(), gain = audio.createGain();
    var t = audio.currentTime + (when || 0);
    osc.frequency.setValueAtTime(pitch, t);
    osc.frequency.exponentialRampToValueAtTime(pitch / 2, t + length);
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + length + 0.02);
  }

  // A short electronic beep.
  function blip(pitch, length, volume, when) {
    var osc = audio.createOscillator(), gain = audio.createGain();
    var t = audio.currentTime + (when || 0);
    osc.type = "square";
    osc.frequency.value = pitch;
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + length + 0.02);
  }

  /* ----- The broken terminal: extra sounds for the hidden Outcast colours ----- */

  // A handful of sharp pops, like a loose connection sparking.
  function crackle(count, when) {
    for (var k = 0; k < count; k++) {
      clack(2500 + Math.random() * 6500, 0.004 + Math.random() * 0.012, 0.12 + Math.random() * 0.3,
        (when || 0) + Math.random() * 0.16, 0.6);
    }
  }

  // A rough electrical buzz that stutters on and off.
  function zap(length, volume, when) {
    var osc = audio.createOscillator(), filter = audio.createBiquadFilter(), gain = audio.createGain();
    var t = audio.currentTime + (when || 0);
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(70 + Math.random() * 90, t);
    osc.frequency.linearRampToValueAtTime(45 + Math.random() * 60, t + length);
    filter.type = "bandpass";
    filter.frequency.value = 900 + Math.random() * 1400;
    filter.Q.value = 0.8;
    for (var s = 0; s < length; s += 0.011) {      // chop it into uneven pieces
      gain.gain.setValueAtTime(Math.random() < 0.35 ? 0 : volume * (0.4 + Math.random() * 0.6), t + s);
    }
    gain.gain.setValueAtTime(0, t + length);
    osc.connect(filter).connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + length + 0.02);
  }

  // What gets added on top of each ordinary sound while the terminal is broken.
  function broken(kind) {
    if (kind === "type") {
      if (Math.random() < 0.14) crackle(1);
      if (Math.random() < 0.03) zap(0.05, 0.05);
    } else if (kind === "hover") {
      if (Math.random() < 0.5) crackle(1);
    } else if (kind === "button") {
      crackle(4); zap(0.09, 0.07, 0.02);
    } else if (kind === "page" || kind === "back") {
      zap(0.16 + Math.random() * 0.12, 0.09, 0.03); crackle(7); thump(70, 0.18, 0.2, 0.05);
    } else if (kind === "done") {               // the beep sags and dies
      blip(830, 0.09, 0.05, 0.2); blip(410, 0.3, 0.04, 0.3); crackle(3, 0.2);
    } else if (kind === "denied") {             // a corrupted file that will not open
      zap(0.24, 0.14); blip(180, 0.12, 0.06); blip(135, 0.22, 0.06, 0.13); crackle(9);
      for (var k = 0; k < 7; k++) blip(250 + Math.random() * 1700, 0.028, 0.03, 0.04 + k * 0.034);
    } else if (kind === "tear") {
      zap(0.07 + Math.random() * 0.08, 0.06); if (Math.random() < 0.6) crackle(3);
    } else if (kind === "shatter") {            // switching the broken terminal on
      thump(90, 0.5, 0.5); zap(0.5, 0.12, 0.02); crackle(26); crackle(14, 0.25);
      clack(5200, 0.5, 0.35, 0, 0.5); clack(8200, 0.9, 0.18, 0.05, 0.4);
    }
  }

  // The hum of the broken set: a harsher buzz that surges, cuts out and sparks.
  var buzz = null;
  function setBuzz() {
    var on = outcast && state.sound === "on";
    if (!audio || (!on && !buzz)) return;
    if (!buzz) {
      var osc = audio.createOscillator(), filter = audio.createBiquadFilter(), gain = audio.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = 50;
      filter.type = "lowpass";
      filter.frequency.value = 700;
      gain.gain.value = 0;
      osc.connect(filter).connect(gain).connect(audio.destination);
      osc.start();
      buzz = { gain: gain, osc: osc, timer: 0 };
    }
    clearInterval(buzz.timer);
    if (!on) { buzz.gain.gain.setTargetAtTime(0, audio.currentTime, 0.05); return; }
    buzz.timer = setInterval(function () {
      if (document.hidden) { buzz.gain.gain.setTargetAtTime(0, audio.currentTime, 0.05); return; }
      var r = Math.random();
      buzz.gain.gain.setTargetAtTime(r < 0.12 ? 0.03 : r < 0.3 ? 0.001 : 0.011, audio.currentTime, 0.02);
      buzz.osc.frequency.setTargetAtTime(r < 0.12 ? 58 : 50, audio.currentTime, 0.03);
      try {
        if (Math.random() < 0.07) crackle(1 + Math.floor(Math.random() * 3));
        if (Math.random() < 0.012) zap(0.08 + Math.random() * 0.1, 0.05);
      } catch (e) {}
    }, 130);
  }

  // The soft rush of the drive that runs underneath while a file types out.
  var bed = null;
  function typingBed(on) {
    if (on) {
      if (bed || state.sound !== "on" || !startAudio()) return;
      var src = audio.createBufferSource(), filter = audio.createBiquadFilter(), gain = audio.createGain();
      var loop = clips.scroll && clips.scroll[0];   // your own looping sound, if one is listed
      src.loop = true;
      if (loop) {
        src.buffer = loop;
        gain.gain.value = 0.5;
        src.connect(gain).connect(audio.destination);
      } else {
        src.buffer = noise;
        filter.type = "bandpass";
        filter.frequency.value = 1200;
        filter.Q.value = 0.7;
        gain.gain.value = 0.035;
        src.connect(filter).connect(gain).connect(audio.destination);
      }
      src.start();
      bed = { src: src, gain: gain, own: !!loop };
    } else if (bed) {
      bed.gain.gain.setTargetAtTime(0, audio.currentTime, 0.02);
      bed.src.stop(audio.currentTime + 0.15);
      bed = null;
    }
  }

  // kind is one of: "type", "page", "back", "button", "hover", "done"
  function sound(kind) {
    if (state.sound !== "on" || !startAudio()) return;
    try {
      if (audio.state === "suspended") audio.resume();

      if (kind === "type" && bed && bed.own) return;   // the loop is already doing the typing

      var own = clips[kind];
      if (own && own.length) {
        var src = audio.createBufferSource(), g = audio.createGain();
        src.buffer = own[Math.floor(Math.random() * own.length)];
        g.gain.value = 0.5;
        if (outcast) {                            // off-speed, and now and then a key does not sound at all
          if (kind === "type" && Math.random() < 0.15) return;
          src.playbackRate.value = 0.55 + Math.random() * 0.75;
        }
        src.connect(g).connect(audio.destination);
        src.start();
        if (outcast) broken(kind);
        return;
      }

      if (kind === "type") {                 // a dry, low-pitched key click
        clack(1000 + Math.random() * 700, 0.016, 0.34 + Math.random() * 0.1, 0, 1.2);
        if (Math.random() < 0.3) clack(4300, 0.008, 0.1);                     // now and then a brighter edge
        if (Math.random() < 0.2) clack(1300, 0.014, 0.22, 0.012, 1.2);        // or a slightly longer strike
      } else if (kind === "hover") {         // faint tick
        clack(4200, 0.012, 0.07);
      } else if (kind === "button") {        // firm key press and release
        clack(1900, 0.05, 0.3);
        thump(150, 0.05, 0.14);
        clack(3200, 0.03, 0.12, 0.085);
      } else if (kind === "page") {          // enter key, a short burst from the drive, two more clicks
        clack(1200, 0.014, 0.6, 0, 1.2);
        thump(120, 0.03, 0.12);
        clack(1000, 0.05, 0.2, 0.045, 0.8);
        clack(1500, 0.012, 0.3, 0.12, 1.2);
        clack(1100, 0.012, 0.28, 0.19, 1.2);
      } else if (kind === "back") {          // the same, shorter
        clack(1200, 0.014, 0.55, 0, 1.2);
        thump(120, 0.03, 0.12);
        clack(1500, 0.012, 0.28, 0.09, 1.2);
      } else if (kind === "done") {          // two-tone confirmation beep
        blip(880, 0.08, 0.05, 0);
        blip(1320, 0.08, 0.05, 0.09);
      }
      if (outcast) broken(kind);
    } catch (e) { console.warn("Codex sound:", e); }
  }

  /* ---------- Turning the simple markup in content.js into HTML ---------- */

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // {{File Title}} becomes a link to the file with that title.
  function fileLink(whole, title) {
    var name = title.trim(), want = name.toLowerCase();
    var n = numberOf(name);
    if (n) return '<a class="xref" href="' + linkTo(n) + '">[ ' + name + ' ]</a>';
    for (var i = 0; i < hiddenFiles.length; i++) {
      if (hiddenFiles[i].title.toLowerCase() === want) {
        return '<a class="xref" href="#' + slug(name) + '">[ ' + name + ' ]</a>';
      }
    }
    return name;
  }

  // ((chevron 2)) becomes a small drawn rank mark.
  var MARKS = {
    pip:     '<circle cx="6" cy="6" r="3"/>',
    bar:     '<rect x="2" y="3.5" width="8" height="5"/>',
    chevron: '<path d="M1.5 9 L6 3.5 L10.5 9" fill="none" stroke="currentColor" stroke-width="2"/>',
    star:    '<path d="M6 0.8 L7.5 4.4 L11.4 4.7 L8.4 7.2 L9.3 11 L6 9 L2.7 11 L3.6 7.2 L0.6 4.7 L4.5 4.4 Z"/>'
  };
  // ((shield 1)) to ((shield 7)): rank marks in the style of the Brotherhood's
  // armour decals. A shield, hollow for the lowest tier and solid above it;
  // chevrons under it, bars over it, then wings, a sword and lozenges.
  var SHIELD = "M0 0 H10 V6.8 L5 10.9 L0 6.8 Z";
  var WING = "M5.2 0.4 C2 1.2 0.3 4 0.4 7 L1.5 6.6 L0.9 8.9 L2.1 8.5 L1.8 10.6 L3 10.1 L3.2 12 L4.3 11.3 " +
             "L5.2 12.8 V10.4 C3.6 9.4 2.9 7.2 3.1 5 C3.3 3.2 4 1.6 5.2 0.4 Z";
  var WINGS = '<path d="' + WING + '"/><path transform="translate(22 0) scale(-1 1)" d="' + WING + '"/>';
  var TALL = "M0 0 H10 V11.9 L5 16 L0 11.9 Z";
  var SWORD = "M5 .8 L5.6 1.8 V10.7 H7.7 L8.25 11.2 L7.7 11.7 H5.6 V15.5 H4.4 V11.7 H2.3 L1.75 11.2 L2.3 10.7 H4.4 V1.8 Z";
  function lozenge(cx, cy, w, h) {
    return '<path d="M' + cx + " " + (cy - h / 2) + " L" + (cx + w / 2) + " " + cy + " L" + cx + " " + (cy + h / 2) + " L" + (cx - w / 2) + " " + cy + ' Z"/>';
  }
  var TIERS = [
    null,
    { w: 10, h: 10.9, d: '<path d="M.65 .65 H9.35 V6.5 L5 10.05 L.65 6.5 Z" fill="none" stroke="currentColor" stroke-width="1.3"/>' },
    { w: 10, h: 10.9, d: '<path d="' + SHIELD + '"/>' },
    { w: 10, h: 15,   d: '<path d="' + SHIELD + '"/><path d="M0 8.3 L5 12.4 L10 8.3 V10.9 L5 15 L0 10.9 Z"/>' },
    { w: 10, h: 19.1, d: '<path d="' + SHIELD + '"/><path d="M0 8.3 L5 12.4 L10 8.3 V10.9 L5 15 L0 10.9 Z"/>' +
                         '<path d="M0 12.4 L5 16.5 L10 12.4 V15 L5 19.1 L0 15 Z"/>' },
    { w: 10, h: 16.3, d: '<rect width="10" height="2"/><rect y="2.7" width="10" height="2"/><path transform="translate(0 5.4)" d="' + SHIELD + '"/>' },
    { w: 22, h: 21.1, d: WINGS + '<path transform="translate(6 0)" fill-rule="evenodd" d="' + TALL + " " + SWORD + '"/>' + lozenge(11, 18.85, 5.7, 4.5) },
    { w: 22, h: 16.4, d: WINGS + '<path transform="translate(6 0)" d="M.4 .4 H9.6 V11.7 L5 15.5 L.4 11.7 Z" fill="none" stroke="currentColor" stroke-width=".8"/>' +
                         lozenge(11, 3.1, 3.6, 4.2) + lozenge(11, 7.3, 3.6, 4.2) + lozenge(11, 11.5, 3.6, 4.2) }
  ];

  function rankMark(whole, kind, count) {
    if (kind === "shield" && TIERS[+count]) {
      var t = TIERS[+count];
      return '<svg class="mark" style="height:' + (t.h * 0.16).toFixed(2) + 'em" viewBox="0 0 ' + t.w + " " + t.h + '" aria-hidden="true">' + t.d + "</svg>";
    }
    if (!MARKS[kind]) return whole;
    var n = Math.max(1, Math.min(3, +count)), out = "";
    for (var k = 0; k < n; k++) out += '<g transform="translate(' + (k * 12) + ' 0)">' + MARKS[kind] + "</g>";
    return '<svg class="mark" viewBox="0 0 ' + (n * 12) + ' 12" aria-hidden="true">' + out + "</svg>";
  }

  // The Maxson name is blacked out in the hidden Outcast colours (the praise
  // lines are swapped to Bob instead, further down).
  function strike(html) {
    if (plain) return html;   // files left as written keep their names
    return html.replace(/((?:Arthur |Roger )?Maxson)(?! Black)(?![^<]*>)/g, '<span class="oc">$1</span>');
  }

  // In the hidden Outcast colours some words are swapped. Both versions are
  // put in the page and the styles show one or the other.
  function swap(orig, alt) {
    return '<span class="oc-orig">' + orig + '</span><span class="oc-alt">' + alt + "</span>";
  }

  // Praise goes to Bob. Each entry is the words before the name, the name as
  // written, and the words after it.
  var PRAISE = [
    ["Honour ", "Arthur Maxson", ""],
    ["honours ", "him", ""],
    ["the one ", "Roger Maxson", " gave us"],
    ["as ", "Roger Maxson", " founded it"]
  ];

  // Brotherhood words become the Outcasts' own. Longer phrases come first.
  var OUTCAST_WORDS = [
    ["Brotherhood of Steel", "Brotherhood Outcasts"],
    ["Brothers and Sisters", "Outcasts"],
    ["Brother or Sister", "Outcast"],
    ["Brother and Sister", "Outcast"],
    ["The Brotherhood's", "The Outcasts'"],
    ["the Brotherhood's", "the Outcasts'"],
    ["The Brotherhood", "The Outcasts"],
    ["the Brotherhood", "the Outcasts"],
    ["Brotherhood", "Outcast"],
    ["Elders", "Chapter Masters"], ["Elder", "Chapter Master"],
    ["Paladins", "Defenders"], ["Paladin", "Defender"],
    ["Knights", "Outcasts"], ["Knight", "Outcast"],
    ["Scribes", "Specialists"], ["Scribe", "Specialist"], ["Scribal", "Specialist"],
    ["Chapters", "Detachments"], ["Chapter", "Detachment"],
    ["chapters", "detachments"], ["chapter", "detachment"]
  ];
  var outcastMap = {}, outcastRe = new RegExp(
    "\\b(" + OUTCAST_WORDS.map(function (w) {
      outcastMap[w[0]] = w[1];
      return w[0];
    }).join("|") +
    ")\\b(?! Lyons)(?![^<]*>)", "g");

  function outcastWords(html) {
    PRAISE.forEach(function (p) {
      var words = function (s) { return s.replace(/ /g, "\\s+"); };
      // the name may already be wrapped by strike()
      html = html.replace(new RegExp("(" + words(p[0]) + ')(?:<span class="oc">)?' + words(p[1]) + "(?:</span>)?(?=" + words(p[2]) + ")", "g"),
        function (whole, before) { return before + swap(p[1], "Bob"); });
    });
    return html.replace(outcastRe, function (word) { return swap(word, outcastMap[word]); });
  }

  function inline(s) {
    return strike(escapeHtml(s)
      .replace(/\(\((\w+) (\d)\)\)/g, rankMark)
      .replace(/\[REDACTED\]/g, '<span class="redacted" title="Redacted">[REDACTED]</span>')
      .replace(/\{\{(.+?)\}\}/g, fileLink)
      .replace(/\[\[(.+?)\]\]/g, '<mark class="todo">[$1]</mark>')
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/\*(.+?)\*/g, "<i>$1</i>"));
  }

  var plain = false;   // true while showing a file whose words are left as written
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
            var parts = inline(c).split(" / ");
            var cell = parts.length > 1 ? parts.map(function (x) { return '<span class="ln">' + x + "</span>"; }).join("") : parts[0];
            return "<" + tag + span + ">" + cell + "</" + tag + ">";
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
    return plain ? html.join("\n") : outcastWords(html.join("\n"));
  }

  /* ---------- Typewriter ---------- */

  var typing = null; // the running animation, if any

  // The block cursor. It sits after the last letter typed so far.
  var caret = document.createElement("span");
  caret.className = "caret cursor";
  caret.setAttribute("aria-hidden", "true");
  function caretAfter(node) {
    if (node && node.parentNode) node.parentNode.insertBefore(caret, node.nextSibling);
  }
  function caretToEnd(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), last = null;
    while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) last = walker.currentNode;
    caretAfter(last);
  }

  function finishTyping() {
    typingBed(false);
    if (!typing) return;
    cancelAnimationFrame(typing.frame);
    typing.nodes.forEach(function (n) { n.node.nodeValue = n.text; });
    typing.root.querySelectorAll(".pending").forEach(function (el) { el.classList.remove("pending"); });
    caretToEnd(typing.root);
    typing = null;
  }

  function typeOut(root) {
    finishTyping();
    // No typing when motion is off, or when the tab is in the background.
    if (state.motion !== "on" || document.hidden) { caretToEnd(root); return; }
    caret.remove();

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
    var index = 0, shown = 0, done = 0, last = performance.now(), nextKey = last + 260;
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

      while (budget > 0 && index < nodes.length) {
        var item = nodes[index];
        if (shown === 0) { reveal(item.node); caretAfter(item.node); }
        var take = Math.min(budget, item.text.length - shown);
        shown += take;
        budget -= take;
        item.node.nodeValue = item.text.slice(0, shown);
        if (shown >= item.text.length) { index++; shown = 0; }
      }

      if (now >= nextKey) { sound("type"); nextKey = now + 62 + Math.random() * 30; typingBed(true); }

      if (index < nodes.length) job.frame = requestAnimationFrame(step);
      else finishTyping();
    }
    job.frame = requestAnimationFrame(step);
  }

  /* ---------- Pages ---------- */

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // The line and stamp under a file's title.
  function stampFor(file) {
    if (typeof file.stamp === "string") return file.stamp;
    if (file.hidden) return "RESTRICTED";
    if (/\(OOC\)/.test(file.title)) return "OOC";
    if (/\*\*STATUS:\*\* In force/.test(file.body)) return "IN FORCE";
    return "";
  }
  function showMeta(file, label, clearance) {
    $("file-access").textContent = "> ACCESSING FILE " + label + " ... CLEARANCE: " + clearance + " ... OK";
    var stamp = stampFor(file);
    $("file-stamp").textContent = stamp;
    $("file-stamp").hidden = !stamp;
  }

  // Restart the slide-in animation on a view.
  function enter(el) {
    el.classList.remove("enter");
    void el.offsetWidth;
    el.classList.add("enter");
  }

  function showHome() {
    finishTyping();
    if (!$("view-file").hidden) sound("back");
    $("view-file").hidden = true;
    $("view-home").hidden = false;
    enter($("view-home"));
    $("ftr-status").textContent = "> ACCESS GRANTED // " + files.length + " FILES ONLINE";
    $("ftr-progress").hidden = true;
    $("ftr-keys").textContent = "↑ ↓ select · enter open · / search";
    document.title = settings.tabTitle;
    window.scrollTo(0, 0);
  }

  function showFile(n) {
    var file = files[n - 1];
    var oc = outcast && file.outcast;          // the Eastern Codex text, in the Outcast colours
    var pn = step(n, -1), nn = step(n, 1);
    var prev = files[pn - 1], next = files[nn - 1];
    $("view-home").hidden = true;
    $("view-file").hidden = false;
    enter($("view-file"));

    plain = !!oc;
    $("file-title").innerHTML = pad(n) + " / " + (oc ? escapeHtml(oc.title) : outcastWords(escapeHtml(file.title)));
    showMeta(oc ? { stamp: "RECOVERED", body: "" } : file, pad(n), oc ? "OUTCAST" : "INITIATE");
    $("file-body").innerHTML = render(oc ? oc.body : file.body);

    $("nav-prev").href = $("end-prev").href = linkTo(pn);
    $("nav-next").href = $("end-next").href = linkTo(nn);
    ["nav-prev", "end-prev"].forEach(function (id) { $(id).classList.toggle("off", !prev); });
    ["nav-next", "end-next"].forEach(function (id) { $(id).classList.toggle("off", !next); });
    $("end-prev").querySelector("span").textContent = prev ? pad(pn) + " / " + titleOf(prev) : "";
    $("end-next").querySelector("span").textContent = next ? pad(nn) + " / " + titleOf(next) : "";

    $("ftr-status").textContent = "> ACCESS GRANTED // FILE " + pad(n) + " OF " + pad(files.length);
    $("ftr-progress").hidden = false;
    $("ftr-progress").firstElementChild.style.width = (n / files.length * 100) + "%";
    $("ftr-keys").textContent = "← → turn page · esc directory";
    document.title = titleOf(file) + " • " + settings.tabTitle;
    window.scrollTo(0, 0);
    sound("page");
    typeOut($("file-body"));
  }

  // A hidden file: opened from its parent, and leads back to it.
  function showHidden(file) {
    var p = numberOf(file.parent);
    var back = linkTo(p);
    $("view-home").hidden = true;
    $("view-file").hidden = false;
    enter($("view-file"));

    plain = !!file.plain;
    $("file-title").innerHTML = (p ? pad(p) + ".A" : "--") + " / " + (plain ? escapeHtml(file.title) : outcastWords(escapeHtml(file.title)));
    showMeta(file, p ? pad(p) + ".A" : "--", file.clearance || "RECRUITER");
    $("file-body").innerHTML = render(file.body);

    $("nav-prev").href = $("end-prev").href = back;
    ["nav-prev", "end-prev"].forEach(function (id) { $(id).classList.remove("off"); });
    ["nav-next", "end-next"].forEach(function (id) { $(id).classList.add("off"); });
    $("end-prev").querySelector("span").textContent = p ? pad(p) + " / " + files[p - 1].title : "Directory";
    $("end-next").querySelector("span").textContent = "";

    $("ftr-status").textContent = "> ACCESS GRANTED // RESTRICTED FILE";
    $("ftr-progress").hidden = true;
    $("ftr-keys").textContent = "← back · esc directory";
    document.title = file.title + " • " + settings.tabTitle;
    window.scrollTo(0, 0);
    sound("page");
    typeOut($("file-body"));
  }

  function currentFile() {
    var want = decodeURIComponent(location.hash.slice(1));
    if (/^\d+$/.test(want)) return +want >= 1 && +want <= files.length ? +want : 0;   // old numbered links
    for (var i = 0; i < files.length; i++) if (slug(files[i].title) === want) return i + 1;
    return 0;
  }

  // A title turned to noise, the same every time for the same title.
  function garble(title) {
    var glyphs = "\u2593\u2592\u2591#%@&?/\\=+<>!$", out = "", seed = 7;
    for (var i = 0; i < title.length; i++) {
      seed = (seed * 31 + title.charCodeAt(i)) % 9973;
      out += title[i] === " " ? " " : (seed % 5 === 0 ? title[i].toUpperCase() : glyphs[seed % glyphs.length]);
    }
    return escapeHtml(out);
  }

  // In the Outcast colours: the next file up or down that can still be read.
  function step(n, by) {
    var m = n + by;
    if (outcast) while (files[m - 1] && !files[m - 1].outcast) m += by;
    return files[m - 1] ? m : 0;
  }
  // The title a file goes by at the moment.
  function titleOf(file) { return outcast && file.outcast ? file.outcast.title : file.title; }

  var tearOnce = function () {};   // filled in by setup()
  function denied() {
    sound("denied");
    if (state.motion === "on") tearOnce(2);
  }

  function route() {
    var n = currentFile();
    if (n && outcast && !files[n - 1].outcast) {   // a corrupted file cannot be read
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      denied();
      showHome();
      return;
    }
    var h = n ? null : hiddenAt(location.hash);
    // an old numbered link is quietly given its permanent address
    if (n && location.hash !== linkTo(n)) { try { history.replaceState(null, "", linkTo(n)); } catch (e) {} }
    if (h && h.outcastOnly && !outcast) h = null;   // only readable in the Outcast colours
    if (n) showFile(n); else if (h) showHidden(h); else showHome();
  }

  /* ---------- Directory search ---------- */

  // The plain words of each file, for searching.
  var searchText = files.map(function (file) {
    return (file.title + " " + file.body).replace(/\(\(\w+ \d\)\)/g, " ").replace(/[\[\]*|>#]/g, " ").replace(/\s+/g, " ").toLowerCase();
  });

  function visibleLinks() {
    return Array.prototype.slice.call(document.querySelectorAll("#dir-list li:not([hidden]) a"));
  }

  function search() {
    var q = $("dir-search").value.trim().toLowerCase();
    var shown = 0;
    // Group headings are hidden while searching.
    document.querySelectorAll("#dir-list li.sec").forEach(function (li) { li.hidden = q !== ""; });
    document.querySelectorAll("#dir-list li.oc-file").forEach(function (li) { li.hidden = !outcast || q !== ""; });
    document.querySelectorAll("#dir-list li:not(.sec):not(.oc-file)").forEach(function (li, i) {
      var count = q ? searchText[i].split(q).length - 1 : 0;
      li.hidden = q !== "" && count === 0;
      li.querySelector(".hit").textContent = count ? "(" + count + (count === 1 ? " match)" : " matches)") : "";
      if (!li.hidden) shown++;
    });
    $("dir-empty").hidden = shown > 0;
  }

  /* ---------- Copying a whole file ---------- */

  function copyFile() {
    finishTyping();
    var text = $("file-title").innerText + "\n\n" + $("file-body").innerText.trim() + "\n";
    var done = function (ok) {
      $("btn-copy").textContent = ok ? "[ COPIED ]" : "[ SELECT AND COPY BY HAND ]";
      sound(ok ? "done" : "button");
      setTimeout(function () { $("btn-copy").textContent = "[ COPY FILE ]"; }, 1800);
    };
    // Older way of copying, for browsers that refuse the modern one.
    var oldWay = function () {
      var box = document.createElement("textarea");
      box.value = text;
      box.style.position = "fixed";
      box.style.opacity = "0";
      document.body.appendChild(box);
      box.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      box.remove();
      done(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, oldWay);
    } else {
      oldWay();
    }
  }

  /* ---------- Start-up screen ---------- */

  // The start-up screen shown when the hidden Outcast colours are switched on.
  function outcastBoot() {
    if (state.motion !== "on" || document.hidden) return;
    playBoot([
      "UTAH DETACHMENT FIELD TERMINAL",
      "BROTHERHOOD OUTCASTS // SALVAGED UNIT",
      "",
      "> WARNING .................... UNAUTHORISED ACCESS",
      "> CLEARANCE CHECK ............ FAILED",
      "> CLEARANCE CHECK ............ BYPASSED",
      "> CHAPTER RECORDS ............ OVERRIDDEN",
      "> ELDER'S SEAL ............... REVOKED",
      "> UPLINK TO LOST HILLS ....... REESTABLISHED",
      "> CONNECTION SEVERED BY: PROTECTOR COMMISSAR [REDACTED]",
      "> HIDDEN VALLEY .............. STANDING BY",
      "> DISPLAY .................... DAMAGED",
      "",
      "WE ARE THE TRUE BROTHERHOOD."
    ], 1600);
  }

  function boot() {
    var seen = false;
    try { seen = sessionStorage.getItem("codex-booted"); sessionStorage.setItem("codex-booted", "1"); } catch (e) {}
    if (seen || state.motion !== "on" || document.hidden) return;
    if (outcast) { outcastBoot(); return; }

    playBoot([
      settings.headerName.toUpperCase() + " ARCHIVE TERMINAL",
      "BROTHERHOOD OF STEEL // SCRIBE NETWORK",
      "",
      "> CHECKING MEMORY ............ 64K OK",
      "> LINKING TO ARCHIVE ......... OK",
      "> UPLINK TO LOST HILLS ....... NO SIGNAL",
      "> COURIER RELAY .............. STANDING BY",
      "> LOADING CODEX .............. " + files.length + " FILES",
      "> VERIFYING CLEARANCE ........ GRANTED",
      "",
      "AD VICTORIAM."
    ], 1300);
  }

  // Types the given lines over the whole screen, then fades away.
  function playBoot(lines, pause) {
    var text = lines.join("\n");
    var el = $("boot"), out = $("boot-text");
    var shown = 0, timer = 0, closed = false;
    el.classList.remove("done");
    el.hidden = false;

    function close() {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      el.classList.add("done");
      enter($(currentFile() || hiddenAt(location.hash) ? "view-file" : "view-home"));
      setTimeout(function () { el.hidden = true; }, 450);
      document.removeEventListener("keydown", close, true);
      el.removeEventListener("click", close);
    }
    el.addEventListener("click", close);
    document.addEventListener("keydown", close, true);

    // Speed of the start-up screen: raise TYPE_MS or LINE_MS to slow it down.
    var TYPE_MS = 22;    // wait between keystrokes (two characters each)
    var LINE_MS = 170;   // extra wait at the end of every line

    function tick() {
      if (closed) return;
      var lineEnd = text.indexOf("\n", shown);
      if (lineEnd < 0) lineEnd = text.length;
      var atEnd = shown + 2 >= lineEnd;
      shown = atEnd ? Math.min(lineEnd + 1, text.length) : shown + 2;
      out.textContent = text.slice(0, shown) + "█";
      if (shown >= text.length) { timer = setTimeout(close, pause); return; }
      timer = setTimeout(tick, atEnd ? LINE_MS : TYPE_MS);
    }
    tick();
  }

  /* ---------- Setting up ---------- */

  function setup() {
    $("hdr-name").innerHTML = outcastWords(escapeHtml(settings.headerName));
    $("hdr-terminal").textContent = settings.headerTerminal;
    $("cover-org").innerHTML = settings.coverLineOutcast
      ? swap(escapeHtml(settings.coverLine), escapeHtml(settings.coverLineOutcast))
      : outcastWords(escapeHtml(settings.coverLine));
    $("cover-title").textContent = settings.title;
    $("cover-motto").innerHTML = outcastWords(strike(escapeHtml(settings.motto)));
    // one span per line, so each line can be blacked out in the Outcast colours
    $("cover-credits").innerHTML = settings.credits.split("\n").map(function (line) {
      return '<span class="credit-line">' + inline(line) + "</span>";
    }).join("\n");
    // Outcast colours only: a quote and a sign-off under the cover.
    if (settings.outcastQuote) {
      var signoff = document.createElement("p");
      signoff.className = "cover-signoff";
      signoff.innerHTML = "<i>&ldquo;" + escapeHtml(settings.outcastQuote) + "&rdquo;</i>" +
        (settings.outcastSignoff ? '<span class="by">' + escapeHtml(settings.outcastSignoff)
          .replace(/\[REDACTED\]/g, '<span class="redacted" title="Redacted">[REDACTED]</span>') + "</span>" : "");
      $("cover-credits").parentNode.insertBefore(signoff, $("cover-credits").nextSibling);
    }
    $("ftr-right").textContent = settings.footerRight;
    var uplink = function (s) {
      return escapeHtml(s || "").replace(/\[(.+?)\]/g, function (whole, word) {
        return word === "REDACTED" ? '<span class="redacted" title="Redacted">[REDACTED]</span>'
                                   : '<span class="alert">[' + word + "]</span>";
      });
    };
    $("ftr-uplink").innerHTML = settings.footerUplinkOutcast
      ? swap(uplink(settings.footerUplink), uplink(settings.footerUplinkOutcast))
      : uplink(settings.footerUplink);

    $("dir-list").innerHTML = files.map(function (file, i) {
      var heading = file.section ? '<li class="sec" style="--i:' + i + '"><span class="ttl">' + escapeHtml(file.section) + "</span></li>" : "";
      // In the Outcast colours a file shows its Eastern Codex title, or is corrupted.
      var other = file.outcast ? escapeHtml(file.outcast.title)
        : '<span class="garble">' + garble(file.title) + '</span> <span class="corrupt">[CORRUPTED]</span>';
      return heading + '<li class="' + (file.outcast ? "has-oc" : "no-oc") + '" style="--i:' + i + '"><a href="' + linkTo(i + 1) +
        '"><span class="num">[' + pad(i + 1) + "]</span>" +
        '<span class="ttl">' + swap(escapeHtml(file.title), other) + '</span><span class="hit"></span></a></li>';
    }).join("") + hiddenFiles.filter(function (f) { return f.outcastOnly; }).map(function (file) {
      return '<li class="oc-file" hidden><a href="#' + slug(file.title) + '"><span class="num">[--]</span>' +
        escapeHtml(file.title) + "</a></li>";
    }).join("");

    // In the Outcast colours the chapter's own files are corrupted: they will
    // not open, and trying gives an error noise and a tear across the screen.
    $("dir-list").addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (!outcast || !a || !a.closest(".no-oc")) return;
      e.preventDefault();
      denied();
    }, true);

    // The secret switch. Six quick clicks on "Maxson" in the credits turn the
    // Outcast colours on; six more, or the COLOR button, turn them off again.
    $("cover-credits").innerHTML = $("cover-credits").innerHTML.replace("Sentinel Maxson", 'Sentinel <span id="secret">Maxson</span>');
    var secret = $("secret"), clicks = 0, clickTimer = 0;
    if (secret) secret.addEventListener("click", function () {
      clicks++;
      clearTimeout(clickTimer);
      clickTimer = setTimeout(function () { clicks = 0; }, 2500);
      if (clicks < 6) return;
      clicks = 0;
      outcast = !outcast;
      save("outcast", outcast ? "on" : "off");
      applyState();
      setBuzz();
      sound(outcast ? "shatter" : "done");
      if (outcast) outcastBoot();
    });

    $("btn-color").addEventListener("click", function () {
      if (outcast) {
        outcast = false; save("outcast", "off"); applyState(); setBuzz(); sound("button");
        var open = hiddenAt(location.hash);
        if (open && open.outcastOnly) location.hash = "#";
        else if (currentFile()) route();
        return;
      }
      state.color = COLORS[(COLORS.indexOf(state.color) + 1) % COLORS.length];
      save("color", state.color);
      applyState();
      sound("button");
    });
    // Hidden: on the main directory, click the SOUND button ten times inside ten seconds and
    // the music in sounds/hail-maxson.mp3 plays the next time the sound is on,
    // with img/hail.webp shown in place of the emblem.
    // Switching the sound off stops it. Delete this block and the file to remove it.
    var flips = [], musicArmed = false, music = null;
    function secretMusic() {
      var now = Date.now();
      // Only clicks made on the main directory count; anywhere else wipes the tally.
      if ($("view-home").hidden) { flips = []; musicArmed = false; }
      else {
        flips.push(now);
        flips = flips.filter(function (t) { return now - t <= 10000; });
        if (flips.length >= 10) { musicArmed = true; flips = []; }
      }
      if (state.sound !== "on") { if (music) music.pause(); return; }
      if (!musicArmed) return;
      musicArmed = false;
      if (!music) {
        music = new Audio("sounds/hail-maxson.mp3");
        // The emblem gives way to the picture for as long as the music plays.
        music.addEventListener("playing", function () { document.body.classList.add("hail-on"); });
        ["pause", "ended"].forEach(function (e) {
          music.addEventListener(e, function () { document.body.classList.remove("hail-on"); });
        });
      }
      music.currentTime = 0;
      music.play().catch(function () {});
    }

    $("btn-sound").addEventListener("click", function () {
      toggle("sound", "off", "on");
      setHum(state.sound === "on");
      if (state.sound !== "on") typingBed(false);
      sound("button");
      secretMusic();
    });
    $("btn-motion").addEventListener("click", function () {
      toggle("motion", "on", "off");
      sound("button");
      if (state.motion === "off") finishTyping();
    });
    $("btn-copy").addEventListener("click", copyFile);

    $("dir-search").addEventListener("input", search);
    $("dir-search").addEventListener("keydown", function (e) {
      var links = visibleLinks();
      if (e.key === "Enter" && links.length) location.hash = links[0].getAttribute("href");
      else if (e.key === "ArrowDown" && links.length) { e.preventDefault(); links[0].focus(); }
      else if (e.key === "Escape") { this.value = ""; search(); }
      e.stopPropagation();
    });

    // A soft tick when the pointer moves onto a directory line.
    $("dir-list").addEventListener("mouseover", function (e) {
      var a = e.target.closest("a");
      if (a && !a.contains(e.relatedTarget)) sound("hover");
    });

    // Click the text (or press space/enter) to skip the typing.
    $("file-body").addEventListener("click", finishTyping);

    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var n = currentFile();
      var h = n ? null : hiddenAt(location.hash);

      if (h) {
        var p = numberOf(h.parent);
        if (e.key === "ArrowLeft") location.hash = linkTo(p);
        else if (e.key === "Escape") location.hash = "#";
        else if ((e.key === " " || e.key === "Enter") && typing && e.target === document.body) {
          e.preventDefault();
          finishTyping();
        }
        return;
      }

      if (n) {
        if (e.key === "ArrowRight" && step(n, 1)) location.hash = linkTo(step(n, 1));
        else if (e.key === "ArrowLeft" && step(n, -1)) location.hash = linkTo(step(n, -1));
        else if (e.key === "Escape") location.hash = "#";
        else if ((e.key === " " || e.key === "Enter") && typing && e.target === document.body) {
          e.preventDefault();
          finishTyping();
        }
        return;
      }

      // On the front page: arrows walk the directory, "/" jumps to the search box.
      var links = visibleLinks();
      var at = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && links.length) {
        e.preventDefault();
        links[Math.min(at + 1, links.length - 1)].focus();
      } else if (e.key === "ArrowUp" && links.length) {
        e.preventDefault();
        if (at <= 0) $("dir-search").focus(); else links[at - 1].focus();
      } else if (e.key === "/") {
        e.preventDefault();
        $("dir-search").focus();
      }
    });

    // If sound was left on last visit, start the hum on the first click or key press
    // (browsers do not allow sound before that).
    var wake = function () {
      if (state.sound === "on") setHum(true);
      document.removeEventListener("pointerdown", wake);
      document.removeEventListener("keydown", wake);
    };
    document.addEventListener("pointerdown", wake);
    document.addEventListener("keydown", wake);

    // Outcast colours only: every few seconds the picture tears. Two bands of
    // the screen jump sideways for a moment, two or three times in a row.
    tearOnce = function (left) {
      var scr = document.querySelector(".screen"), top = scr.getBoundingClientRect().top;
      var place = function (ids, hgt, dx) {
        var y = Math.round(Math.random() * (window.innerHeight - hgt) - top);
        ids.forEach(function (id) { $(id).setAttribute("y", y); $(id).setAttribute("height", hgt); });
        $(ids[1]).setAttribute("dx", dx);
      };
      var dir = Math.random() < 0.5 ? -1 : 1;
      place(["tear-bg1", "tear-b1"], 24 + Math.round(Math.random() * 110), dir * (18 + Math.round(Math.random() * 70)));
      place(["tear-bg2", "tear-b2"], 6 + Math.round(Math.random() * 30), -dir * (10 + Math.round(Math.random() * 45)));
      $("tear-ghost").setAttribute("dx", dir * (3 + Math.round(Math.random() * 8)));
      scr.classList.add("torn");
      setTimeout(function () {
        scr.classList.remove("torn");
        if (left > 1) setTimeout(function () { tearOnce(left - 1); }, 30 + Math.random() * 90);
      }, 50 + Math.random() * 90);
    };
    (function tearLoop() {
      setTimeout(function () {
        if (outcast && state.motion === "on" && !document.hidden) { tearOnce(1 + Math.floor(Math.random() * 3)); sound("tear"); }
        tearLoop();
      }, 2500 + Math.random() * 5500);
    })();

    window.addEventListener("hashchange", route);
    applyState();
    route();
    boot();
  }

  setup();
})();
