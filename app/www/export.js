// Export of plotly charts as PNG / SVG / PDF (vector, via jsPDF + svg2pdf; raster fallback)
window.exportMeta = {};
(function () {
  function init() { Shiny.addCustomMessageHandler('export-meta', function (m) { window.exportMeta[m.id] = m; }); }
  if (window.Shiny && Shiny.addCustomMessageHandler) init(); else document.addEventListener('DOMContentLoaded', init);
})();

function buildFigure(id) {
  var gd = document.getElementById(id);
  var meta = window.exportMeta[id] || {};
  var data = JSON.parse(JSON.stringify(gd.data));
  var layout = JSON.parse(JSON.stringify(gd.layout));
  var W = meta.width || 1400, H = meta.height || 900;
  var m = layout.margin || {};
  var footerLines = meta.footer ? meta.footer.split('<br>').length : 0;
  layout.margin = { l: m.l || 60, r: m.r || 30, t: (m.t || 40) + (meta.title ? 60 : 10),
                    b: (m.b || 40) + 18 * footerLines + 20 };
  if (meta.title) {
    var old = layout.title && (layout.title.text || (typeof layout.title === 'string' ? layout.title : ''));
    var txt = '<b>' + meta.title + '</b>' + (old ? '<br>' + old : '');
    if (old) layout.margin.t += 22;
    layout.title = { text: txt, x: 0.01, xanchor: 'left', y: 0.985, yanchor: 'top', font: { size: 17 } };
  }
  layout.width = W; layout.height = H;
  layout.annotations = (layout.annotations || []).slice();
  if (meta.footer) {
    layout.annotations.push({ text: meta.footer, xref: 'paper', yref: 'paper', x: 0, y: 0, xanchor: 'left',
      yanchor: 'top', yshift: -(m.b || 40) - 10, showarrow: false, align: 'left', font: { size: 12, color: '#333' } });
  }
  return { fig: { data: data, layout: layout }, W: W, H: H, name: meta.filename || id };
}

function saveDataUrl(url, filename) {
  var a = document.createElement('a'); a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
}

window.exportPlot = async function (id, fmt) {
  try {
    var b = buildFigure(id);
    if (fmt === 'png') {
      saveDataUrl(await Plotly.toImage(b.fig, { format: 'png', width: b.W, height: b.H, scale: 2 }), b.name + '.png');
    } else if (fmt === 'svg') {
      saveDataUrl(await Plotly.toImage(b.fig, { format: 'svg', width: b.W, height: b.H }), b.name + '.svg');
    } else if (fmt === 'pdf') {
      var jsPDF = window.jspdf.jsPDF;
      var mk = function () { return new jsPDF({ orientation: b.W > b.H ? 'landscape' : 'portrait', unit: 'pt', format: [b.W, b.H] }); };
      var doc = mk();
      try {
        var svgUrl = await Plotly.toImage(b.fig, { format: 'svg', width: b.W, height: b.H });
        var holder = document.createElement('div');
        holder.style.cssText = 'position:absolute;left:-99999px;top:0;';
        holder.innerHTML = decodeURIComponent(svgUrl.substring(svgUrl.indexOf(',') + 1));
        document.body.appendChild(holder);
        await doc.svg(holder.querySelector('svg'), { x: 0, y: 0, width: b.W, height: b.H });
        holder.remove();
      } catch (e) {
        console.warn('Vector PDF failed, using raster', e);
        doc = mk();
        doc.addImage(await Plotly.toImage(b.fig, { format: 'png', width: b.W, height: b.H, scale: 3 }), 'PNG', 0, 0, b.W, b.H);
      }
      doc.save(b.name + '.pdf');
    }
  } catch (err) { console.error(err); alert('Export failed: ' + err); }
};

// Plots rendered inside hidden tabs need a resize once the tab is shown
document.addEventListener('shown.bs.tab', function () {
  setTimeout(function () {
    document.querySelectorAll('.js-plotly-plot').forEach(function (g) {
      if (g.offsetParent !== null && window.Plotly) Plotly.Plots.resize(g);
    });
    window.dispatchEvent(new Event('resize'));
  }, 60);
});
