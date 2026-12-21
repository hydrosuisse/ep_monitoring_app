// Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad Mantelerlass (DE / FR)
// Static app: data.csv + plotly.js. Texts live in i18n.js.
(function () {
  'use strict';
  var START = 2025, END = 2050, X0 = 2000, SPEED = 4;   // SPEED = years per second while playing
  var EXPORT_W = 1920, EXPORT_H = 1080, EXPORT_SC = 1.4; // 16:9 export
  var PROJ = Object.keys(PROJ_LABELS.de), SZ = Object.keys(SZ_LABELS.de);
  var YEARS = []; for (var y = START; y <= END; y++) YEARS.push(y);
  // hydrosuisse colours: navy #00335D, petrol #007896, green #63BC94, cyan #19BADE, mint #B9E0D9, yellow #E0E054
  var COL = { hist: '#5B6B7A', proj: '#19BADE', corr: '#00335D', target: '#63BC94', targetInk: '#2E7D5B',
              loss: 'rgba(0,51,93,0.45)', short: 'rgba(224,224,84,0.55)', shortS: '#E0E054', shortLine: '#A8A31C',
              shortInk: '#6E6A00', surplusS: '#63BC94', base: '#A7B4BE', petrol: '#007896', navy: '#00335D' };
  var FONT = 'Parkinsans, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif';

  var S = { overlay: null, lang: 'de', proj: 'Zero_Basis_KKW60', sz: SZ[0], szRel: true, tab: 'time',
            t: START, year: START, playing: false, last: null, busy: false, pending: false };
  var RAW = {}, HIST = [], TARGET = [], IST, D = null, timeIdx = null, timeGeom = null;

  // ---------------------------------------------------------------- helpers
  function tr(key, a) {
    var s = TR[S.lang][key] || key;
    if (a) Object.keys(a).forEach(function (k) { s = s.split('{' + k + '}').join(a[k]); });
    return s;
  }
  function fmt(x, d) { var s = x.toFixed(d === undefined ? 2 : d); return S.lang === 'fr' ? s.replace('.', ',') : s; }
  function fsign(x, d) { return (x >= 0 ? '+' : '-') + fmt(Math.abs(x), d); }
  function num(twh) {   // TWh -> "1'234" (DE) / "1 234" (FR), in GWh
    var v = Math.round(twh * 1000), a = Math.abs(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, S.lang === 'fr' ? '\u202f' : "'");
    return (v < 0 ? '-' : '') + a;
  }
  function gwh(twh) { return num(twh) + ' GWh'; }
  var _cv = document.createElement('canvas').getContext('2d');
  function textW(txt, px) { _cv.font = px + 'px ' + FONT; return _cv.measureText(txt).width; }
  function wrapPx(txt, px, maxW, bold) {   // wrap text to a pixel width -> lines
    var lines = [], cur = '';
    txt.split(' ').forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (cur && textW(t, px) * (bold ? 1.07 : 1) > maxW) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function plab(id) { return PROJ_LABELS[S.lang][id]; }
  function slab(id) { return SZ_LABELS[S.lang][id]; }
  function sep() { return S.lang === 'fr' ? ', ' : ".'"; }
  function interpS(s, x) {   // s: [{x,y}] sorted; constant outside
    if (x <= s[0].x) return s[0].y;
    for (var i = 1; i < s.length; i++) if (s[i].x >= x) {
      var f = (x - s[i - 1].x) / (s[i].x - s[i - 1].x); return s[i - 1].y + f * (s[i].y - s[i - 1].y);
    }
    return s[s.length - 1].y;
  }
  function interpXY(xs, ys, x) { var s = xs.map(function (v, i) { return { x: v, y: ys[i] }; }); return interpS(s, x); }
  function wrap(s, w) {
    var out = [], line = '';
    s.split(' ').forEach(function (word) {
      if ((line + ' ' + word).trim().length > w && line) { out.push(line); line = word; } else line = (line + ' ' + word).trim();
    });
    if (line) out.push(line); return out.join('<br>');
  }
  var TPATH = null;
  function targetAt(x) { return interpS(TPATH, x); }

  // ---------------------------------------------------------------- data
  function parseCSV(text) {
    text.trim().split(/\r?\n/).slice(1).forEach(function (line) {
      var c = line.split(',').map(function (v) { return v.replace(/^"|"$/g, ''); });
      var yr = +c[0], ind = c[1], val = c[2];
      if (!ind || val === '' || val === 'NA' || isNaN(+val)) return;
      (RAW[ind] = RAW[ind] || []).push({ x: yr, y: +val });
    });
    Object.keys(RAW).forEach(function (k) { RAW[k].sort(function (a, b) { return a.x - b.x; }); });
    HIST = RAW.Produktion_bereinigt_00_bis17_est.filter(function (p) { return p.x <= START; });
    IST = HIST[HIST.length - 1].y;
    TARGET = RAW.Obiettivi_Mantelerlass.filter(function (p) { return p.x <= END; });
    TPATH = [{ x: START, y: IST }].concat(TARGET);
  }

  // Scenario anchored on 2025 production; Sz losses (cumulative GWh) -> TWh
  function compute(proj, sz, szRel) {
    var p = RAW[proj], s = RAW[sz], p0 = interpS(p, START), s0 = szRel ? interpS(s, START) : 0;
    var d = { Jahr: [], proj: [], loss: [], corr: [], target: [], gap: [] };
    YEARS.forEach(function (y) {
      var lvl = IST + (interpS(p, y) - p0), loss = (interpS(s, y) - s0) / 1000, c = lvl - loss, tg = targetAt(y);
      d.Jahr.push(y); d.proj.push(lvl); d.loss.push(loss); d.corr.push(c); d.target.push(tg); d.gap.push(c - tg);
    });
    return d;
  }
  function row(d, y) { var i = y - START; return { proj: d.proj[i], loss: d.loss[i], corr: d.corr[i], target: d.target[i], gap: d.gap[i] }; }

  function onTarget(d, y) {
    var nxt = TARGET.filter(function (p) { return p.x > y; }), r = row(d, y), o = {};
    if (nxt.length) {
      // (Zielwert T - korrigierte Produktion y) / (T - y)  +  (Minderproduktion T - Minderproduktion y) / (T - y)
      var T = nxt[0].x, tv = nxt[0].y, rT = row(d, T), n = T - y;
      var net = Math.round((tv - r.corr) / n * 1000) / 1000, add = Math.round((rT.loss - r.loss) / n * 1000) / 1000;   // rounded to GWh so the sum adds up
      o.t = tr('req_title', { T: T }); o.v = gwh(net + add);
      o.short = tr('k_req', { T: T }); o.def = tr('k_req_d', { T: T });
      o.s = tr('req_formula', { T: T, y: y }) + '<br>' +
            tr('req_numbers', { tv: num(tv), cv: num(r.corr), n: n, lT: num(rT.loss), ly: num(r.loss),
                                net: num(net), add: num(add), res: gwh(net + add) });
    } else {
      var Tl = TARGET[TARGET.length - 1].x, tl = TARGET[TARGET.length - 1].y;
      o.t = tr('req_done', { T: Tl }); o.v = gwh(-r.gap);
      o.short = tr('k_req_done', { T: Tl }); o.def = tr('req_done', { T: Tl }) + ':';
      o.s = tr('req_done_formula', { T: Tl }) + '<br>= ' + num(tl) + ' - ' + num(r.corr) + ' = ' + gwh(-r.gap);
    }
    var parts = [];
    for (var i = 0; i < TPATH.length - 1; i++) {
      var a = TPATH[i], b = TPATH[i + 1], m = (b.y - a.y) / (b.x - a.x);
      var last = i === TPATH.length - 2;
      var txt = a.x + '–' + b.x + ': ' + gwh(m), cur = y >= a.x && (y < b.x || (last && y >= b.x));
      if (cur) o.slope = gwh(m);
      parts.push(cur ? '<b>' + txt + '</b>' : txt);
    }
    o.slopeSub = parts.join(' · ');
    return o;
  }

  // ---------------------------------------------------------------- time chart
  function gapPath(d, t) {
    var xs = [];
    for (var x = START; x < t; x += 0.1) xs.push(x);
    xs.push(t);
    var lo = xs.map(function (x) { return interpXY(d.Jahr, d.corr, x); });
    var hi = xs.map(function (x, i) { return Math.max(lo[i], interpXY(d.Jahr, d.target, x)); });
    var pts = [];
    xs.forEach(function (x, i) { pts.push(x.toFixed(3) + ',' + lo[i].toFixed(4)); });
    for (var j = xs.length - 1; j >= 0; j--) pts.push(xs[j].toFixed(3) + ',' + hi[j].toFixed(4));
    return 'M' + pts.join('L') + 'Z';
  }
  function gapAt(d, x) { return interpXY(d.Jahr, d.corr, x) - interpXY(d.Jahr, d.target, x); }
  // signed sum of the yearly differences 2025..t (= area between the lines, TWh)
  function gapCum(d, t) {
    var s = 0, h = 0.1, x0 = START;
    while (x0 < t - 1e-9) { var x1 = Math.min(x0 + h, t); s += (gapAt(d, x0) + gapAt(d, x1)) / 2 * (x1 - x0); x0 = x1; }
    return s;
  }
  // annotations[1] (yearly difference at the bar) and annotations[2] (cumulated, inside the red area)
  function gapLabels(d, t, G) {
    var sc = G.sc, y = Math.floor(t + 1e-6), g = gapAt(d, t), cum = gapCum(d, t);
    var midT = (interpXY(d.Jahr, d.corr, t) + interpXY(d.Jahr, d.target, t)) / 2;
    var atxt = tr('lab_year', { yr: y }) + ': ' + fsign(g) + ' TWh';
    var right = (END + 0.5 - t) * G.pxPerYr > textW(atxt, 12 * sc) * 1.08 + 14 * sc;
    var topT = Math.max(interpXY(d.Jahr, d.corr, t), interpXY(d.Jahr, d.target, t));
    var annual = { x: t, xref: 'x2', y: right ? midT : topT, yref: 'y2', xanchor: right ? 'left' : 'right',
                   yanchor: right ? 'middle' : 'bottom', xshift: (right ? 6 : -6) * sc, yshift: right ? 0 : 6 * sc,
                   text: t > START + 1e-6 ? '<b>' + atxt + '</b>' : '',
                   showarrow: false, font: { color: COL.navy, size: 12 * sc }, bgcolor: 'rgba(255,255,255,0.85)', borderpad: 2 * sc };
    // centroid of the shortfall area
    var sw = 0, sx = 0;
    for (var x = START; x <= t + 1e-9; x += 0.1) { var w = Math.max(0, -gapAt(d, x)); sw += w; sx += w * x; }
    var xc = sw > 0 ? sx / sw : t, yc = (interpXY(d.Jahr, d.corr, xc) + interpXY(d.Jahr, d.target, xc)) / 2;
    var txt = tr('lab_cum') + ': ' + fsign(cum) + ' TWh', fs = 12.5 * sc;
    var hPx = Math.max(0, -gapAt(d, xc)) * G.pyPerTWh, wPx = (t - START) * G.pxPerYr * 0.75;
    var inside = hPx >= 2.2 * fs && wPx >= textW(txt, fs) + 8 * sc;
    var cumA = { x: xc, xref: 'x2', y: yc, yref: 'y2', text: Math.abs(cum) < 0.005 ? '' : '<b>' + txt + '</b>',
                 font: { color: COL.navy, size: fs }, bgcolor: 'rgba(0,0,0,0)' };
    if (inside || !cumA.text) { cumA.showarrow = false; cumA.ax = 0; cumA.ay = 0; }
    else { cumA.showarrow = true; cumA.arrowhead = 2; cumA.arrowsize = 1; cumA.arrowwidth = 1.4 * sc; cumA.arrowcolor = COL.navy;
           cumA.ax = -40 * sc; cumA.ay = (right ? -48 : 48) * sc; cumA.bgcolor = 'rgba(255,255,255,0.85)'; }   // below the area if the year label sits on the left
    return [annual, cumA];
  }
  function gapLabelKeys(d, t, G) {
    var L = gapLabels(d, t, G), o = {};
    L.forEach(function (a, k) {
      var i = k + 1;
      ['x', 'y', 'text', 'showarrow', 'ax', 'ay', 'bgcolor', 'xanchor', 'xshift', 'yanchor', 'yshift'].forEach(function (p) { if (a[p] !== undefined) o['annotations[' + i + '].' + p] = a[p]; });
      o['annotations[' + i + '].font.color'] = a.font.color;
    });
    return o;
  }
  function animSeries(d) {
    return {
      p1_proj: { y: d.proj, text: d.proj.map(function () { return ''; }) },
      p1_corr: { y: d.corr, text: d.loss.map(function (l) { return tr('minder') + ': ' + fsign(-l) + ' TWh'; }) },
      p2_corr: { y: d.corr, text: d.gap.map(function (g) { return tr('gap') + ': ' + fsign(g) + ' TWh'; }) }
    };
  }
  function cut(xs, ys, txt, t) {
    var ox = [], oy = [], ot = [];
    for (var i = 0; i < xs.length && xs[i] <= t + 1e-9; i++) { ox.push(xs[i]); oy.push(ys[i]); ot.push(txt[i]); }
    if (ox.length && ox[ox.length - 1] < t - 1e-9) { ox.push(t); oy.push(interpXY(xs, ys, t)); ot.push(''); }
    return [ox, oy, ot];
  }

  // ---------------------------------------------------------------- hover overlays (one per box)
  // panel: 0 = panel 1 (x/y), 1 = panel 2 (x2/y2). Values are those of the box (whole year y), drawn at the bar (t).
  var OVERLAYS = ['prod', 'loss', 'gap', 'req', 'slope'];
  var OV_BOX = { prod: 'vb_proj', loss: 'vb_loss', gap: 'vb_gap', req: 'kp_req', slope: 'kp_slope' };
  function overlayLayer(d, t, G, key) {
    var out = { shapes: [], ann: [] };
    if (!key) return out;
    var sc = G.sc, y = Math.floor(t + 1e-6), r = row(d, y), PX = [['x', 'y'], ['x2', 'y2']];
    var OR = COL.targetInk, NV = COL.corr, RD = COL.shortInk, BL = COL.petrol;
    function hl(i, x0, x1, v, col, dash) { out.shapes.push({ type: 'line', xref: PX[i][0], yref: PX[i][1], x0: x0, x1: x1, y0: v, y1: v, line: { color: col, width: 1 * sc, dash: dash || 'solid' }, layer: 'above' }); }
    function vl(i, x, y0, y1, col) { out.shapes.push({ type: 'line', xref: PX[i][0], yref: PX[i][1], x0: x, x1: x, y0: y0, y1: y1, line: { color: col, width: 4 * sc }, layer: 'above' }); }
    function rect(i, x0, x1, y0, y1, fill, line, lw) { out.shapes.push({ type: 'rect', xref: PX[i][0], yref: PX[i][1], x0: x0, x1: x1, y0: y0, y1: y1, fillcolor: fill, line: { color: line || 'rgba(0,0,0,0)', width: (lw || 0) * sc }, layer: 'above' }); }
    function dot(i, x, v, col) { out.shapes.push({ type: 'circle', xref: PX[i][0], yref: PX[i][1], xsizemode: 'pixel', ysizemode: 'pixel', xanchor: x, yanchor: v, x0: -5 * sc, x1: 5 * sc, y0: -5 * sc, y1: 5 * sc, fillcolor: col, line: { color: '#fff', width: 1.5 * sc }, layer: 'above' }); }
    function txt(i, x, v, text, col, xa, ya) {
      // a left-aligned label that would run past the plot edge is right-aligned to the edge instead
      var w = Math.max.apply(null, text.split('<br>').map(function (l) { return textW(l.replace(/<[^>]+>/g, ''), 12 * sc) * 1.06; }));
      if ((xa || 'left') === 'left' && (END + 0.5 - x) * G.pxPerYr < w + 10 * sc) { xa = 'right'; x = END + 0.45; }
      out.ann.push({ xref: PX[i][0], yref: PX[i][1], x: x, y: v, text: text, showarrow: false, xanchor: xa || 'left', yanchor: ya || 'middle', align: xa === 'right' ? 'right' : 'left', font: { color: col, size: 12 * sc }, bgcolor: 'rgba(255,255,255,0.9)', borderpad: 2 * sc });
    }
    // labels right of the bar, or left near the right edge
    var right = t <= END - 7, lx = right ? t + 0.8 : t - 0.8, la = right ? 'left' : 'right';
    function bracket(i, lo, hi, col) { hl(i, t - 0.6, t + 0.6, lo, col); hl(i, t - 0.6, t + 0.6, hi, col); vl(i, t, lo, hi, col); }

    if (key === 'prod') {          // panel 1: production 2025 -> scenario value in year y
      hl(0, START, t + 0.6, IST, BL, 'dot'); bracket(0, IST, r.proj, BL);
      txt(0, lx, r.proj, tr('ov_prod_val', { v: '<b>' + gwh(r.proj) + '</b>', yr: y }), BL, la);
      txt(0, lx, (IST + r.proj) / 2, tr('ov_prod_delta', { d: '<b>' + (r.proj >= IST ? '+' : '') + gwh(r.proj - IST) + '</b>' }), BL, la);
      txt(0, lx, IST, tr('ov_prod_base', { v: num(IST) }), BL, la, r.proj >= IST ? 'top' : 'bottom');
    } else if (key === 'loss') {   // panel 1: band between scenario and corrected line, bracket at the bar
      var xs = [], hi = [], lo = [];
      for (var k = 0; k <= y - START; k++) { xs.push(START + k); hi.push(d.proj[k]); lo.push(d.corr[k]); }
      if (t > y + 1e-6) { xs.push(t); hi.push(interpXY(d.Jahr, d.proj, t)); lo.push(interpXY(d.Jahr, d.corr, t)); }
      var pts = xs.map(function (x, k) { return x.toFixed(3) + ',' + lo[k].toFixed(4); })
        .concat(xs.slice().reverse().map(function (x, k) { return x.toFixed(3) + ',' + hi[hi.length - 1 - k].toFixed(4); }));
      out.shapes.push({ type: 'path', xref: 'x', yref: 'y', path: 'M' + pts.join('L') + 'Z', fillcolor: 'rgba(8,48,107,0.22)', line: { width: 0 }, layer: 'below' });
      bracket(0, r.corr, r.proj, NV);
      txt(0, lx, (r.corr + r.proj) / 2, '<b>' + tr('ov_loss', { v: gwh(-r.loss), yr: y }).replace('<br>', '</b><br>'), NV, la);
    } else if (key === 'gap' || (key === 'req' && y >= TARGET[TARGET.length - 1].x)) {   // panel 2: corrected -> target path
      var tv = targetAt(y), col = RD;
      bracket(1, Math.min(r.corr, tv), Math.max(r.corr, tv), col);
      txt(1, lx, tv, tr(y >= TARGET[TARGET.length - 1].x ? 'ov_target' : 'ov_tpath', { yr: y, v: num(tv) }), col, la, tv >= r.corr ? 'bottom' : 'top');
      txt(1, lx, (r.corr + tv) / 2, tr('ov_gap', { v: '<b>' + (tv - r.corr >= 0 ? '+' : '') + gwh(tv - r.corr) + '</b>', yr: y }), col, la);
      txt(1, lx, r.corr, tr('ov_corr', { yr: y, v: num(r.corr) }), col, la, tv >= r.corr ? 'top' : 'bottom');
    } else if (key === 'req') {    // panel 2: staircase to the next target, 3 thin lines + dot at corrected T
      var nx = TARGET.filter(function (p) { return p.x > y; })[0], T = nx.x, n = T - y, rT = row(d, T);
      var net = Math.round((nx.y - r.corr) / n * 1000) / 1000, add = Math.round((rT.loss - r.loss) / n * 1000) / 1000;
      for (var s2 = 0; s2 < n; s2++) {
        var base = r.corr + s2 * net, x0 = y + s2;
        rect(1, x0 + 0.06, x0 + 0.94, base, base + net, 'rgba(224,224,84,0.85)', COL.shortLine, 0.6);
        rect(1, x0 + 0.06, x0 + 0.94, base - add, base, 'rgba(0,51,93,0.8)', NV, 0.6);
      }
      hl(1, y - 0.6, T + 0.6, r.corr, NV); hl(1, y - 0.6, T + 0.6, nx.y, OR); hl(1, y - 0.6, T + 0.6, rT.corr, NV, 'dot');   // 3 thin lines
      dot(1, T, rT.corr, NV);
      txt(1, y - 0.7, r.corr, '<b>' + tr('ov_corr', { yr: y, v: num(r.corr) }) + '</b>', NV, 'right', rT.corr < r.corr ? 'bottom' : 'top');
      txt(1, y - 0.7, nx.y, '<b>' + tr('ov_target', { yr: T, v: num(nx.y) }) + '</b>', OR, 'right');
      txt(1, y - 0.7, rT.corr, tr('ov_corr', { yr: T, v: num(rT.corr) }), NV, 'right', rT.corr < r.corr ? 'top' : 'bottom');
      txt(1, y + 0.2, Math.min(r.corr, rT.corr) - 30 * sc / G.pyPerTWh, tr('ov_steps', { n: n, v: gwh(net + add), net: num(net), add: num(add) }), NV, 'left', 'top');
    } else if (key === 'slope') {  // panel 2: current target-path segment as yearly steps, current step highlighted
      var seg = 0;
      for (var q = 0; q < TPATH.length - 1; q++) if (y >= TPATH[q].x && (y < TPATH[q + 1].x || q === TPATH.length - 2)) { seg = q; break; }
      var A = TPATH[seg], B = TPATH[seg + 1], m = (B.y - A.y) / (B.x - A.x), N = B.x - A.x, cur = Math.min(y - A.x, N - 1);
      for (var j = 0; j < N; j++) {
        var b0 = A.y + j * m, isCur = j === cur;
        rect(1, A.x + j + 0.06, A.x + j + 0.94, b0, b0 + m, isCur ? COL.target : 'rgba(99,188,148,0.35)', isCur ? OR : COL.target, isCur ? 1.2 : 0.6);
      }
      hl(1, A.x - 0.6, B.x + 0.6, A.y, OR); hl(1, A.x - 0.6, B.x + 0.6, B.y, OR);
      txt(1, A.x - 0.7, B.y, '<b>' + tr('ov_max', { yr: B.x, v: num(B.y) }) + '</b>', OR, 'right');
      txt(1, A.x - 0.7, A.y, '<b>' + tr(A.x === START ? 'ov_min0' : 'ov_min', { yr: A.x, v: num(A.y) }) + '</b>', OR, 'right');
      var sx = A.x + cur, sy = A.y + cur * m, sRight = sx + 1.2 <= END - 6;
      txt(1, sRight ? sx + 1.2 : sx - 0.2, sy - 0.1, tr('ov_step', { a: sx, b: sx + 1, v: '<b>+' + gwh(m) + '</b>', k: cur + 1, n: N }), OR, sRight ? 'left' : 'right', 'top');
    }
    return out;
  }

  // W,H in px; sc = scale for fonts/lines; ex = {title, footer} for exports; ov = overlay key or null
  function buildTime(W, H, sc, t, ex, ov) {
    var d = D, ser = animSeries(d), NP = 2;
    var lw = function (w) { return w * sc; };
    var titleH = ex ? 62 * sc : 0, footH = ex ? (ex.footer.split('<br>').length * 17 * sc + 14 * sc) : 0;
    var ml = 60 * sc, mr = 20 * sc;
    var tfs = 13 * sc, tLine = 17 * sc;
    var tl = [tr('p1'), tr('p2')].map(function (x) { return wrapPx(x, tfs, W - mr - 10 * sc, true); });
    var mt = tl[0].length * tLine + 14 * sc + titleH, mb = 8 * sc + footH;
    var AX = ['y', 'y2'], XA = ['x', 'x2'], LG = ['legend', 'legend2'];
    // legend rows per panel, measured so the legend never overlaps the next panel
    var lfs = 11.5 * sc, rowH = 20 * sc, avail = W - ml - mr;
    var items = [
      [tr('lg_hist'), tr('lg_proj', { study: STUDY[S.lang] }), tr('lg_corr'), tr('lg_tdot')],
      [tr('lg_tline'), tr('lg_corr'), tr('lg_short')]
    ];
    // plotly: one row if everything fits, otherwise a grid with the widest entry as column width
    var rows = items.map(function (list) {
      var ws = list.map(function (it) { return textW(it, lfs) + 46 * sc; });
      var total = ws.reduce(function (a, b) { return a + b; }, 0), wmax = Math.max.apply(null, ws);
      if (total <= avail) return 1;
      return Math.ceil(list.length / Math.max(1, Math.floor(avail / wmax)));
    });
    var tickH = 26 * sc, titleGap = tl[1].length * tLine + 12 * sc, pad = 12 * sc;
    var below = rows.map(function (n) { return tickH + n * rowH + pad; });
    var P = H - mt - mb, ph = (P - below[0] - titleGap - below[1]) / 2;
    var top2 = P - ph - below[0] - titleGap;
    var dom = [[(P - ph) / P, 1], [(top2 - ph) / P, top2 / P]];
    var G = { sc: sc, pyPerTWh: 0, pxPerYr: avail / (END - X0 + 1), ph: ph, extra: P - 2 * ph };

    var all = HIST.map(function (p) { return p.y; }).concat(d.proj, d.corr, d.target, TARGET.map(function (p) { return p.y; }));
    var rng = [Math.floor((Math.min.apply(null, all) - 0.3) * 2) / 2, Math.ceil((Math.max.apply(null, all) + 0.3) * 2) / 2];
    G.pyPerTWh = ph / (rng[1] - rng[0]);
    var hx = HIST.map(function (p) { return p.x; }), hy = HIST.map(function (p) { return p.y; });
    var hv = function (extra) { return '%{y:.2f} TWh' + (extra ? '<br>%{text}' : '') + '<extra>%{fullData.name}</extra>'; };

    var data = [], idx = {};
    function line(pi, x, y, name, color, w, o) {
      o = o || {};
      var tr0 = { type: 'scatter', mode: 'lines', x: x, y: y, name: name, xaxis: XA[pi], yaxis: AX[pi], legend: LG[pi],
                  line: { color: color, width: lw(w) }, legendgroup: pi + name };
      if (o.text) tr0.text = o.text;
      if (o.nolegend) tr0.showlegend = false;
      if (o.hover === false) tr0.hoverinfo = 'skip'; else tr0.hovertemplate = hv(!!o.extra);
      if (o.meta) idx[o.meta] = data.length;
      data.push(tr0);
    }
    function dots(pi) {
      data.push({ type: 'scatter', mode: 'markers', x: TARGET.map(function (p) { return p.x; }), y: TARGET.map(function (p) { return p.y; }),
                  name: tr('lg_tdot'), xaxis: XA[pi], yaxis: AX[pi], legend: LG[pi], legendgroup: 't', showlegend: pi === 0,
                  marker: { color: COL.target, size: 11 * sc, line: { color: '#fff', width: 1.5 * sc } }, hovertemplate: hv(false) });
    }
    var c = {}; Object.keys(ser).forEach(function (k) { c[k] = cut(d.Jahr, ser[k].y, ser[k].text, t); });
    // Panel 1: history, production scenario, corrected scenario, target points
    line(0, hx, hy, tr('lg_hist'), COL.hist, 2);
    line(0, c.p1_proj[0], c.p1_proj[1], tr('lg_proj', { study: STUDY[S.lang] }), COL.proj, 2.6, { meta: 'p1_proj', text: c.p1_proj[2] });
    line(0, c.p1_corr[0], c.p1_corr[1], tr('lg_corr'), COL.corr, 3, { meta: 'p1_corr', text: c.p1_corr[2], extra: true });
    dots(0);
    // Panel 2: target path vs corrected scenario, gap area (shapes[1])
    line(1, hx, hy, tr('lg_hist'), COL.hist, 2, { hover: false, nolegend: true });
    var tx = []; for (var x = START; x <= END + 1e-9; x += 0.5) tx.push(x);
    line(1, tx, tx.map(targetAt), tr('lg_tline'), COL.target, 2.4);
    line(1, c.p2_corr[0], c.p2_corr[1], tr('lg_corr'), COL.corr, 3, { meta: 'p2_corr', text: c.p2_corr[2], extra: true });
    dots(1);
    data.push({ type: 'scatter', mode: 'lines', x: [X0 - 9, X0 - 8, X0 - 8], y: [rng[0], rng[0], rng[0] + 0.1], fill: 'toself',
                fillcolor: COL.short, line: { width: 0, color: COL.short }, name: tr('lg_short'), xaxis: 'x2', yaxis: 'y2',
                legend: 'legend2', hoverinfo: 'skip', legendgroup: 'gap' });

    var titles = tl.map(function (l) { return l.join('<br>'); });
    var lay = {
      width: W, height: H, font: { family: FONT, size: 12 * sc, color: '#1f2937' }, separators: sep(),
      hovermode: 'x unified', plot_bgcolor: '#fff', paper_bgcolor: '#fff',
      margin: { l: ml, r: mr, t: mt, b: mb }, showlegend: true,
      shapes: [
        { type: 'line', xref: 'x', yref: 'paper', x0: t, x1: t, y0: dom[1][0], y1: 1, line: { color: COL.navy, width: lw(1.8) } },
        { type: 'path', xref: 'x2', yref: 'y2', path: gapPath(d, t), layer: 'below', fillcolor: COL.short, line: { width: 0 } }
      ],
      annotations: [
        { x: t, xref: 'x', y: 1, yref: 'paper', yanchor: 'top', text: '<b>' + Math.floor(t + 1e-6) + '</b>', showarrow: false,
          bgcolor: COL.navy, font: { color: '#fff', size: 13 * sc }, borderpad: 3 * sc }
      ].concat(gapLabels(d, t, G))
    };
    for (var i = 0; i < NP; i++) {
      var xn = i ? 'xaxis' + (i + 1) : 'xaxis', yn = i ? 'yaxis' + (i + 1) : 'yaxis';
      lay[xn] = { domain: [0, 1], anchor: AX[i], range: [X0 - 0.5, END + 0.5], tickvals: [2000, 2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040, 2045, 2050],
                  ticks: 'outside', ticklen: 5 * sc, showgrid: false, showline: true, linecolor: '#444', zeroline: false, fixedrange: true };
      if (i) lay[xn].matches = 'x';
      lay[yn] = { domain: dom[i], anchor: XA[i], range: rng, title: { text: '<b>TWh</b>', standoff: 6 * sc }, dtick: 1,
                  gridcolor: '#E5E5E5', zeroline: false, showline: true, linecolor: '#444', ticks: 'outside', fixedrange: true };
      lay[LG[i]] = { orientation: 'h', x: 0, xanchor: 'left', xref: 'paper', y: (dom[i][0] * P - tickH) / P, yanchor: 'top', yref: 'paper',
                     font: { size: lfs }, bgcolor: 'rgba(255,255,255,0)', traceorder: 'normal', itemclick: 'toggle' };
      lay.annotations.push({ text: '<b>' + titles[i] + '</b>', x: 0, xref: 'paper', xanchor: 'left', align: 'left', xshift: -ml + 6 * sc, y: (dom[i][1] * P + 5 * sc) / P,
                             yref: 'paper', yanchor: 'bottom', showarrow: false, font: { size: tfs } });
    }
    if (ov) {   // hover overlay: hide the moving labels, add the overlay on top
      lay.annotations[1].text = ''; lay.annotations[2].text = ''; lay.annotations[2].showarrow = false;
      var L = overlayLayer(d, t, G, ov);
      lay.shapes = lay.shapes.concat(L.shapes); lay.annotations = lay.annotations.concat(L.ann);
    }
    addExportFrame(lay, ex, sc, mt, mb, P);
    return { data: data, layout: lay, idx: idx, geom: G };
  }

  function addExportFrame(lay, ex, sc, mt, mb, P) {
    if (!ex) return;
    var P2 = lay.height - mt - mb;
    lay.annotations = (lay.annotations || []).concat([{ text: '<b>' + ex.title + '</b>', xref: 'paper', yref: 'paper', x: 0,
      xanchor: 'left', y: 1 + (mt - 14 * sc) / P2, yanchor: 'top', showarrow: false, align: 'left', font: { size: 19 * sc } },
      { text: ex.footer, xref: 'paper', yref: 'paper', x: 0, y: 0, xanchor: 'left',
      yanchor: 'top', yshift: -(mb - ex.footer.split('<br>').length * 17 * sc - 10 * sc), showarrow: false, align: 'left',
      font: { size: 12.5 * sc, color: '#333' } }]);
  }

  // ---------------------------------------------------------------- bridge (kumuliert)
  function buildBridge(W, H, sc, y, ex) {
    var r = row(D, y), start = IST, g = r.proj - start, loss = -r.loss;
    var labs = [tr('b_start'), tr('proj1', { study: STUDY[S.lang], name: plab(S.proj) }), slab(S.sz), tr('b_corr', { yr: y }), tr('b_target', { yr: y })];
    var lo = Math.floor(Math.min(start, r.corr, r.target, start + g) - 1.5);
    var top = [start, start + g, start + g + loss, r.corr, r.target], bot = [lo, start, start + g, lo, lo];
    var base = top.map(function (v, i) { return Math.min(v, bot[i]); }), hgt = top.map(function (v, i) { return Math.abs(v - bot[i]); });
    var val = [fmt(start), fsign(g), fsign(loss), fmt(r.corr), fmt(r.target)];
    var gc = r.gap < 0 ? COL.shortS : COL.surplusS;
    var titleH = ex ? 62 * sc : 0, footH = ex ? (ex.footer.split('<br>').length * 17 * sc + 14 * sc) : 0;
    var mt = 44 * sc + titleH, mb = 70 * sc + footH;
    var ann = val.map(function (v, i) { return { x: i + 1, y: Math.max(top[i], bot[i]), text: '<b>' + v + '</b>', showarrow: false, yanchor: 'bottom', yshift: 2 * sc }; });
    ann.push({ x: 4.5, y: r.target, ax: 4.5, ay: r.corr, xref: 'x', yref: 'y', axref: 'x', ayref: 'y', text: '', showarrow: true,
               arrowhead: 2, arrowside: 'end+start', arrowcolor: gc, arrowwidth: 2 * sc });
    ann.push({ x: 4.5, y: (r.corr + r.target) / 2, text: '<b>' + fsign(r.gap) + ' TWh</b>', showarrow: false, bgcolor: '#fff',
               bordercolor: gc, font: { color: gc, size: 14 * sc } });
    ann.push({ text: '<b>' + tr('b_title', { yr: y }) + '</b>', x: 0, xref: 'paper', xanchor: 'left', y: 1, yref: 'paper',
               yanchor: 'bottom', yshift: 14 * sc, showarrow: false, font: { size: 14 * sc } });
    var shp = [0, 1, 2].map(function (i) { return { type: 'line', x0: i + 1.35, x1: i + 1.65, y0: top[i], y1: top[i], line: { color: '#888', width: sc } }; });
    shp.push({ type: 'line', x0: 4.35, x1: 4.65, y0: r.corr, y1: r.corr, line: { color: '#888', width: sc } });
    var lay = { width: W, height: H, font: { family: FONT, size: 12 * sc }, separators: sep(), showlegend: false,
                xaxis: { tickvals: [1, 2, 3, 4, 5], ticktext: labs.map(function (l) { return wrap(l, 22); }), tickangle: 0, fixedrange: true, showgrid: false },
                yaxis: { title: { text: '<b>TWh</b>' }, range: [lo, Math.max.apply(null, top) + 0.7], fixedrange: true, gridcolor: '#E5E5E5', zeroline: false },
                annotations: ann, shapes: shp, margin: { t: mt, l: 64 * sc, r: 20 * sc, b: mb }, plot_bgcolor: '#fff', paper_bgcolor: '#fff' };
    addExportFrame(lay, ex, sc, mt, mb);
    var data = [{ type: 'bar', x: [1, 2, 3, 4, 5], y: hgt, base: base, width: 0.7,
                  marker: { color: [COL.base, COL.proj, COL.loss, COL.corr, COL.target] },
                  customdata: labs, text: val.map(function (v) { return v + ' TWh'; }), textposition: 'none',
                  hovertemplate: '%{customdata}: %{text}<extra></extra>' }];
    return { data: data, layout: lay };
  }

  // ---------------------------------------------------------------- matrix
  function buildMatrix(W, H, sc, y, ex) {
    var rows = PROJ.slice().reverse();
    var z = rows.map(function (pr) { return SZ.map(function (sz) { return row(compute(pr, sz, S.szRel), y).gap; }); });
    var ylab = rows.map(plab), xlab = SZ.map(function (s) { return wrap(slab(s), 24); });
    var lim = Math.max(0.5, Math.max.apply(null, z.map(function (r) { return Math.max.apply(null, r.map(Math.abs)); })));
    var ann = [];
    z.forEach(function (r, i) { r.forEach(function (v, j) {
      ann.push({ x: xlab[j], y: ylab[i], text: fsign(v), showarrow: false, font: { color: v < -0.55 * lim ? '#fff' : COL.navy, size: 13 * sc } });
    }); });
    var hov = z.map(function (r, i) { return r.map(function (v, j) { return ylab[i] + ' · ' + slab(SZ[j]) + '<br>' + fsign(v) + ' TWh'; }); });
    var si = rows.indexOf(S.proj), sj = SZ.indexOf(S.sz);
    var titleH = ex ? 62 * sc : 0, footH = ex ? (ex.footer.split('<br>').length * 17 * sc + 14 * sc) : 0;
    var mt = 110 * sc + titleH, mb = 16 * sc + footH;
    ann.push({ text: '<b>' + tr('m_title', { yr: y }) + '</b>', x: 0, xref: 'paper', xanchor: 'left', y: 1, yref: 'paper',
               yanchor: 'bottom', yshift: 80 * sc, showarrow: false, font: { size: 14 * sc } });
    var lay = { width: W, height: H, font: { family: FONT, size: 12 * sc }, separators: sep(),
                xaxis: { fixedrange: true, side: 'top', tickangle: 0 }, yaxis: { fixedrange: true },
                annotations: ann, margin: { t: mt, l: 150 * sc, r: 20 * sc, b: mb },
                shapes: [{ type: 'rect', xref: 'x', yref: 'y', x0: sj - 0.5, x1: sj + 0.5, y0: si - 0.5, y1: si + 0.5, line: { color: COL.petrol, width: 3 * sc } }],
                plot_bgcolor: '#fff', paper_bgcolor: '#fff' };
    addExportFrame(lay, ex, sc, mt, mb);
    var data = [{ type: 'heatmap', x: xlab, y: ylab, z: z, zmid: 0, zmin: -lim, zmax: lim, text: hov, xgap: 2, ygap: 2,
                  hovertemplate: '%{text}<extra></extra>',
                  colorscale: [[0, COL.navy], [0.5, '#F4F8F8'], [1, COL.surplusS]],
                  colorbar: { title: { text: 'TWh' }, thickness: 14 * sc } }];
    return { data: data, layout: lay };
  }

  // ---------------------------------------------------------------- rendering
  var CFG = { displaylogo: false, responsive: false,
              modeBarButtonsToRemove: ['lasso2d', 'select2d', 'autoScale2d', 'toImage', 'zoom2d', 'pan2d', 'zoomIn2d', 'zoomOut2d', 'resetScale2d'] };
  function el(id) { return document.getElementById(id); }
  function size(div) { var w = div.clientWidth; return [w, Math.round(w * 9 / 16)]; }
  function visible(div) { return div.offsetParent !== null && div.clientWidth > 0; }

  function renderTime() {
    var div = el('c_time'); if (!visible(div)) return;
    var wh = size(div), f = buildTime(wh[0], wh[1], 1, S.t, null, S.overlay), MINPH = 130;
    // narrow screens: grow taller than 16:9 so each panel stays readable (exports stay 1920x1080)
    if (f.geom.ph < MINPH) { wh[1] = Math.round(wh[1] + 2 * (MINPH - f.geom.ph)); f = buildTime(wh[0], wh[1], 1, S.t, null, S.overlay); }
    div.style.height = wh[1] + 'px';
    timeIdx = f.idx; timeGeom = f.geom;
    return Plotly.react(div, f.data, f.layout, CFG);
  }
  function renderBridge() {
    var div = el('c_bridge'); if (!visible(div)) return;
    var wh = size(div), f = buildBridge(wh[0], wh[1], 1, S.year);
    return Plotly.react(div, f.data, f.layout, CFG);
  }
  function renderMatrix() {
    var div = el('c_matrix'); if (!visible(div)) return;
    var wh = size(div), f = buildMatrix(wh[0], wh[1], 1, S.year);
    return Plotly.react(div, f.data, f.layout, CFG);
  }
  function renderActive() { ({ time: renderTime, bridge: renderBridge, matrix: renderMatrix })[S.tab](); }

  // fast path for the animation: only the cut traces, gap area and cursor move
  function drawTime(t) {
    var g = el('c_time');
    if (!timeIdx || !g.data || S.tab !== 'time') return Promise.resolve();
    if (S.busy) { S.pending = true; return Promise.resolve(); }
    S.busy = true;
    var ser = animSeries(D), X = [], Y = [], T = [], I = [];
    Object.keys(timeIdx).forEach(function (k) {
      var c = cut(D.Jahr, ser[k].y, ser[k].text, t); X.push(c[0]); Y.push(c[1]); T.push(c[2]); I.push(timeIdx[k]);
    });
    var lay = { 'shapes[0].x0': t, 'shapes[0].x1': t, 'annotations[0].x': t,
                'annotations[0].text': '<b>' + Math.floor(t + 1e-6) + '</b>', 'shapes[1].path': gapPath(D, t) };
    if (timeGeom && !S.overlay) Object.assign(lay, gapLabelKeys(D, t, timeGeom));
    if (timeGeom && S.overlay) {   // rebuild the overlay for the new position
      var sh = g.layout.shapes.slice(0, 2).map(function (z) { return Object.assign({}, z); });
      sh[0].x0 = t; sh[0].x1 = t; sh[1].path = gapPath(D, t);
      var an = g.layout.annotations.slice(0, 5).map(function (z) { return Object.assign({}, z); });
      an[0].x = t; an[0].text = '<b>' + Math.floor(t + 1e-6) + '</b>';
      var L = overlayLayer(D, t, timeGeom, S.overlay);
      lay = { shapes: sh.concat(L.shapes), annotations: an.concat(L.ann) };
    }
    return Plotly.update(g, { x: X, y: Y, text: T }, lay, I).then(function () {
      S.busy = false; if (S.pending) { S.pending = false; return drawTime(S.t); }
    }, function () { S.busy = false; });
  }

  function setYear(t) {
    S.t = Math.max(START, Math.min(END, t));
    var y = Math.floor(S.t + 1e-6);
    el('yr_label').textContent = y;
    var r = el('yr_range'); if (document.activeElement !== r) r.value = S.t;
    drawTime(S.t);
    if (y !== S.year) {
      S.year = y; updateBoxes();
      if (S.tab === 'bridge') renderBridge();
      if (S.tab === 'matrix') renderMatrix();
    }
  }

  // ---------------------------------------------------------------- boxes
  function setText(id, v, html) { var e = el(id); if (html) e.innerHTML = v; else e.textContent = v; }
  function updateBoxes() {
    var r = row(D, S.year), k = onTarget(D, S.year), y = S.year;
    setText('vb_proj_t', tr('k_proj', { yr: y })); setText('vb_proj_v', fmt(r.proj) + ' TWh');
    setText('vb_proj_d', tr('k_proj_d', { study: STUDY[S.lang], name: plab(S.proj) }));
    setText('vb_loss_t', tr('k_loss', { yr: y })); setText('vb_loss_v', fsign(-r.loss) + ' TWh');
    setText('vb_loss_d', tr('k_loss_d', { yr: y, sz: slab(S.sz) }));
    // Zielwert minus korrigiertes Szenario: positiv = Lücke
    setText('vb_gap_t', tr('k_gap', { yr: y })); setText('vb_gap_v', fsign(-r.gap) + ' TWh');
    setText('vb_gap_d', tr('k_gap_d', { yr: y }));
    el('vb_gap').classList.toggle('surplus', r.gap >= 0);
    setText('kp_req_t', k.short); setText('kp_req_v', k.v); setText('kp_req_s', k.def + '<br>' + k.s, true);
    setText('kp_slope_t', tr('k_slope')); setText('kp_slope_v', k.slope); setText('kp_slope_s', tr('k_slope_d') + '<br>' + k.slopeSub, true);
  }

  // ---------------------------------------------------------------- texts
  function applyLang() {
    document.documentElement.lang = S.lang;
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('active', b.dataset.lang === S.lang); });
    el('app_title').textContent = tr('title');
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = tr(n.dataset.i18n); });
    fillSelect('proj', PROJ, plab, S.proj); fillSelect('sz', SZ, slab, S.sz);
    el('play_btn').setAttribute('aria-label', tr(S.playing ? 'pause' : 'play'));
    el('play_btn').title = tr(S.playing ? 'pause' : 'play');
    document.querySelectorAll('[data-notes]').forEach(function (n) {
      var tab = n.dataset.notes;
      n.innerHTML = '<div class="nh">' + tr('notes') + '</div>' + NOTES[S.lang][tab].map(function (s) {
        return '<details><summary>' + s.title + '</summary><div class="nb">' + s.body + '</div></details>';
      }).join('');
    });
    updateAbout();
  }
  function fillSelect(id, keys, lab, sel) {
    el(id).innerHTML = keys.map(function (k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + lab(k) + '</option>'; }).join('');
  }
  function updateAbout() {
    var fam = S.proj.replace(/_KKW\d+$/, ''), kkw = (S.proj.match(/KKW\d+$/) || [''])[0];
    var SH = SCEN_SHORT[S.lang], T = SCEN_TEXT[S.lang];
    el('proj_short').textContent = SH[fam] + ' · ' + SH[kkw] + '.';
    el('sz_short').textContent = SH[S.sz] + '.';
    el('proj_more').innerHTML = [T[fam], T[kkw]].filter(Boolean).map(function (x) { return '<p>' + x + '</p>'; }).join('') +
      '<p class="src">' + tr('about_src').replace(/[;:]\s*$/, '') + ' <a href="https://pubdb.bfe.admin.ch/de/publication/download/10320" target="_blank" rel="noopener">pubdb.bfe.admin.ch</a></p>';
    var szt = (SZ_TEXT[S.lang] || {})[S.sz];
    el('sz_more').innerHTML = (szt ? '<p>' + szt + '</p>' : '') + '<p class="src">' + tr('about_src2') + '</p>';
    document.querySelectorAll('.more').forEach(function (b) { b.textContent = tr(el(b.dataset.more).hidden ? 'more' : 'less'); });
  }

  // ---------------------------------------------------------------- export (16:9)
  function exportMeta(kind, year) {
    var base = plab(S.proj) + ' · ' + slab(S.sz) + ' · ' + tr('target_name');
    var title = tr('title') + (kind === 'time' ? ' – ' + year : '') +
                '<br><span style="font-size:0.75em;font-weight:normal">' + base + '</span>';
    var src = '<span style="color:#666">' + tr('src_short') + '</span>', footer = src;
    if (kind === 'time') {
      var k = onTarget(D, year), strip = function (s) { return s.replace(/<\/?b>/g, ''); };
      footer = '<b>' + k.t + ': ' + k.v + '</b><br>' + strip(k.s) + '<br>' + tr('slope_title') + ': ' + strip(k.slopeSub) + '<br>' + src;   // no bold/regular mix within a line (PDF)
    }
    var name = 'wasserkraft_' + (kind === 'matrix' ? 'matrix' : S.proj + '_' + S.sz.slice(0, 3) + (kind === 'bridge' ? '_kumuliert' : '')) + '_' + year;
    return { title: title, footer: footer, name: name };
  }
  function loadScript(src) {
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }
  function saveUrl(url, fn) { var a = document.createElement('a'); a.href = url; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); }
  async function exportChart(kind, fmtx, year, ov) {
    try {
      if (!year) year = S.year;
      var m = exportMeta(kind, year), W = EXPORT_W, H = EXPORT_H, sc = EXPORT_SC;
      if (ov) m.name += '_' + ov;
      var f = kind === 'time' ? buildTime(W, H, sc, year, m, ov || null) : kind === 'bridge' ? buildBridge(W, H, sc, year, m) : buildMatrix(W, H, sc, year, m);
      var fig = { data: f.data, layout: f.layout };
      if (fmtx === 'png') return saveUrl(await Plotly.toImage(fig, { format: 'png', width: W, height: H, scale: 1 }), m.name + '.png');
      if (fmtx === 'svg') return saveUrl(await Plotly.toImage(fig, { format: 'svg', width: W, height: H }), m.name + '.svg');
      if (!window.jspdf) await loadScript('vendor/jspdf.umd.min.js');
      if (!window.svg2pdf && !(window.jspdf && window.jspdf.jsPDF.API.svg)) await loadScript('vendor/svg2pdf.umd.min.js');
      var mk = function () { return new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'pt', format: [W, H] }); };
      var doc = mk();
      try {
        var url = await Plotly.toImage(fig, { format: 'svg', width: W, height: H });
        var holder = document.createElement('div'); holder.style.cssText = 'position:absolute;left:-99999px;top:0';
        holder.innerHTML = decodeURIComponent(url.substring(url.indexOf(',') + 1));
        document.body.appendChild(holder);
        await doc.svg(holder.querySelector('svg'), { x: 0, y: 0, width: W, height: H });
        holder.remove();
      } catch (e) {
        console.warn('vector PDF failed, raster fallback', e);
        doc = mk(); doc.addImage(await Plotly.toImage(fig, { format: 'png', width: W, height: H, scale: 2 }), 'PNG', 0, 0, W, H);
      }
      doc.save(m.name + '.pdf');
    } catch (err) { console.error(err); alert('Export failed: ' + err); }
  }

  // ---------------------------------------------------------------- player
  function setPlayIcon() {
    var b = el('play_btn');
    b.querySelector('.ico-play').style.display = S.playing ? 'none' : '';
    b.querySelector('.ico-pause').style.display = S.playing ? '' : 'none';
    b.title = tr(S.playing ? 'pause' : 'play'); b.setAttribute('aria-label', b.title);
  }
  function frame(ts) {
    if (!S.playing) return;
    if (S.last === null) S.last = ts;
    var dt = Math.min((ts - S.last) / 1000, 0.1); S.last = ts;
    var t = Math.min(S.t + dt * SPEED, END);
    setYear(t);
    if (t >= END) { S.playing = false; setPlayIcon(); return; }
    requestAnimationFrame(frame);
  }
  function play() { if (S.t >= END - 1e-6) setYear(START); S.playing = true; S.last = null; setPlayIcon(); requestAnimationFrame(frame); }
  function pause() { var was = S.playing; S.playing = false; setPlayIcon(); if (was) setYear(Math.floor(S.t + 1e-6)); }

  // ---------------------------------------------------------------- wiring
  function setOverlay(key) {
    if (S.overlay === key) return;
    S.overlay = key;
    document.querySelectorAll('.has-ov').forEach(function (b) { b.classList.toggle('ov-on', key && b.id === OV_BOX[key]); });
    if (S.tab === 'time') renderTime();
  }
  var DLG = null;
  function openDialog(kind) {
    if (S.playing) pause();          // the preselected year is the one shown
    DLG = { kind: kind };
    var yrs = []; for (var y = START; y <= END; y++) yrs.push('<option value="' + y + '"' + (y === S.year ? ' selected' : '') + '>' + y + (y === S.year ? ' (' + tr('dlg_current') + ')' : '') + '</option>');
    el('dlg_year').innerHTML = yrs.join('');
    el('dlg_title').textContent = tr('dlg_title'); el('dlg_fmt_l').textContent = tr('dlg_fmt');
    el('dlg_sub').textContent = tr('tab_' + kind) + ' · ' + plab(S.proj) + ' · ' + slab(S.sz);
    el('dlg_year_l').textContent = tr('year'); el('dlg_year_h').textContent = START + '–' + END;
    var ovBox = el('dlg_ov_box');
    if (kind === 'time') {
      ovBox.style.display = '';
      el('dlg_ov_l').textContent = tr('dlg_overlay');
      var opts = [['none', tr('dlg_none'), '']].concat(OVERLAYS.map(function (k) { return [k, tr('ovname_' + k), k === 'prod' || k === 'loss' ? 'Panel 1' : 'Panel 2']; }));
      el('dlg_ov').innerHTML = opts.map(function (o) {
        return '<label><input type="radio" name="dlg_ov" value="' + o[0] + '"' + ((S.overlay || 'none') === o[0] ? ' checked' : '') + '> ' + o[1] +
               (o[2] ? ' <span class="muted">(' + o[2] + ')</span>' : '') + '</label>';
      }).join('');
    } else ovBox.style.display = 'none';
    el('dlg_cancel').textContent = tr('dlg_cancel'); el('dlg_ok').textContent = tr('dlg_ok');
    el('dlg').hidden = false; el('dlg_year').focus();
  }
  function closeDialog() { el('dlg').hidden = true; }

  function recompute() { D = compute(S.proj, S.sz, S.szRel); updateBoxes(); updateAbout(); renderActive(); }
  function showTab(tab) {
    S.tab = tab;
    document.querySelectorAll('.tabs button').forEach(function (b) { b.classList.toggle('active', b.dataset.tab === tab); });
    document.querySelectorAll('.tabpane').forEach(function (p) { p.classList.toggle('active', p.dataset.pane === tab); });
    renderActive();
  }
  function init() {
    var q = new URLSearchParams(location.search);
    if (q.get('lang') === 'fr') S.lang = 'fr';
    if (PROJ.indexOf(q.get('proj')) >= 0) S.proj = q.get('proj');
    if (SZ.indexOf(q.get('sz')) >= 0) S.sz = q.get('sz');
    if (q.get('embed') === '1') document.body.classList.add('embed');
    var qy = +q.get('year'); if (qy >= START && qy <= END) { S.t = qy; S.year = qy; }

    applyLang();
    D = compute(S.proj, S.sz, S.szRel);
    el('yr_label').textContent = S.year; el('yr_range').value = S.t;
    updateBoxes();
    var qt = q.get('tab'); showTab(['time', 'bridge', 'matrix'].indexOf(qt) >= 0 ? qt : 'time');

    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { if (S.lang === b.dataset.lang) return; S.lang = b.dataset.lang; applyLang(); updateBoxes(); renderActive(); });
    });
    document.querySelectorAll('.more').forEach(function (b) {
      b.addEventListener('click', function () { var t = el(b.dataset.more); t.hidden = !t.hidden; b.textContent = tr(t.hidden ? 'more' : 'less'); });
    });
    el('proj').addEventListener('change', function (e) { S.proj = e.target.value; recompute(); });
    el('sz').addEventListener('change', function (e) { S.sz = e.target.value; recompute(); });
    el('sz_rel').addEventListener('change', function (e) { S.szRel = e.target.checked; recompute(); });
    el('play_btn').addEventListener('click', function () { S.playing ? pause() : play(); });
    el('yr_range').addEventListener('input', function (e) { S.playing = false; setPlayIcon(); setYear(parseFloat(e.target.value)); });
    el('yr_range').addEventListener('change', function (e) { setYear(Math.round(parseFloat(e.target.value))); });
    document.querySelectorAll('.tabs button').forEach(function (b) { b.addEventListener('click', function () { showTab(b.dataset.tab); }); });
    el('dl_btn').addEventListener('click', function () { openDialog(S.tab); });
    // hover (or tap) on a box shows its overlay in the Zeitverlauf chart
    OVERLAYS.forEach(function (key) {
      var box = el(OV_BOX[key]); box.classList.add('has-ov');
      if (window.matchMedia && matchMedia('(hover: none)').matches) {   // touch: tap toggles
        box.addEventListener('click', function () { setOverlay(S.overlay === key ? null : key); });
      } else {
        box.addEventListener('mouseenter', function () { setOverlay(key); });
        box.addEventListener('mouseleave', function () { setOverlay(null); });
      }
    });
    el('dlg_cancel').addEventListener('click', closeDialog);
    el('dlg').addEventListener('click', function (e) { if (e.target === el('dlg')) closeDialog(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDialog(); });
    el('dlg_ok').addEventListener('click', function () {
      var ovr = document.querySelector('input[name=dlg_ov]:checked');
      var job = DLG; closeDialog();
      var fm = document.querySelector('input[name=dlg_fmt]:checked').value;
      exportChart(job.kind, fm, +el('dlg_year').value, ovr && ovr.value !== 'none' ? ovr.value : null);
    });
    // keep every chart at full width: re-render when its box changes size
    var timer = null;
    new ResizeObserver(function () { clearTimeout(timer); timer = setTimeout(renderActive, 80); })
      .observe(document.querySelector('.card'));
    window.APP = { S: S, setYear: setYear, play: play, pause: pause, exportChart: exportChart, showTab: showTab, setOverlay: setOverlay, openDialog: openDialog };
  }

  var fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('12px Parkinsans'), document.fonts.load('600 12px Parkinsans')]).catch(function () {}) : Promise.resolve();
  Promise.all([fetch('data.csv').then(function (r) { return r.text(); }), fontsReady]).then(function (res) { parseCSV(res[0]); init(); })
    .catch(function (e) { document.body.insertAdjacentHTML('afterbegin', '<p style="color:red;padding:1rem">Daten konnten nicht geladen werden: ' + e + '</p>'); });
})();
