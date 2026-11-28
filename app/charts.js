// Pure-SVG charts for NusaStats. No library, no network.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function niceMax(max) {
  const p = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * p;
}

// Line chart with area fill and year labels.
export function lineChart({ points, width = 640, height = 260, color = '#0f766e', unit = '', decimals = 1 }) {
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart', role: 'img', 'aria-label': 'Line chart' });
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const max = niceMax(Math.max(...points.map((p) => p.v)) * 1.08);
  const rawMin = Math.min(...points.map((p) => p.v));
  const min = rawMin < 0 ? Math.floor(rawMin * 1.2) : 0;
  const x = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  for (let g = 0; g <= 4; g++) {
    const gv = min + ((max - min) / 4) * g;
    const gy = y(gv);
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: gy, y2: gy, class: 'grid' }));
    const t = svgEl('text', { x: padL - 8, y: gy + 4, class: 'axis', 'text-anchor': 'end' });
    t.textContent = gv.toLocaleString('en-US', { maximumFractionDigits: decimals }) + unit;
    svg.appendChild(t);
  }
  const area = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('path', { d: `${area} L${x(points.length - 1).toFixed(1)},${y(min)} L${x(0).toFixed(1)},${y(min)} Z`, class: 'area', fill: color, opacity: '0.12' }));
  svg.appendChild(svgEl('path', { d: area, class: 'line', stroke: color, fill: 'none' }));
  points.forEach((p, i) => {
    svg.appendChild(svgEl('circle', { cx: x(i), cy: y(p.v), r: 3.5, class: 'dot', fill: color }));
    if (i % 2 === 0 || i === points.length - 1) {
      const t = svgEl('text', { x: x(i), y: height - 8, class: 'axis', 'text-anchor': 'middle' });
      t.textContent = p.year;
      svg.appendChild(t);
    }
  });
  const last = points[points.length - 1];
  const lt = svgEl('text', { x: x(points.length - 1) - 4, y: y(last.v) - 10, class: 'lastval', 'text-anchor': 'end' });
  lt.textContent = last.v.toLocaleString('en-US', { maximumFractionDigits: decimals }) + unit;
  svg.appendChild(lt);
  return svg;
}

// Vertical bar chart with value labels.
export function barChart({ items, width = 640, height = 300, color = '#0f766e', valueFmt = (v) => v }) {
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart', role: 'img', 'aria-label': 'Bar chart' });
  const padL = 10, padR = 10, padT = 26, padB = 56;
  const max = niceMax(Math.max(...items.map((d) => d.v)) * 1.08);
  const slot = (width - padL - padR) / items.length;
  const bw = Math.min(46, slot * 0.62);
  items.forEach((d, i) => {
    const bx = padL + slot * i + (slot - bw) / 2;
    const bh = (d.v / max) * (height - padT - padB);
    const by = height - padB - bh;
    svg.appendChild(svgEl('rect', { x: bx, y: by, width: bw, height: bh, rx: 4, fill: d.color || color }));
    const vt = svgEl('text', { x: bx + bw / 2, y: by - 7, class: 'barval', 'text-anchor': 'middle' });
    vt.textContent = valueFmt(d.v);
    svg.appendChild(vt);
    const lt = svgEl('text', { x: bx + bw / 2, y: height - 34, class: 'barlab', 'text-anchor': 'middle' });
    lt.textContent = d.label.length > 14 ? d.label.slice(0, 13) + '…' : d.label;
    svg.appendChild(lt);
  });
  return svg;
}

// Horizontal bars with labels on the left and values on the right.
export function hbarChart({ items, width = 640, rowH = 34, color = '#0f766e', valueFmt = (v) => v }) {
  const height = items.length * rowH + 12;
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, class: 'chart', role: 'img', 'aria-label': 'Horizontal bar chart' });
  const max = Math.max(...items.map((d) => d.v));
  const labelW = 150, valueW = 64;
  items.forEach((d, i) => {
    const y = 6 + i * rowH;
    const lt = svgEl('text', { x: 0, y: y + 17, class: 'hbarlab' });
    lt.textContent = d.label;
    svg.appendChild(lt);
    const bw = ((width - labelW - valueW - 16) * d.v) / max;
    svg.appendChild(svgEl('rect', { x: labelW, y: y + 4, width: Math.max(2, bw), height: 18, rx: 4, fill: d.color || color }));
    const vt = svgEl('text', { x: labelW + bw + 8, y: y + 17, class: 'barval' });
    vt.textContent = valueFmt(d.v);
    svg.appendChild(vt);
  });
  return svg;
}

// Donut chart with a centre label.
export function donutChart({ items, size = 220, thickness = 34, centerTop = '', centerBottom = '' }) {
  const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, class: 'chart donut', role: 'img', 'aria-label': 'Donut chart' });
  const cx = size / 2, cy = size / 2, r = (size - thickness) / 2;
  const total = items.reduce((s, d) => s + d.v, 0);
  let offset = 25;
  items.forEach((d) => {
    const frac = d.v / total;
    const c = svgEl('circle', {
      cx, cy, r, fill: 'none', stroke: d.color, 'stroke-width': thickness,
      'stroke-dasharray': `${(frac * 2 * Math.PI * r).toFixed(1)} ${(2 * Math.PI * r).toFixed(1)}`,
      'stroke-dashoffset': (-offset / 100 * 2 * Math.PI * r).toFixed(1),
    });
    svg.appendChild(c);
    offset += frac * 100;
  });
  const t1 = svgEl('text', { x: cx, y: cy - 4, class: 'donut-big', 'text-anchor': 'middle' });
  t1.textContent = centerTop;
  const t2 = svgEl('text', { x: cx, y: cy + 18, class: 'donut-small', 'text-anchor': 'middle' });
  t2.textContent = centerBottom;
  svg.appendChild(t1);
  svg.appendChild(t2);
  return svg;
}
