// Smooth year cursor for the Zeitverlauf chart, run in the browser.
// R sends the full series once (message 'anim-data'); this script trims lines and the gap area
// at a fractional year t on every animation frame and reports whole years back to Shiny (input$year).
(function () {
  var START = 2025, END = 2060, SPEED = 4;        // years per second while playing
  var A = { d: null, t: START, playing: false, last: null, busy: false, sent: null, pending: false };

  function gd() { return document.getElementById('p_time'); }
  function ready(g) { return g && g.data && g._fullLayout && A.d; }

  function interp(xs, ys, t) {
    if (t <= xs[0]) return ys[0];
    for (var i = 1; i < xs.length; i++) if (xs[i] >= t) {
      var f = (t - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[i - 1] + f * (ys[i] - ys[i - 1]);
    }
    return ys[ys.length - 1];
  }
  function cut(xs, ys, txt, t) {
    var ox = [], oy = [], ot = [];
    for (var i = 0; i < xs.length && xs[i] <= t + 1e-9; i++) { ox.push(xs[i]); oy.push(ys[i]); ot.push(txt ? txt[i] : ''); }
    if (ox.length && ox[ox.length - 1] < t - 1e-9) { ox.push(t); oy.push(interp(xs, ys, t)); ot.push(''); }
    return [ox, oy, ot];
  }
  function gapPath(t) {
    var D = A.d, xs = [], lo = [], hi = [];
    for (var x = START; x <= t + 1e-9; x += 0.1) xs.push(Math.min(x, t));
    if (xs[xs.length - 1] < t) xs.push(t);
    xs.forEach(function (x) {
      var c = interp(D.years, D.corr, x), g = interp(D.years, D.target, x);
      lo.push(c); hi.push(Math.max(c, g));
    });
    var pts = [];
    for (var i = 0; i < xs.length; i++) pts.push(xs[i].toFixed(3) + ',' + lo[i].toFixed(4));
    for (var j = xs.length - 1; j >= 0; j--) pts.push(xs[j].toFixed(3) + ',' + hi[j].toFixed(4));
    return 'M' + pts.join('L') + 'Z';
  }

  function updateControls(t) {
    var y = Math.floor(t + 1e-6);
    var lab = document.getElementById('yr_label'); if (lab) lab.textContent = y;
    var r = document.getElementById('yr_range'); if (r && document.activeElement !== r) r.value = t;
    if (y !== A.sent && window.Shiny && Shiny.setInputValue) { A.sent = y; Shiny.setInputValue('year', y); }
  }

  function draw(t) {
    A.t = t; updateControls(t);
    var g = gd();
    if (!ready(g)) return Promise.resolve();
    if (A.busy) { A.pending = true; return Promise.resolve(); }
    A.busy = true;
    var D = A.d, keys = Object.keys(D.idx), X = [], Y = [], T = [], I = [];
    keys.forEach(function (k) {
      var s = D.series[k], c = cut(D.years, s.y, s.text, t);
      X.push(c[0]); Y.push(c[1]); T.push(c[2]); I.push(D.idx[k]);
    });
    var lay = { 'shapes[0].x0': t, 'shapes[0].x1': t, 'annotations[0].x': t,
                'annotations[0].text': '<b>' + Math.floor(t + 1e-6) + '</b>', 'shapes[1].path': gapPath(t) };
    return Plotly.update(g, { x: X, y: Y, text: T }, lay, I).then(function () {
      A.busy = false;
      if (A.pending) { A.pending = false; return draw(A.t); }
    }, function () { A.busy = false; });
  }

  function setPlayIcon() {
    var b = document.getElementById('play_btn'); if (!b) return;
    b.querySelector('.ico-play').style.display = A.playing ? 'none' : '';
    b.querySelector('.ico-pause').style.display = A.playing ? '' : 'none';
    b.setAttribute('aria-label', A.playing ? b.dataset.pause : b.dataset.play);
    b.title = A.playing ? b.dataset.pause : b.dataset.play;
  }
  function frame(ts) {
    if (!A.playing) return;
    if (A.last === null) A.last = ts;
    var dt = Math.min((ts - A.last) / 1000, 0.1); A.last = ts;
    var t = Math.min(A.t + dt * SPEED, END);
    draw(t);
    if (t >= END) { A.playing = false; setPlayIcon(); return; }
    requestAnimationFrame(frame);
  }
  function play() {
    if (A.t >= END - 1e-6) A.t = START;
    A.playing = true; A.last = null; setPlayIcon(); requestAnimationFrame(frame);
  }
  function pause() { A.playing = false; setPlayIcon(); }

  window.yearPlayer = { play: play, pause: pause, draw: draw, state: A };

  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#play_btn')) { A.playing ? pause() : play(); }
  });
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'yr_range') { pause(); draw(parseFloat(e.target.value)); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.target && e.target.id === 'yr_range' && e.key === ' ') { e.preventDefault(); A.playing ? pause() : play(); }
  });

  function init() {
    Shiny.addCustomMessageHandler('anim-data', function (d) {
      A.d = d;
      // the widget may render just after this message: redraw at the current t a little later
      setTimeout(function () { draw(A.t); }, 30);
      setTimeout(function () { draw(A.t); }, 300);
    });
    Shiny.addCustomMessageHandler('player-labels', function (m) {
      var b = document.getElementById('play_btn'); if (!b) return;
      b.dataset.play = m.play; b.dataset.pause = m.pause; setPlayIcon();
    });
    $(document).on('shiny:connected', function () { A.sent = null; updateControls(A.t); });
  }
  if (window.Shiny && Shiny.addCustomMessageHandler) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
