// Export of plotly charts as PNG / SVG / PDF (vector, via jsPDF + svg2pdf; raster fallback)
window.exportMeta = {};

if (window.Shiny) {
  Shiny.addCustomMessageHandler('export-meta', function (m) { window.exportMeta[m.id] = m; });
} else {
  document.addEventListener('DOMContentLoaded', function () {
    Shiny.addCustomMessageHandler('export-meta', function (m) { window.exportMeta[m.id] = m; });
  });
}

function buildFigure(id) {
  var gd = document.getElementById(id);
  var meta = window.exportMeta[id] || {};
  var data = JSON.parse(JSON.stringify(gd.data));
  var layout = JSON.parse(JSON.stringify(gd.layout));
  var W = meta.width || 1400, H = meta.height || 900;
  var m = layout.margin || {};
  var footerLines = meta.footer ? meta.footer.split('<br>').length : 0;
  var ls = meta.legend_space || 0;
  layout.margin = { l: m.l || 60, r: m.r || 30, t: (m.t || 40) + 60, b: (m.b || 40) + ls + 18 * footerLines + 20 };
  if (ls && layout.legend) { layout.legend.y = 0; layout.legend.yanchor = 'top'; layout.legend.yref = 'paper';
    layout.legend.y = -45 / (H - layout.margin.t - layout.margin.b); }
  if (meta.title) {
    layout.title = { text: '<b>' + meta.title + '</b>', x: 0.01, xanchor: 'left', y: 0.985, yanchor: 'top',
                     font: { size: 17 } };
  } else { layout.margin.t = (m.t || 40) + 10; }
  layout.width = W; layout.height = H;
  layout.annotations = (layout.annotations || []).slice();
  if (meta.footer) {
    layout.annotations.push({ text: meta.footer, xref: 'paper', yref: 'paper', x: 0, y: 0, xanchor: 'left',
      yanchor: 'top', yshift: -(m.b || 40) - ls - 10, showarrow: false, align: 'left', font: { size: 12, color: '#333' } });
  }
  return { fig: { data: data, layout: layout }, W: W, H: H, name: meta.filename || id };
}

function saveDataUrl(url, filename) {
  var a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
}

window.exportPlot = async function (id, fmt) {
  try {
    var b = buildFigure(id);
    if (fmt === 'png') {
      var png = await Plotly.toImage(b.fig, { format: 'png', width: b.W, height: b.H, scale: 2 });
      saveDataUrl(png, b.name + '.png');
    } else if (fmt === 'svg') {
      var svg = await Plotly.toImage(b.fig, { format: 'svg', width: b.W, height: b.H });
      saveDataUrl(svg, b.name + '.svg');
    } else if (fmt === 'pdf') {
      var jsPDF = window.jspdf.jsPDF;
      var doc = new jsPDF({ orientation: b.W > b.H ? 'landscape' : 'portrait', unit: 'pt', format: [b.W, b.H] });
      try {
        var svgUrl = await Plotly.toImage(b.fig, { format: 'svg', width: b.W, height: b.H });
        var svgText = decodeURIComponent(svgUrl.substring(svgUrl.indexOf(',') + 1));
        var holder = document.createElement('div');
        holder.style.cssText = 'position:absolute;left:-99999px;top:0;';
        holder.innerHTML = svgText;
        document.body.appendChild(holder);
        await doc.svg(holder.querySelector('svg'), { x: 0, y: 0, width: b.W, height: b.H });
        holder.remove();
      } catch (e) {
        console.warn('Vector PDF failed, using raster', e);
        doc = new jsPDF({ orientation: b.W > b.H ? 'landscape' : 'portrait', unit: 'pt', format: [b.W, b.H] });
        var img = await Plotly.toImage(b.fig, { format: 'png', width: b.W, height: b.H, scale: 3 });
        doc.addImage(img, 'PNG', 0, 0, b.W, b.H);
      }
      doc.save(b.name + '.pdf');
    }
  } catch (err) {
    console.error(err);
    alert('Export failed: ' + err);
  }
};

// Plots rendered inside hidden tabs need a resize once the tab is shown
document.addEventListener('shown.bs.tab', function () {
  setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 50);
});
