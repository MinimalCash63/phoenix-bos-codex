/* ------------------------------------------------------------
   Hidden arcade ("recreation subroutines").

   Type ARCADE into the directory search box to open it.
   Six small original games, in an arcade cabinet look of their own:
   black, purple dots and gold trim.

   This file and css/arcade.css are the whole feature. To remove
   it, delete both files and their two lines in index.html.
   ------------------------------------------------------------ */
(function () {
  "use strict";

  // Where the shared leaderboard is kept: the address of a Firebase Realtime
  // Database, such as "https://my-project-default-rtdb.firebaseio.com".
  // Left empty, scores are only kept on the visitor's own device.
  var DB = "https://phoenix-bos-arcade-default-rtdb.firebaseio.com";

  // A copy of the site opened on your own computer keeps its scores to itself,
  // so testing never writes to the real board.
  var LOCAL = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
  if (LOCAL) DB = "";

  var W = 320, H = 240;                 // size of the game screen, in game pixels
  var SCALE = 3;                        // how sharply it is drawn
  var root, canvas, g, current = null, def = null;
  var raf = 0, last = 0, acc = 0, endedAt = 0;
  var held = {}, taps = [];
  var pointer = { x: W / 2, y: H / 2, used: false };
  var col = { fg: "#f2c14e", bright: "#fff3c4", dim: "#a978ff", line: "#4a2596", bg: "#000000" };

  function $(id) { return document.getElementById(id); }
  function R(n) { return Math.random() * n; }
  function RI(n) { return Math.floor(Math.random() * n); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ---------- Sound: short beeps, only when the page's sound is on ---------- */

  var audio = null;
  function beep(freq, len, type) {
    var btn = $("btn-sound");
    if (!btn || btn.textContent.indexOf("ON") < 0) return;
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator(), v = audio.createGain();
      o.type = type || "square";
      o.frequency.value = freq;
      v.gain.setValueAtTime(0.05, audio.currentTime);
      v.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + len);
      o.connect(v); v.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + len);
    } catch (e) {}
  }

  /* ---------- Drawing helpers ---------- */

  function box(x, y, w, h, c) { g.fillStyle = c || col.fg; g.fillRect(Math.round(x), Math.round(y), w, h); }
  function ring(x, y, w, h, c) { g.strokeStyle = c || col.fg; g.lineWidth = 1; g.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, w - 1, h - 1); }
  function text(s, x, y, size, align, c) {
    g.fillStyle = c || col.fg;
    g.font = (size || 8) + "px 'Share Tech Mono', monospace";
    g.textAlign = align || "left";
    g.textBaseline = "top";
    g.fillText(s, x, y);
  }
  // Draws a little picture from rows of text: "#" is a filled pixel.
  function spr(rows, x, y, c, s) {
    s = s || 1;
    g.fillStyle = c || col.fg;
    x = Math.round(x); y = Math.round(y);
    for (var r = 0; r < rows.length; r++)
      for (var k = 0; k < rows[r].length; k++)
        if (rows[r].charAt(k) === "#") g.fillRect(x + k * s, y + r * s, s, s);
  }

  var ART = {
    scribe: [".####...", ".#..#...", ".####...", "######..", "#.##.#..", "..##....", ".#..#...", ".#..#..."],
    ghoul:  ["..###...", ".#.#.#..", ".#####..", "..#.#...", "#####.#.", "..###...", ".#...#..", "#.....#."],
    bug:    ["#......#", ".#.##.#.", ".######.", "###..###", ".######.", "#.#..#.#"],
    bug2:   [".#....#.", "#.####.#", ".######.", "###..###", ".######.", ".#.##.#."],
    turret: ["....#....", "....#....", "...###...", ".#######.", "#########", "#########"],
    bunker: ["..######..", ".########.", "##########", "##.####.##", "##.####.##"],
    rubble: ["..........", "..........", "..#....#..", ".###..##.#", "##########"],
    fly:    ["#..##..#", ".######.", "########", ".######.", "..#..#.."],
    cap:    [".###.", "#.#.#", "##.##", "#.#.#", ".###."]
  };

  /* ---------- Game 1: Tunnel Worm (snake) ---------- */

  function gameWorm() {
    var C = 10, cols = 32, rows = 21, oy = 26;
    var body = [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }];
    var dir = { x: 1, y: 0 }, next = dir, t = 0, step = 0.14, drums = [];
    var D = { left: { x: -1, y: 0 }, right: { x: 1, y: 0 }, up: { x: 0, y: -1 }, down: { x: 0, y: 1 } };
    var s = { score: 0, over: false };

    function taken(x, y) {
      for (var i = 0; i < body.length; i++) if (body[i].x === x && body[i].y === y) return true;
      for (i = 0; i < drums.length; i++) if (drums[i].x === x && drums[i].y === y) return true;
      return false;
    }
    function spot() {
      var p;
      do { p = { x: RI(cols), y: RI(rows) }; } while (taken(p.x, p.y) || (Math.abs(p.x - body[0].x) + Math.abs(p.y - body[0].y)) < 4);
      return p;
    }
    var cap = spot();

    s.update = function (dt) {
      taps.forEach(function (k) {
        var d = D[k];
        if (d && !(d.x === -dir.x && d.y === -dir.y)) next = d;
      });
      t += dt;
      if (t < step) return;
      t = 0; dir = next;
      var h = { x: body[0].x + dir.x, y: body[0].y + dir.y };
      if (h.x < 0 || h.y < 0 || h.x >= cols || h.y >= rows || taken(h.x, h.y)) { s.over = true; return; }
      body.unshift(h);
      if (h.x === cap.x && h.y === cap.y) {
        s.score += 10; beep(660, 0.07);
        step = Math.max(0.06, step * 0.97);
        if (s.score % 50 === 0) drums.push(spot());   // a leaking drum every five caps
        cap = spot();
      } else body.pop();
    };

    s.peek = function () { return { body: body, cap: cap, drums: drums, dir: dir, cols: cols, rows: rows }; };

    s.draw = function () {
      ring(-1, oy - 1, cols * C + 2, rows * C + 2, col.line);
      body.forEach(function (b, i) { box(b.x * C + 1, oy + b.y * C + 1, C - 2, C - 2, i ? col.fg : col.bright); });
      spr(ART.cap, cap.x * C + 2, oy + cap.y * C + 2, col.bright);
      drums.forEach(function (d) {
        ring(d.x * C + 1, oy + d.y * C + 1, C - 2, C - 2, col.dim);
        box(d.x * C + 3, oy + d.y * C + 4, C - 6, 2, col.dim);
      });
    };
    return s;
  }

  /* ---------- Game 2: Archive Run (maze chase) ---------- */

  function gameMaze() {
    var cols = 21, rows = 15, C = 14, ox = 13, oy = 26;
    var grid, tapes, boys, me, ghouls, want, pt, cloak, level = 0;
    var s = { score: 0, over: false };
    var N = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];
    var D = { left: N[1], right: N[0], up: N[3], down: N[2] };

    function open(x, y) { return x >= 0 && y >= 0 && x < cols && y < rows && !grid[y][x]; }

    function build() {
      var x, y, i;
      level++;
      grid = [];
      for (y = 0; y < rows; y++) { grid.push([]); for (x = 0; x < cols; x++) grid[y].push(1); }
      // dig a maze, then knock through extra walls so there is always a way round
      var stack = [{ x: 1, y: 1 }];
      grid[1][1] = 0;
      while (stack.length) {
        var c = stack[stack.length - 1], opts = [];
        for (i = 0; i < 4; i++) {
          var nx = c.x + N[i].x * 2, ny = c.y + N[i].y * 2;
          if (nx > 0 && ny > 0 && nx < cols - 1 && ny < rows - 1 && grid[ny][nx]) opts.push(N[i]);
        }
        if (!opts.length) { stack.pop(); continue; }
        var d = opts[RI(opts.length)];
        grid[c.y + d.y][c.x + d.x] = 0;
        grid[c.y + d.y * 2][c.x + d.x * 2] = 0;
        stack.push({ x: c.x + d.x * 2, y: c.y + d.y * 2 });
      }
      for (y = 1; y < rows - 1; y++) for (x = 1; x < cols - 1; x++) {
        if (!grid[y][x]) continue;
        var across = !grid[y][x - 1] && !grid[y][x + 1] && grid[y - 1][x] && grid[y + 1][x];
        var down = !grid[y - 1][x] && !grid[y + 1][x] && grid[y][x - 1] && grid[y][x + 1];
        if ((across || down) && Math.random() < 0.3) grid[y][x] = 0;
      }
      var cells = [];
      for (y = 0; y < rows; y++) for (x = 0; x < cols; x++) if (!grid[y][x] && x + y > 6) cells.push({ x: x, y: y });
      cells.sort(function () { return Math.random() - 0.5; });
      tapes = cells.slice(0, 20);
      boys = cells.slice(20, 22);
      var far = cells.slice(22).filter(function (p) { return p.x + p.y > 18; });
      ghouls = [];
      for (i = 0; i < Math.min(2 + level, 6); i++) {
        var p = far[i % far.length];
        ghouls.push({ x: p.x, y: p.y, t: -1.5 + R(0.3), from: null });   // they take a moment to notice you
      }
      me = { x: 1, y: 1 }; want = null; pt = 0; cloak = 0;
    }

    // how many steps every open square is from the player
    function distances() {
      var dist = {}, q = [me], i = 0;
      dist[me.x + "," + me.y] = 0;
      while (i < q.length) {
        var c = q[i++];
        for (var k = 0; k < 4; k++) {
          var nx = c.x + N[k].x, ny = c.y + N[k].y, key = nx + "," + ny;
          if (open(nx, ny) && dist[key] === undefined) { dist[key] = dist[c.x + "," + c.y] + 1; q.push({ x: nx, y: ny }); }
        }
      }
      return dist;
    }

    function caught() {
      if (cloak > 0) return false;
      for (var i = 0; i < ghouls.length; i++) if (ghouls[i].x === me.x && ghouls[i].y === me.y) return true;
      return false;
    }

    build();

    s.update = function (dt) {
      var i;
      taps.forEach(function (k) { if (D[k]) want = D[k]; });
      if (cloak > 0) cloak -= dt;

      pt += dt;
      if (pt >= 0.12 && want) {
        pt = 0;
        if (open(me.x + want.x, me.y + want.y)) { me.x += want.x; me.y += want.y; }
        for (i = tapes.length - 1; i >= 0; i--) if (tapes[i].x === me.x && tapes[i].y === me.y) { tapes.splice(i, 1); s.score += 10; beep(740, 0.05); }
        for (i = boys.length - 1; i >= 0; i--) if (boys[i].x === me.x && boys[i].y === me.y) { boys.splice(i, 1); cloak = 5; beep(300, 0.25, "sine"); }
        if (!tapes.length) { s.score += 100; beep(880, 0.3); build(); return; }
      }
      if (caught()) { s.over = true; return; }

      var pace = Math.max(0.13, 0.26 - level * 0.018), dist = null;
      ghouls.forEach(function (gh) {
        gh.t += dt;
        if (gh.t < pace) return;
        gh.t = 0;
        var ways = N.filter(function (d) { return open(gh.x + d.x, gh.y + d.y); });
        var fwd = ways.filter(function (d) { return !gh.from || d.x !== -gh.from.x || d.y !== -gh.from.y; });
        if (fwd.length) ways = fwd;
        var pick = ways[RI(ways.length)];
        if (cloak <= 0 && Math.random() < 0.72) {
          dist = dist || distances();
          var best = 1e9;
          ways.forEach(function (d) {
            var v = dist[(gh.x + d.x) + "," + (gh.y + d.y)];
            if (v !== undefined && v < best) { best = v; pick = d; }
          });
        }
        gh.x += pick.x; gh.y += pick.y; gh.from = pick;
      });
      if (caught()) s.over = true;
    };

    s.peek = function () { return { me: me, ghouls: ghouls, tapes: tapes, boys: boys, grid: grid, cloak: cloak, level: level }; };

    s.draw = function () {
      var x, y;
      for (y = 0; y < rows; y++) for (x = 0; x < cols; x++)
        if (grid[y][x]) box(ox + x * C + 1, oy + y * C + 1, C - 2, C - 2, col.line);
      tapes.forEach(function (t) { box(ox + t.x * C + 4, oy + t.y * C + 5, 6, 4, col.bright); });
      boys.forEach(function (b) { ring(ox + b.x * C + 3, oy + b.y * C + 3, 8, 8, col.fg); box(ox + b.x * C + 6, oy + b.y * C + 6, 2, 2, col.fg); });
      ghouls.forEach(function (gh) { spr(ART.ghoul, ox + gh.x * C + 3, oy + gh.y * C + 3, cloak > 0 ? col.dim : col.fg); });
      if (cloak <= 0 || Math.floor(cloak * 8) % 2) spr(ART.scribe, ox + me.x * C + 4, oy + me.y * C + 3, col.bright);
      else ring(ox + me.x * C + 3, oy + me.y * C + 3, 8, 8, col.dim);
      text("SECTOR " + level + (cloak > 0 ? "   CLOAKED " + Math.ceil(cloak) : ""), W / 2, 14, 8, "center", col.dim);
    };
    return s;
  }

  /* ---------- Game 3: Bunker Watch (missile defence) ---------- */

  function gameBunker() {
    var GROUND = 226;
    var bunkers = [40, 100, 220, 280].map(function (x) { return { x: x, up: true }; });
    var heads = [], shots = [], blasts = [], aim = { x: W / 2, y: 120 };
    var spawn = 1.5, cool = 0, clock = 0;
    var s = { score: 0, over: false };

    s.update = function (dt) {
      clock += dt;
      if (pointer.used) { aim.x = pointer.x; aim.y = pointer.y; }
      else {
        aim.x += ((held.right ? 1 : 0) - (held.left ? 1 : 0)) * 170 * dt;
        aim.y += ((held.down ? 1 : 0) - (held.up ? 1 : 0)) * 170 * dt;
      }
      aim.x = clamp(aim.x, 4, W - 4); aim.y = clamp(aim.y, 30, GROUND - 24);

      cool -= dt;
      if (taps.indexOf("act") >= 0 && cool <= 0) {
        cool = 0.28;
        shots.push({ x: W / 2, y: GROUND - 8, tx: aim.x, ty: aim.y });
        beep(520, 0.05);
      }

      spawn -= dt;
      if (spawn <= 0) {
        spawn = Math.max(0.45, 1.7 - clock * 0.012) * (0.6 + R(0.8));
        var alive = bunkers.filter(function (b) { return b.up; });
        var tx = Math.random() < 0.75 && alive.length ? alive[RI(alive.length)].x : 20 + R(W - 40);
        var sx = 10 + R(W - 20), sp = 22 + clock * 0.35 + R(12);
        var len = Math.sqrt((tx - sx) * (tx - sx) + (GROUND - 24) * (GROUND - 24));
        heads.push({ x: sx, y: 24, sx: sx, vx: (tx - sx) / len * sp, vy: (GROUND - 24) / len * sp });
      }

      shots = shots.filter(function (b) {
        var dx = b.tx - b.x, dy = b.ty - b.y, d = Math.sqrt(dx * dx + dy * dy), mv = 300 * dt;
        if (d <= mv) { blasts.push({ x: b.tx, y: b.ty, r: 1, grow: true, max: 20 }); beep(140, 0.18, "sawtooth"); return false; }
        b.x += dx / d * mv; b.y += dy / d * mv;
        return true;
      });
      blasts = blasts.filter(function (b) {
        if (b.grow) { b.r += 46 * dt; if (b.r >= b.max) b.grow = false; }
        else b.r -= 30 * dt;
        return b.r > 0;
      });
      heads = heads.filter(function (h) {
        h.x += h.vx * dt; h.y += h.vy * dt;
        for (var i = 0; i < blasts.length; i++) {
          var dx = h.x - blasts[i].x, dy = h.y - blasts[i].y;
          if (dx * dx + dy * dy < blasts[i].r * blasts[i].r) { s.score += 25; return false; }
        }
        if (h.y >= GROUND - 4) {
          blasts.push({ x: h.x, y: GROUND - 4, r: 1, grow: true, max: 12 });
          beep(90, 0.3, "sawtooth");
          bunkers.forEach(function (b) { if (b.up && Math.abs(b.x - h.x) < 14) b.up = false; });
          return false;
        }
        return true;
      });
      if (!bunkers.some(function (b) { return b.up; })) s.over = true;
    };

    s.peek = function () { return { heads: heads, bunkers: bunkers, clock: clock }; };

    s.draw = function () {
      box(0, GROUND, W, 1, col.dim);
      bunkers.forEach(function (b) { spr(b.up ? ART.bunker : ART.rubble, b.x - 10, GROUND - 10, b.up ? col.fg : col.dim, 2); });
      spr(ART.turret, W / 2 - 9, GROUND - 12, col.bright, 2);
      g.lineWidth = 1;
      heads.forEach(function (h) {
        g.strokeStyle = col.dim; g.beginPath(); g.moveTo(h.sx, 24); g.lineTo(h.x, h.y); g.stroke();
        box(h.x - 1, h.y - 1, 3, 3, col.bright);
      });
      shots.forEach(function (b) { box(b.x - 1, b.y - 1, 2, 2, col.bright); });
      blasts.forEach(function (b) { g.strokeStyle = col.bright; g.beginPath(); g.arc(b.x, b.y, Math.max(b.r, 0.5), 0, 6.3); g.stroke(); });
      box(aim.x - 5, aim.y, 4, 1, col.fg); box(aim.x + 2, aim.y, 4, 1, col.fg);
      box(aim.x, aim.y - 5, 1, 4, col.fg); box(aim.x, aim.y + 2, 1, 4, col.fg);
    };
    return s;
  }

  /* ---------- Game 4: Perimeter (fixed shooter) ---------- */

  function gamePerimeter() {
    var me = { x: W / 2 }, shots = [], spit = [], bugs = [], dirx = 1, heat = 0, jam = 0, wave = 0, frame = 0, ft = 0;
    var s = { score: 0, over: false };

    function muster() {
      wave++;
      bugs = [];
      for (var r = 0; r < 4; r++) for (var c = 0; c < 8; c++) bugs.push({ x: 34 + c * 28, y: 36 + r * 17 });
      dirx = 1;
    }
    muster();

    s.update = function (dt) {
      me.x = clamp(me.x + ((held.right ? 1 : 0) - (held.left ? 1 : 0)) * 150 * dt, 12, W - 12);
      if (pointer.used) me.x = clamp(pointer.x, 12, W - 12);
      ft += dt; if (ft > 0.4) { ft = 0; frame = 1 - frame; }

      // the gun overheats if you hold the trigger down
      heat = Math.max(0, heat - 0.55 * dt);
      if (jam > 0) jam -= dt;
      if (taps.indexOf("act") >= 0 && jam <= 0) {
        shots.push({ x: me.x, y: 212 });
        heat += 0.22; beep(700, 0.04);
        if (heat >= 1) { jam = 1.4; beep(120, 0.4, "sawtooth"); }
      }

      var speed = (10 + wave * 3) * (1 + (32 - bugs.length) / 16), edge = false;
      bugs.forEach(function (b) { b.x += dirx * speed * dt; if (b.x < 10 || b.x > W - 18) edge = true; });
      if (edge) { dirx = -dirx; bugs.forEach(function (b) { b.y += 8; b.x += dirx * 2; }); }
      if (bugs.length && Math.random() < dt * (0.5 + wave * 0.2)) {
        var b = bugs[RI(bugs.length)];
        spit.push({ x: b.x + 4, y: b.y + 6 });
      }

      shots = shots.filter(function (p) {
        p.y -= 260 * dt;
        for (var i = 0; i < bugs.length; i++) {
          if (p.x >= bugs[i].x - 1 && p.x <= bugs[i].x + 9 && p.y >= bugs[i].y && p.y <= bugs[i].y + 7) {
            bugs.splice(i, 1); s.score += 10; beep(220, 0.06, "sawtooth");
            return false;
          }
        }
        return p.y > 20;
      });
      spit = spit.filter(function (p) {
        p.y += (90 + wave * 8) * dt;
        if (p.y > 212 && p.y < 224 && Math.abs(p.x - me.x) < 9) s.over = true;
        return p.y < H;
      });
      bugs.forEach(function (b) { if (b.y > 200) s.over = true; });
      if (!bugs.length) { s.score += 100; beep(880, 0.3); muster(); }
    };

    s.peek = function () { return { me: me, bugs: bugs, spit: spit, heat: heat, jam: jam, wave: wave }; };

    s.draw = function () {
      bugs.forEach(function (b) { spr(frame ? ART.bug : ART.bug2, b.x, b.y, col.fg); });
      shots.forEach(function (p) { box(p.x, p.y, 1, 5, col.bright); });
      spit.forEach(function (p) { box(p.x, p.y, 2, 4, col.dim); });
      spr(ART.turret, me.x - 9, 212, jam > 0 ? col.dim : col.bright, 2);
      box(0, 226, W, 1, col.dim);
      text("WAVE " + wave, 6, 229, 8, "left", col.dim);
      text(jam > 0 ? "JAMMED" : "HEAT", W - 70, 229, 8, "right", col.dim);
      ring(W - 66, 230, 60, 6, col.dim);
      box(W - 65, 231, Math.round(58 * Math.min(heat, 1)), 4, jam > 0 ? col.dim : col.fg);
    };
    return s;
  }

  /* ---------- Game 5: Relay Climb (vertical jumper) ---------- */

  function gameClimb() {
    var me = { x: W / 2, y: 200, vy: -250 }, cam = 0, top = 210, start = 200, plats = [], lastX = W / 2;
    var s = { score: 0, over: false };

    function grow() {
      while (top > cam - 40) {
        var h = (start - top) / 10;
        var kind = h > 40 && Math.random() < 0.22 ? 1 : h > 80 && Math.random() < 0.22 ? 2 : 0;
        var w = 40 - Math.min(14, h / 20);
        // never further sideways than one jump can cover
        lastX = clamp(lastX + R(190) - 95, 8 + w / 2, W - 8 - w / 2);
        plats.push({ x: lastX - w / 2, y: top, w: w, kind: kind, dx: R(1) < 0.5 ? 30 : -30, gone: false });
        top -= 26 + R(Math.min(20, 6 + h / 12));
      }
    }
    plats.push({ x: W / 2 - 30, y: 214, w: 60, kind: 0, dx: 0, gone: false });
    top = 186;
    grow();

    s.update = function (dt) {
      var move = (held.right ? 1 : 0) - (held.left ? 1 : 0);
      if (pointer.used && pointer.down) move = pointer.x > me.x + 4 ? 1 : pointer.x < me.x - 4 ? -1 : 0;
      me.x += move * 150 * dt;
      if (me.x < -4) me.x = W + 4; if (me.x > W + 4) me.x = -4;
      var before = me.y;
      me.vy += 520 * dt;
      me.y += me.vy * dt;

      plats.forEach(function (p) {
        if (p.kind === 1) { p.x += p.dx * dt; if (p.x < 4 || p.x + p.w > W - 4) p.dx = -p.dx; }
        if (!p.gone && me.vy > 0 && before <= p.y && me.y >= p.y && me.x > p.x - 4 && me.x < p.x + p.w + 4) {
          me.y = p.y; me.vy = -250; beep(440, 0.04);
          if (p.kind === 2) { p.gone = true; p.back = 2.5; }
        }
        // a girder that gave way swings back, so the climb can never dead-end
        if (p.gone) { p.back -= dt; if (p.back <= 0) p.gone = false; }
      });

      cam = Math.min(cam, me.y - 110);
      grow();
      plats = plats.filter(function (p) { return p.y - cam < H + 20; });
      s.score = Math.max(s.score, Math.round((start - me.y) / 4));
      if (me.y - cam > H + 12) s.over = true;
    };

    s.peek = function () { return { me: me, plats: plats, cam: cam }; };

    s.draw = function () {
      // the mast the girders hang from
      for (var y = -(cam % 24) - 24; y < H; y += 24) { box(W / 2 - 14, y, 1, 24, col.line); box(W / 2 + 14, y, 1, 24, col.line); box(W / 2 - 14, y, 29, 1, col.line); }
      plats.forEach(function (p) {
        if (p.gone) return;
        var y = p.y - cam;
        if (p.kind === 2) { for (var x = 0; x < p.w; x += 6) box(p.x + x, y, 4, 3, col.dim); }
        else { box(p.x, y, p.w, 3, p.kind === 1 ? col.bright : col.fg); box(p.x + 2, y + 3, p.w - 4, 1, col.dim); }
      });
      spr(ART.scribe, me.x - 4, me.y - cam - 8, col.bright);
    };
    return s;
  }

  /* ---------- Game 6: Dead Road (runner) ---------- */

  function gameRoad() {
    var GROUND = 204, me = { y: GROUND, vy: 0 }, things = [], speed = 120, gap = 1, dist = 0;
    var s = { score: 0, over: false };

    s.update = function (dt) {
      var onGround = me.y >= GROUND, duck = held.down && onGround;
      if (onGround && (taps.indexOf("act") >= 0 || taps.indexOf("up") >= 0)) { me.vy = -300; beep(500, 0.05); }
      me.vy += 900 * dt;
      me.y = Math.min(GROUND, me.y + me.vy * dt);
      if (me.y >= GROUND) me.vy = 0;

      speed = Math.min(330, speed + 3.5 * dt);
      dist += speed * dt;
      gap -= dt;
      if (gap <= 0) {
        gap = Math.max(0.74, 0.9 - (speed - 120) / 900) + R(0.9) * (140 / speed + 0.3);
        var k = Math.random();
        if (k < 0.4) things.push({ x: W + 10, y: GROUND - 14, w: 16, h: 14, kind: "wreck" });
        else if (k < 0.65) things.push({ x: W + 10, y: GROUND - 26, w: 10, h: 26, kind: "stack" });
        else if (k < 0.85) things.push({ x: W + 10, y: GROUND - 30, w: 16, h: 10, kind: "fly" });
        else things.push({ x: W + 10, y: GROUND - 48, w: 10, h: 10, kind: "cap" });
      }

      var topY = me.y - (duck ? 10 : 22);
      things = things.filter(function (t) {
        t.x -= speed * dt;
        var hit = t.x < 62 && t.x + t.w > 50 && t.y < me.y && t.y + t.h > topY;
        if (hit && t.kind === "cap") { s.bonus = (s.bonus || 0) + 50; beep(880, 0.08); return false; }
        if (hit) s.over = true;
        return t.x > -30;
      });
      s.duck = duck;
      s.score = Math.round(dist / 10) + (s.bonus || 0);
    };

    s.peek = function () { return { me: me, things: things, speed: speed }; };

    s.draw = function () {
      box(0, GROUND, W, 1, col.fg);
      for (var x = -(dist % 40); x < W; x += 40) box(x, GROUND + 8, 16, 1, col.dim);   // road markings
      for (x = -((dist * 0.3) % 90); x < W; x += 90) { box(x + 20, 150, 2, 54, col.line); box(x + 8, 156, 26, 1, col.line); }   // dead pylons
      things.forEach(function (t) {
        if (t.kind === "wreck") { box(t.x, t.y + 5, t.w, 9, col.fg); box(t.x + 3, t.y, 9, 5, col.dim); }
        else if (t.kind === "stack") { ring(t.x, t.y, t.w, 13, col.fg); ring(t.x, t.y + 13, t.w, 13, col.fg); }
        else if (t.kind === "fly") spr(ART.fly, t.x, t.y, col.fg, 2);
        else spr(ART.cap, t.x, t.y, col.bright, 2);
      });
      if (s.duck) { box(50, me.y - 10, 12, 10, col.bright); }
      else spr(ART.scribe, 50, me.y - 24, col.bright, 3);
    };
    return s;
  }

  var GAMES = [
    { id: "worm",  name: "TUNNEL WORM",  make: gameWorm,      blurb: "Eat the caps. Mind the walls, the drums and your own tail.", keys: "Arrows / WASD to turn." },
    { id: "maze",  name: "ARCHIVE RUN",  make: gameMaze,      blurb: "Recover every holotape before the ferals reach you. A stealth field hides you for five seconds.", keys: "Arrows / WASD to move." },
    { id: "watch", name: "BUNKER WATCH", make: gameBunker,    blurb: "Shoot down the warheads before they level the bunkers.", keys: "Mouse or arrows to aim. Click or Space to fire." },
    { id: "line",  name: "PERIMETER",    make: gamePerimeter, blurb: "Hold the line against the swarm. Fire too fast and the gun jams.", keys: "Left / Right to move. Space to fire." },
    { id: "climb", name: "RELAY CLIMB",  make: gameClimb,     blurb: "Climb the relay mast, girder by girder. Dashed girders give way.", keys: "Left / Right to steer. You jump on your own." },
    { id: "road",  name: "DEAD ROAD",    make: gameRoad,      blurb: "Run the courier route. Jump the wrecks, duck the bloatflies, grab the caps.", keys: "Space / Up to jump. Down to duck." }
  ];

  /* ---------- Names and the leaderboard ---------- */

  var NAME_KEY = "codex-arcade-name", pendingGame = null, naming = false;
  var BLOCKED = ["nigg", "nigr", "fag", "retard", "kike", "spic", "chink", "tranny", "coon", "hitler", "nazi", "rape", "cunt", "grigg", "grigr"];

  function playerName() { try { return localStorage.getItem(NAME_KEY) || ""; } catch (e) { return ""; } }

  // Returns the tidied name, or "" if it cannot be used.
  function cleanName(raw) {
    var name = String(raw || "").replace(/[^A-Za-z0-9 _-]/g, "").replace(/\s+/g, " ").trim().slice(0, 24).trim().toUpperCase();
    var flat = name.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/0/g, "o").replace(/1/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s");
    if (name.length < 2) return "";
    for (var i = 0; i < BLOCKED.length; i++) if (flat.indexOf(BLOCKED[i]) >= 0) return "";
    return name;
  }

  function localBoard(id, rows) {
    try {
      if (rows) localStorage.setItem("codex-arcade-board-" + id, JSON.stringify(rows));
      return JSON.parse(localStorage.getItem("codex-arcade-board-" + id) || "[]");
    } catch (e) { return rows || []; }
  }
  function topTen(rows) {
    return rows.filter(function (r) { return r && typeof r.score === "number" && r.name; })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, 10);
  }

  // Fetches the top ten for a game and hands it to done(rows).
  function loadBoard(id, done) {
    if (!DB) { done(topTen(localBoard(id))); return; }
    fetch(DB + "/scores/" + id + '.json?orderBy="score"&limitToLast=10')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var rows = [];
        for (var k in data || {}) rows.push(data[k]);
        done(topTen(rows));
      })
      .catch(function () { done(topTen(localBoard(id))); });
  }

  // Records a finished match, then hands the refreshed top ten to done(rows).
  function sendScore(id, score, done) {
    var row = { name: playerName() || "UNSIGNED", score: Math.min(Math.max(0, Math.round(score)), 999999) };   // name and score only
    if (row.score <= 0) { loadBoard(id, done); return; }
    localBoard(id, topTen(localBoard(id).concat([row])));
    if (!DB) { loadBoard(id, done); return; }
    fetch(DB + "/scores/" + id + ".json", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(row) })
      .then(function () { loadBoard(id, done); })
      .catch(function () { loadBoard(id, done); });
  }

  function showBoard(id, rows) {
    if (!def || def.id !== id) return;
    var list = $("arc-board");
    list.innerHTML = "";
    if (!rows.length) { var e = document.createElement("li"); e.className = "none"; e.textContent = "NO SCORES LOGGED YET"; list.appendChild(e); }
    rows.forEach(function (r, i) {
      var li = document.createElement("li");
      li.innerHTML = "<span class='rank'></span><span class='who'></span><span class='pts'></span>";
      li.children[0].textContent = (i < 9 ? "0" : "") + (i + 1);
      li.children[1].textContent = r.name;
      li.children[2].textContent = r.score;
      if (r.name === playerName()) li.className = "me";
      list.appendChild(li);
    });
  }

  function askName(thenPlay) {
    pendingGame = thenPlay || null;
    naming = true;
    $("arc-menu").hidden = true; $("arc-pilot").hidden = true; $("arc-play").hidden = true;
    $("arc-name").hidden = false;
    $("arc-name-err").textContent = "";
    var box = $("arc-name-in");
    box.value = playerName();
    box.focus(); box.select();
  }

  function signName(e) {
    e.preventDefault();
    var name = cleanName($("arc-name-in").value);
    if (!name) { $("arc-name-err").textContent = "NAME REFUSED. Use 2 to 24 letters or numbers."; return; }
    try { localStorage.setItem(NAME_KEY, name); } catch (err) {}
    naming = false;
    $("arc-name").hidden = true;
    if (pendingGame) play(pendingGame); else menu();
  }

  /* ---------- Running a game ---------- */

  function best(id, v) {
    try {
      var k = "codex-arcade-" + id, old = +localStorage.getItem(k) || 0;
      if (v > old) { localStorage.setItem(k, v); return v; }
      return old;
    } catch (e) { return v || 0; }
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    acc += Math.min(0.1, (now - last) / 1000);
    last = now;
    while (acc >= 1 / 60) {
      acc -= 1 / 60;
      if (!current.over) {
        current.update(1 / 60);
        if (current.over) {
          endedAt = now; best(def.id, current.score); beep(110, 0.5, "sawtooth");
          (function (id) { sendScore(id, current.score, function (rows) { showBoard(id, rows); }); })(def.id);
        }
      } else if (taps.indexOf("act") >= 0 && now - endedAt > 600) {
        current = def.make();
      }
      taps.length = 0;
    }
    g.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    g.fillStyle = col.bg; g.fillRect(0, 0, W, H);
    current.draw();
    box(0, 0, W, 12, col.bg);
    text(def.name, 4, 2, 8, "left", col.dim);
    text("SCORE " + current.score, W / 2, 2, 8, "center", col.bright);
    text(playerName(), W - 4, 2, 8, "right", col.dim);
    if (current.over) {
      box(60, 86, 200, 68, col.bg); ring(60, 86, 200, 68, col.fg);
      text("SIGNAL LOST", W / 2, 96, 16, "center", col.bright);
      text("SCORE " + current.score, W / 2, 118, 8, "center", col.fg);
      text("FIRE TO RETRY  //  ESC FOR MENU", W / 2, 136, 8, "center", col.dim);
    }
  }

  function readColours() {
    var cs = getComputedStyle(root);   // the arcade has its own colours, set in css/arcade.css
    ["fg", "bright", "dim", "line", "bg"].forEach(function (k) {
      var v = cs.getPropertyValue("--" + k).trim();
      if (v) col[k] = v;
    });
  }

  function play(d) {
    if (!playerName()) { askName(d); return; }   // sign the log first
    def = d;
    readColours();
    $("arc-menu").hidden = true; $("arc-pilot").hidden = true;
    $("arc-board-title").textContent = "TOP TEN // " + d.name;
    $("arc-board").innerHTML = "";
    loadBoard(d.id, function (rows) { showBoard(d.id, rows); });
    $("arc-play").hidden = false;
    $("arc-help").textContent = d.blurb + " " + d.keys + " Esc returns to the menu.";
    held = {}; taps.length = 0; pointer.used = false;
    current = d.make();
    last = performance.now(); acc = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }

  function menu() {
    cancelAnimationFrame(raf);
    current = null; def = null; naming = false;
    $("arc-play").hidden = true; $("arc-name").hidden = true;
    $("arc-pilot").hidden = false;
    $("arc-pilot-name").textContent = playerName() || "NOBODY YET";
    var list = $("arc-menu");
    list.hidden = false;
    list.innerHTML = "";
    GAMES.forEach(function (d, i) {
      var li = document.createElement("li"), b = document.createElement("button");
      b.type = "button";
      b.innerHTML = "<span class='n'>[" + (i + 1) + "]</span> <span class='t'></span> <span class='hi'>...</span>";
      b.querySelector(".t").textContent = d.name;
      loadBoard(d.id, function (rows) {
        // gold, silver and bronze
        var hi = b.querySelector(".hi");
        hi.textContent = rows.length ? "" : "NO SCORES YET";
        rows.slice(0, 3).forEach(function (r, k) {
          var m = document.createElement("span");
          m.className = "medal m" + (k + 1);
          m.textContent = ["1ST", "2ND", "3RD"][k] + " " + r.name + " " + r.score;
          hi.appendChild(m);
        });
      });
      b.addEventListener("click", function () { play(d); });
      li.appendChild(b);
      list.appendChild(li);
    });
    list.querySelector("button").focus();
  }

  function close() {
    cancelAnimationFrame(raf);
    current = null;
    root.hidden = true;
    document.body.classList.remove("arcade-open");
  }

  /* ---------- Keys, mouse and touch ---------- */

  var KEYS = {
    ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
    a: "left", d: "right", w: "up", s: "down", " ": "act", Enter: "act"
  };

  function press(name) { if (!held[name]) taps.push(name); held[name] = true; }
  function release(name) { held[name] = false; }

  function onKey(e) {
    if (!root || root.hidden) return;
    var down = e.type === "keydown";
    if (e.key === "Escape") {
      if (down) { if (current || naming) menu(); else close(); }
      e.preventDefault(); e.stopImmediatePropagation();
      return;
    }
    if (naming) { e.stopImmediatePropagation(); return; }   // let them type their name
    if (!current) {
      if (down && e.key >= "1" && e.key <= String(GAMES.length)) { play(GAMES[+e.key - 1]); e.preventDefault(); }
      e.stopImmediatePropagation();   // keep the Codex's own shortcuts quiet
      return;
    }
    var name = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (name) {
      if (down) { if (!e.repeat) press(name); } else release(name);
      if (name !== "act" || e.key === " ") pointer.used = false;
      e.preventDefault();
    }
    e.stopImmediatePropagation();
  }

  function onPointer(e) {
    var r = canvas.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width * W;
    pointer.y = (e.clientY - r.top) / r.height * H;
    pointer.used = true;
    if (e.type === "pointerdown") { pointer.down = true; taps.push("act"); e.preventDefault(); }
    if (e.type === "pointerup" || e.type === "pointercancel") pointer.down = false;
  }

  /* ---------- Building the screen ---------- */

  function build() {
    root = document.createElement("div");
    root.id = "arcade";
    root.hidden = true;
    root.innerHTML =
      "<div class='arc-box'>" +
        "<div class='arc-bar'><span>&gt; RECREATION SUBROUTINES</span><button type='button' id='arc-exit'>[ EXIT ]</button></div>" +
        "<p class='arc-note'>Unlogged. Do not let a Proctor catch you.</p>" +
        "<p id='arc-pilot'>SIGNED IN AS <b id='arc-pilot-name'></b> <button type='button' id='arc-rename'>[ CHANGE ]</button></p>" +
        "<ul id='arc-menu'></ul>" +
        "<form id='arc-name' hidden>" +
          "<label for='arc-name-in'>SIGN THE LOG BEFORE YOU PLAY</label>" +
          "<div><input id='arc-name-in' maxlength='24' autocomplete='off' spellcheck='false' placeholder='your name'>" +
          "<button type='submit'>[ SIGN ]</button></div>" +
          "<p id='arc-name-err'></p>" +
          "<p class='arc-note'>Your name and score go on the board for everyone who visits.</p>" +
        "</form>" +
        "<div id='arc-play' hidden>" +
          "<canvas id='arc-screen' width='" + W * SCALE + "' height='" + H * SCALE + "'></canvas>" +
          "<div class='arc-pad'>" +
            "<button type='button' data-k='left'>&#9664;</button><button type='button' data-k='up'>&#9650;</button>" +
            "<button type='button' data-k='down'>&#9660;</button><button type='button' data-k='right'>&#9654;</button>" +
            "<button type='button' data-k='act' class='fire'>FIRE</button>" +
            "<button type='button' id='arc-back'>MENU</button>" +
          "</div>" +
          "<p id='arc-help'></p>" +
          "<h3 id='arc-board-title'></h3><ol id='arc-board'></ol>" +
        "</div>" +
      "</div>";
    document.body.appendChild(root);
    canvas = $("arc-screen");
    g = canvas.getContext("2d");
    g.imageSmoothingEnabled = false;

    $("arc-exit").addEventListener("click", close);
    $("arc-back").addEventListener("click", menu);
    $("arc-rename").addEventListener("click", function () { askName(null); });
    $("arc-name").addEventListener("submit", signName);
    ["pointerdown", "pointermove", "pointerup", "pointercancel"].forEach(function (t) { canvas.addEventListener(t, onPointer); });
    Array.prototype.forEach.call(root.querySelectorAll(".arc-pad [data-k]"), function (b) {
      var k = b.getAttribute("data-k");
      b.addEventListener("pointerdown", function (e) { pointer.used = false; press(k); e.preventDefault(); });
      ["pointerup", "pointerleave", "pointercancel"].forEach(function (t) { b.addEventListener(t, function () { release(k); }); });
    });
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("keyup", onKey, true);
    window.addEventListener("blur", function () { held = {}; });
  }

  function open() {
    if (!root) build();
    root.hidden = false;
    document.body.classList.add("arcade-open");
    menu();
  }

  // For testing on your own computer only: lets a test script drive the games.
  if (LOCAL) window.__arcade = {
    games: GAMES, taps: taps, pointer: pointer,
    hold: function (k, on) { if (on) press(k); else release(k); },
    reset: function () { held = {}; taps.length = 0; pointer.used = false; pointer.down = false; }
  };

  // The way in: type ARCADE into the directory search box.
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || t.id !== "dir-search" || t.value.trim().toLowerCase() !== "arcade") return;
    t.value = "";
    t.dispatchEvent(new Event("input", { bubbles: true }));
    t.blur();
    open();
  });
})();
