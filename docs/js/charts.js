/**
 * IDR/USD ARIMA–SPC — Zero-Dependency Interactive Vector SVG Charts
 * Palette harmonized with Rupiah Performance (obsidian #07080a, white ink,
 * semantic red #ef4444 / green #4ade80 / blue #60a5fa).
 */

import {
  ACF_PACF,
  ACF_SIG_BOUND,
  DAILY_SERIES,
  DESCRIPTIVE_STATS,
  FORECAST_30D,
  QQ_LINE,
  QQ_POINTS,
  SPC_CONFIG,
  computeNaiveLimits,
  computeSpcLimits,
  filterSeriesByPhase,
  fmtDateShort,
  fmtIDR,
  fmtNum,
  fmtSigned
} from './paper-data.js?v=2.2';
import { t } from './i18n.js?v=2.2';

const SVG_NS = 'http://www.w3.org/2000/svg';
const MONO = "'JetBrains Mono', ui-monospace, Menlo, monospace";

const C_GRID = 'rgba(255, 255, 255, 0.05)';
const C_AXIS = 'rgba(245, 247, 250, 0.42)';
const C_MUTED = 'rgba(245, 247, 250, 0.56)';
const C_INK = '#f5f7fa';
const C_BLUE = '#60a5fa';
const C_BLUE_SOFT = 'rgba(59, 130, 246, 0.07)';
const C_CRIT = '#ef4444';
const C_CRIT_INK = '#fca5a5';
const C_SAFE = '#4ade80';
const C_SAFE_INK = '#86efac';

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== null && v !== undefined) node.setAttribute(k, String(v));
  }
  if (tag === 'text') {
    const numStyle = 'font-variant-numeric: tabular-nums slashed-zero; font-feature-settings: "tnum" 1, "zero" 1;';
    node.setAttribute('style', attrs.style ? `${attrs.style} ${numStyle}` : numStyle);
  }
  if (text !== null && text !== undefined) node.textContent = text;
  return node;
}

function niceTicks(minVal, maxVal, count = 5) {
  if (maxVal === minVal) return [minVal];
  const rawStep = (maxVal - minVal) / Math.max(1, count - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  let step;
  if (norm <= 1) step = 1 * mag;
  else if (norm <= 2) step = 2 * mag;
  else if (norm <= 2.5) step = 2.5 * mag;
  else if (norm <= 5) step = 5 * mag;
  else step = 10 * mag;

  const start = Math.ceil(minVal / step) * step;
  const ticks = [];
  for (let v = start; v <= maxVal + step * 1e-6; v += step) {
    ticks.push(Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(6)));
  }
  return ticks;
}

function buildPolyline(points) {
  return points.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}

function attachHoverOverlay(svg, { padL, padT, plotW, plotH, count, onMove, onLeave, onClick }) {
  const crossLine = el('line', {
    x1: 0, x2: 0, y1: padT, y2: padT + plotH,
    stroke: 'rgba(245, 247, 250, 0.22)',
    'stroke-width': 1, 'stroke-dasharray': '3 3',
    opacity: 0, 'pointer-events': 'none'
  });
  const hoverDot = el('circle', {
    cx: 0, cy: 0, r: 4.5,
    fill: '#07080a', stroke: C_INK, 'stroke-width': 1.8,
    opacity: 0, 'pointer-events': 'none'
  });
  svg.appendChild(crossLine);
  svg.appendChild(hoverDot);

  const hit = el('rect', {
    x: padL, y: padT, width: plotW, height: plotH,
    fill: 'transparent', style: 'cursor: crosshair;'
  });

  function indexFromEvent(evt) {
    const pt = svg.createSVGPoint();
    pt.x = evt.clientX;
    pt.y = evt.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return 0;
    const local = pt.matrixTransform(ctm.inverse());
    const ratio = Math.max(0, Math.min(1, (local.x - padL) / plotW));
    return Math.round(ratio * Math.max(0, count - 1));
  }

  hit.addEventListener('pointermove', (evt) => {
    const idx = indexFromEvent(evt);
    const pos = onMove(idx, evt);
    if (!pos) return;
    crossLine.setAttribute('x1', pos.x.toFixed(1));
    crossLine.setAttribute('x2', pos.x.toFixed(1));
    crossLine.setAttribute('opacity', '1');
    if (pos.y !== null && pos.y !== undefined) {
      hoverDot.setAttribute('cx', pos.x.toFixed(1));
      hoverDot.setAttribute('cy', pos.y.toFixed(1));
      hoverDot.setAttribute('stroke', pos.color || C_BLUE);
      hoverDot.setAttribute('opacity', '1');
    } else {
      hoverDot.setAttribute('opacity', '0');
    }
  });

  hit.addEventListener('pointerleave', () => {
    crossLine.setAttribute('opacity', '0');
    hoverDot.setAttribute('opacity', '0');
    onLeave?.();
  });

  if (onClick) {
    hit.addEventListener('click', (evt) => {
      const idx = indexFromEvent(evt);
      onClick(idx);
    });
  }

  svg.appendChild(hit);
}

/* ============================================================================
   1. Residual Individual Control Chart (Open Obsidian Hero Stage)
   ============================================================================ */
export function renderResidualIChart(container, { k = 2.0, phase = 'all', selectedObs = 146, lang = 'id', onSelect, onHover, onLeave }) {
  const data = filterSeriesByPhase(DAILY_SERIES, phase);
  const { cl, ucl, lcl } = computeSpcLimits(k);
  const ucl3 = cl + 3 * SPC_CONFIG.sd;
  const lcl3 = cl - 3 * SPC_CONFIG.sd;
  const oocTotal = data.filter((d) => d.residual > ucl || d.residual < lcl).length;
  const limCol = oocTotal === 0 ? C_SAFE : C_CRIT;
  const limInk = oocTotal === 0 ? C_SAFE_INK : C_CRIT_INK;

  const w = 900;
  const h = 380;
  const padL = 46;
  const padR = 96;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const resMin = Math.min(...data.map((d) => d.residual));
  const resMax = Math.max(...data.map((d) => d.residual));
  const yMin = Math.min(lcl, lcl3, resMin) - 16;
  const yMax = Math.max(ucl, ucl3, resMax) + 16;

  const xSpan = plotW - 10;
  const xMap = (i) => padL + (data.length <= 1 ? xSpan / 2 : (i / (data.length - 1)) * xSpan);
  const yMap = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': t('ichartTitle', lang) });

  // Horizontal whisper grid
  niceTicks(yMin, yMax, 6).forEach((tv) => {
    const ty = yMap(tv);
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: ty, y2: ty,
      stroke: C_GRID, 'stroke-width': 1
    }));
    svg.appendChild(el('text', {
      x: padL - 8, y: ty + 3.5, 'text-anchor': 'end',
      fill: C_AXIS, 'font-size': 10, 'font-family': MONO
    }, fmtNum(tv, 0, lang)));
  });

  // Translucent blue in-control corridor with subtle vertical depth gradient
  const defs = el('defs');
  const grad = el('linearGradient', { id: 'corridorSheen', x1: 0, y1: 0, x2: 0, y2: 1 });
  grad.appendChild(el('stop', { offset: '0%', 'stop-color': '#3b82f6', 'stop-opacity': '0.11' }));
  grad.appendChild(el('stop', { offset: '50%', 'stop-color': '#3b82f6', 'stop-opacity': '0.035' }));
  grad.appendChild(el('stop', { offset: '100%', 'stop-color': '#3b82f6', 'stop-opacity': '0.11' }));
  defs.appendChild(grad);
  svg.appendChild(defs);

  const yU = yMap(ucl);
  const yL = yMap(lcl);
  svg.appendChild(el('rect', {
    x: padL, y: yU, width: plotW, height: Math.max(1, yL - yU),
    fill: 'url(#corridorSheen)'
  }));

  // Subtle ±3σ dotted reference when k < 2.95
  if (k < 2.95) {
    [ucl3, lcl3].forEach((val, idx) => {
      const y3 = yMap(val);
      svg.appendChild(el('line', {
        x1: padL, x2: w - padR, y1: y3, y2: y3,
        stroke: 'rgba(255, 255, 255, 0.16)', 'stroke-width': 1, 'stroke-dasharray': '2 4'
      }));
      svg.appendChild(el('text', {
        x: w - padR + 10, y: y3 + 3.5, 'text-anchor': 'start',
        fill: C_AXIS, 'font-size': 9.5, 'font-family': MONO
      }, `${idx === 0 ? '+3σ' : '−3σ'} ${fmtSigned(val, 1, lang)}`));
    });
  }

  // Active UCL/LCL dashed lines (red when breaching, green when all clear)
  [
    { val: ucl, label: `UCL ${fmtSigned(ucl, 1, lang)}` },
    { val: lcl, label: `LCL ${fmtSigned(lcl, 1, lang)}` }
  ].forEach((ln) => {
    const yy = yMap(ln.val);
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: yy, y2: yy,
      stroke: limCol, 'stroke-width': 1.25, 'stroke-dasharray': '5 4', opacity: 0.85
    }));
    svg.appendChild(el('text', {
      x: w - padR + 10, y: yy + 3.5, 'text-anchor': 'start',
      fill: limInk, 'font-size': 10, 'font-family': MONO, 'font-weight': 600
    }, ln.label));
  });

  // Center line (crisp quiet white hairline)
  const yCl = yMap(cl);
  svg.appendChild(el('line', {
    x1: padL, x2: w - padR, y1: yCl, y2: yCl,
    stroke: 'rgba(245, 247, 250, 0.34)', 'stroke-width': 1.1
  }));
  svg.appendChild(el('text', {
    x: w - padR + 10, y: yCl + 3.5, 'text-anchor': 'start',
    fill: C_MUTED, 'font-size': 10, 'font-family': MONO
  }, `CL ${fmtSigned(cl, 2, lang)}`));

  // Residual connecting spline
  const pts = data.map((d, i) => ({ x: xMap(i), y: yMap(d.residual) }));
  svg.appendChild(el('polyline', {
    points: buildPolyline(pts),
    fill: 'none',
    stroke: 'rgba(245, 247, 250, 0.44)',
    'stroke-width': 1.3,
    'stroke-linejoin': 'round'
  }));

  // Date X-axis ticks
  const xCount = Math.min(6, data.length);
  for (let tIdx = 0; tIdx < xCount; tIdx++) {
    const i = Math.round((tIdx / (xCount - 1)) * (data.length - 1));
    svg.appendChild(el('text', {
      x: xMap(i), y: h - 10, 'text-anchor': 'middle',
      fill: C_AXIS, 'font-size': 10, 'font-family': MONO
    }, fmtDateShort(data[i].date, lang)));
  }

  // Axis baseline
  svg.appendChild(el('line', {
    x1: padL, x2: w - padR, y1: padT + plotH, y2: padT + plotH,
    stroke: 'rgba(255,255,255,0.08)', 'stroke-width': 1
  }));

  // In-control dots (subtle blue)
  data.forEach((d, i) => {
    const isOoc = d.residual > ucl || d.residual < lcl;
    if (isOoc) return;
    svg.appendChild(el('circle', {
      cx: pts[i].x, cy: pts[i].y, r: d.obs === selectedObs ? 4.2 : 2.1,
      fill: d.obs === selectedObs ? C_INK : 'rgba(96, 165, 250, 0.58)'
    }));
  });

  // Out-of-control dots (red for depreciation +, green for appreciation −)
  data.forEach((d, i) => {
    const isOoc = d.residual > ucl || d.residual < lcl;
    if (!isOoc) return;
    const isDep = d.residual > cl;
    const fill = isDep ? C_CRIT : C_SAFE;
    svg.appendChild(el('circle', {
      cx: pts[i].x, cy: pts[i].y, r: 4.6,
      fill, stroke: '#07080a', 'stroke-width': 1.5
    }));
    if (data.length <= 90 || d.obs === selectedObs) {
      const above = d.residual >= 0;
      const nearRight = pts[i].x > w - padR - 46;
      svg.appendChild(el('text', {
        x: nearRight ? pts[i].x - 12 : pts[i].x,
        y: above ? (nearRight ? pts[i].y + 3.5 : pts[i].y - 11) : pts[i].y + 17,
        'text-anchor': nearRight ? 'end' : 'middle',
        fill: isDep ? C_CRIT_INK : C_SAFE_INK,
        'font-size': 9.5, 'font-weight': 600, 'font-family': MONO
      }, `#${d.obs}`));
    }
  });

  // Soft obsidian halo + crisp white active selection ring
  const selIdx = data.findIndex((d) => d.obs === selectedObs);
  if (selIdx >= 0) {
    const sel = data[selIdx];
    const selOoc = sel.residual > ucl || sel.residual < lcl;
    const haloCol = selOoc ? (sel.residual > cl ? C_CRIT : C_SAFE) : C_BLUE;
    svg.appendChild(el('circle', {
      cx: pts[selIdx].x, cy: pts[selIdx].y, r: 15,
      fill: haloCol, opacity: 0.14
    }));
    svg.appendChild(el('circle', {
      cx: pts[selIdx].x, cy: pts[selIdx].y, r: 9,
      fill: 'none', stroke: C_INK, 'stroke-width': 1.5, opacity: 0.92
    }));
  }

  attachHoverOverlay(svg, {
    padL, padT, plotW: xSpan, plotH, count: data.length,
    onMove(idx, evt) {
      const d = data[idx];
      if (!d) return null;
      const isOoc = d.residual > ucl || d.residual < lcl;
      const color = isOoc ? (d.residual > cl ? C_CRIT : C_SAFE) : C_BLUE;
      onHover?.({
        evt,
        title: `${t('ttObs', lang)} #${d.obs}`,
        badge: fmtDateShort(d.date, lang, true),
        rows: [
          [t('ttActual', lang), fmtIDR(d.idr, 2, lang)],
          [t('ttDiff', lang), d.diff === null ? '—' : fmtSigned(d.diff, 2, lang)],
          [t('ttResid', lang), fmtSigned(d.residual, 2, lang)],
          ['z-Score', `${fmtSigned(d.z, 2, lang)}σ`]
        ],
        hint: t('ttClickHint', lang)
      });
      return { x: pts[idx].x, y: pts[idx].y, color };
    },
    onLeave,
    onClick(idx) {
      if (data[idx]) onSelect?.(data[idx].obs);
    }
  });

  container.replaceChildren(svg);
}

/* ============================================================================
   2. Naive Raw-Level I-Chart (Methodological Proof on Hero Stage)
   ============================================================================ */
export function renderNaiveComparisonChart(container, { k = 2.0, lang = 'id', onHover, onLeave }) {
  const data = DAILY_SERIES;
  const { cl, ucl, lcl } = computeNaiveLimits(k);

  const w = 900;
  const h = 380;
  const padL = 56;
  const padR = 96;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const vals = data.map((d) => d.idr);
  const yMin = Math.min(...vals, lcl) - 80;
  const yMax = Math.max(...vals, ucl) + 80;

  const xSpan = plotW - 10;
  const xMap = (i) => padL + (i / (data.length - 1)) * xSpan;
  const yMap = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': t('naiveTitle', lang) });

  niceTicks(yMin, yMax, 5).forEach((tv) => {
    const ty = yMap(tv);
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: ty, y2: ty,
      stroke: C_GRID, 'stroke-width': 1
    }));
    svg.appendChild(el('text', {
      x: padL - 8, y: ty + 3.5, 'text-anchor': 'end',
      fill: C_AXIS, 'font-size': 10, 'font-family': MONO
    }, `${(tv / 1000).toFixed(1)}k`));
  });

  // Translucent red-tinted raw corridor
  svg.appendChild(el('rect', {
    x: padL, y: yMap(ucl), width: plotW, height: Math.max(1, yMap(lcl) - yMap(ucl)),
    fill: 'rgba(239, 68, 68, 0.04)'
  }));

  svg.appendChild(el('line', {
    x1: padL, x2: w - padR, y1: yMap(ucl), y2: yMap(ucl),
    stroke: C_CRIT, 'stroke-width': 1.25, 'stroke-dasharray': '5 4'
  }));
  svg.appendChild(el('text', {
    x: w - padR + 10, y: yMap(ucl) + 3.5, fill: C_CRIT_INK, 'font-size': 10, 'font-family': MONO, 'font-weight': 600
  }, `UCL ${fmtNum(ucl, 0, lang)}`));

  svg.appendChild(el('line', {
    x1: padL, x2: w - padR, y1: yMap(cl), y2: yMap(cl),
    stroke: 'rgba(245, 247, 250, 0.34)', 'stroke-width': 1.1
  }));
  svg.appendChild(el('text', {
    x: w - padR + 10, y: yMap(cl) + 3.5, fill: C_MUTED, 'font-size': 10, 'font-family': MONO
  }, `CL ${fmtNum(cl, 0, lang)}`));

  svg.appendChild(el('line', {
    x1: padL, x2: w - padR, y1: yMap(lcl), y2: yMap(lcl),
    stroke: C_CRIT, 'stroke-width': 1.25, 'stroke-dasharray': '5 4'
  }));
  svg.appendChild(el('text', {
    x: w - padR + 10, y: yMap(lcl) + 3.5, fill: C_CRIT_INK, 'font-size': 10, 'font-family': MONO, 'font-weight': 600
  }, `LCL ${fmtNum(lcl, 0, lang)}`));

  const pts = data.map((d, i) => ({ x: xMap(i), y: yMap(d.idr) }));
  svg.appendChild(el('polyline', {
    points: buildPolyline(pts),
    fill: 'none', stroke: C_INK, 'stroke-width': 1.6, 'stroke-linejoin': 'round', opacity: 0.82
  }));

  let oocCount = 0;
  data.forEach((d, i) => {
    const ooc = d.idr > ucl || d.idr < lcl;
    if (ooc) {
      oocCount++;
      svg.appendChild(el('circle', {
        cx: pts[i].x, cy: pts[i].y, r: 4.5,
        fill: C_CRIT, stroke: '#07080a', 'stroke-width': 1.4
      }));
    }
  });

  for (let tIdx = 0; tIdx < 6; tIdx++) {
    const i = Math.round((tIdx / 5) * (data.length - 1));
    svg.appendChild(el('text', {
      x: xMap(i), y: h - 10, 'text-anchor': 'middle',
      fill: C_AXIS, 'font-size': 10, 'font-family': MONO
    }, fmtDateShort(data[i].date, lang)));
  }

  svg.appendChild(el('line', {
    x1: padL, x2: w - padR, y1: padT + plotH, y2: padT + plotH,
    stroke: 'rgba(255,255,255,0.08)', 'stroke-width': 1
  }));

  attachHoverOverlay(svg, {
    padL, padT, plotW: xSpan, plotH, count: data.length,
    onMove(idx, evt) {
      const d = data[idx];
      if (!d) return null;
      const ooc = d.idr > ucl || d.idr < lcl;
      onHover?.({
        evt,
        title: `${t('ttObs', lang)} #${d.obs}`,
        badge: fmtDateShort(d.date, lang, true),
        rows: [
          [t('ttActual', lang), fmtIDR(d.idr, 2, lang)],
          ['Status', ooc ? 'OOC (Bias Trend)' : 'In-Control']
        ]
      });
      return { x: pts[idx].x, y: pts[idx].y, color: ooc ? C_CRIT : C_INK };
    },
    onLeave
  });

  container.replaceChildren(svg);
  return oocCount;
}

/* ============================================================================
   3. Historical + 30-Day Forecast Chart
   ============================================================================ */
export function renderForecastChart(container, { zoom = 'full', show80 = true, show95 = true, selectedH = 30, lang = 'id', onSelectH, onHover, onLeave }) {
  const hist = zoom === '60d' ? DAILY_SERIES.slice(-60) : DAILY_SERIES;
  const fc = FORECAST_30D;
  const combinedLen = hist.length + fc.length;

  const w = 1080;
  const h = 340;
  const padL = 62;
  const padR = 96;
  const padT = 20;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const allVals = [
    ...hist.map((d) => d.idr),
    ...fc.map((d) => d.point),
    ...(show95 ? fc.flatMap((d) => [d.lo95, d.hi95]) : []),
    ...(show80 ? fc.flatMap((d) => [d.lo80, d.hi80]) : []),
    18000
  ];
  const yMin = Math.min(...allVals) - 60;
  const yMax = Math.max(...allVals) + 70;

  const xMap = (idx) => padL + (idx / (combinedLen - 1)) * plotW;
  const yMap = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': t('fcTitle', lang) });

  niceTicks(yMin, yMax, 6).forEach((tv) => {
    const ty = yMap(tv);
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: ty, y2: ty,
      stroke: C_GRID, 'stroke-width': 1
    }));
    svg.appendChild(el('text', {
      x: padL - 8, y: ty + 3.5, 'text-anchor': 'end',
      fill: C_AXIS, 'font-size': 10, 'font-family': MONO
    }, fmtNum(tv, 0, lang)));
  });

  // Rp18,000 psychological threshold
  const yRef = yMap(18000);
  svg.appendChild(el('line', {
    x1: padL, x2: w - padR, y1: yRef, y2: yRef,
    stroke: 'rgba(255, 255, 255, 0.28)', 'stroke-width': 1, 'stroke-dasharray': '2 4'
  }));
  svg.appendChild(el('text', {
    x: padL + 6, y: yRef - 6, fill: C_MUTED, 'font-size': 9.8, 'font-family': MONO
  }, 'Rp18.000'));

  const lastHist = hist[hist.length - 1];
  const splitIdx = hist.length - 1;
  const splitX = xMap(splitIdx);

  svg.appendChild(el('line', {
    x1: splitX, x2: splitX, y1: padT, y2: padT + plotH,
    stroke: 'rgba(255, 255, 255, 0.14)', 'stroke-width': 1, 'stroke-dasharray': '3 3'
  }));

  if (show95) {
    const upper = [{ x: splitX, y: yMap(lastHist.idr) }, ...fc.map((d, i) => ({ x: xMap(hist.length + i), y: yMap(d.hi95) }))];
    const lower = [...fc.map((d, i) => ({ x: xMap(hist.length + i), y: yMap(d.lo95) })).reverse(), { x: splitX, y: yMap(lastHist.idr) }];
    svg.appendChild(el('polygon', {
      points: buildPolyline([...upper, ...lower]),
      fill: 'rgba(59, 130, 246, 0.11)'
    }));
  }

  if (show80) {
    const upper = [{ x: splitX, y: yMap(lastHist.idr) }, ...fc.map((d, i) => ({ x: xMap(hist.length + i), y: yMap(d.hi80) }))];
    const lower = [...fc.map((d, i) => ({ x: xMap(hist.length + i), y: yMap(d.lo80) })).reverse(), { x: splitX, y: yMap(lastHist.idr) }];
    svg.appendChild(el('polygon', {
      points: buildPolyline([...upper, ...lower]),
      fill: 'rgba(59, 130, 246, 0.24)'
    }));
  }

  // Historical line (crisp white)
  const histPts = hist.map((d, i) => ({ x: xMap(i), y: yMap(d.idr) }));
  svg.appendChild(el('polyline', {
    points: buildPolyline(histPts),
    fill: 'none', stroke: C_INK, 'stroke-width': 1.8, 'stroke-linejoin': 'round'
  }));

  // Forecast dashed vivid blue line
  const fcPts = [{ x: splitX, y: yMap(lastHist.idr) }, ...fc.map((d, i) => ({ x: xMap(hist.length + i), y: yMap(d.point) }))];
  svg.appendChild(el('polyline', {
    points: buildPolyline(fcPts),
    fill: 'none', stroke: C_BLUE, 'stroke-width': 2.0, 'stroke-dasharray': '6 4', 'stroke-linejoin': 'round'
  }));

  const endFc = fc[fc.length - 1];
  const endX = xMap(combinedLen - 1);
  svg.appendChild(el('circle', { cx: splitX, cy: yMap(lastHist.idr), r: 3.6, fill: C_INK, stroke: '#07080a', 'stroke-width': 1.4 }));
  svg.appendChild(el('circle', { cx: endX, cy: yMap(endFc.point), r: 4.0, fill: C_BLUE, stroke: '#07080a', 'stroke-width': 1.4 }));

  svg.appendChild(el('text', {
    x: endX + 10, y: yMap(endFc.point) + 3.5, fill: C_BLUE, 'font-size': 10, 'font-family': MONO, 'font-weight': 600
  }, `H+30 ${fmtNum(endFc.point, 0, lang)}`));

  if (show95) {
    svg.appendChild(el('text', {
      x: endX + 10, y: yMap(endFc.hi95) + 3.5, fill: C_AXIS, 'font-size': 9.2, 'font-family': MONO
    }, `95% ${fmtNum(endFc.hi95, 0, lang)}`));
    svg.appendChild(el('text', {
      x: endX + 10, y: yMap(endFc.lo95) + 3.5, fill: C_AXIS, 'font-size': 9.2, 'font-family': MONO
    }, `95% ${fmtNum(endFc.lo95, 0, lang)}`));
  }

  if (selectedH && selectedH >= 1 && selectedH <= fc.length) {
    const fSel = fc[selectedH - 1];
    svg.appendChild(el('circle', {
      cx: xMap(hist.length + selectedH - 1), cy: yMap(fSel.point), r: 8,
      fill: 'none', stroke: C_INK, 'stroke-width': 1.4
    }));
  }

  const allDates = [...hist.map((d) => d.date), ...fc.map((d) => d.date)];
  for (let tIdx = 0; tIdx < 6; tIdx++) {
    const i = Math.round((tIdx / 5) * (combinedLen - 1));
    svg.appendChild(el('text', {
      x: xMap(i), y: h - 10, 'text-anchor': 'middle',
      fill: C_AXIS, 'font-size': 10, 'font-family': MONO
    }, fmtDateShort(allDates[i], lang)));
  }

  svg.appendChild(el('line', {
    x1: padL, x2: w - padR, y1: padT + plotH, y2: padT + plotH,
    stroke: 'rgba(255,255,255,0.08)', 'stroke-width': 1
  }));

  attachHoverOverlay(svg, {
    padL, padT, plotW, plotH, count: combinedLen,
    onMove(idx, evt) {
      if (idx < hist.length) {
        const d = hist[idx];
        onHover?.({
          evt,
          title: `${t('ttObs', lang)} #${d.obs}`,
          badge: fmtDateShort(d.date, lang, true),
          rows: [
            [t('ttActual', lang), fmtIDR(d.idr, 2, lang)],
            [t('ttDiff', lang), d.diff === null ? '—' : fmtSigned(d.diff, 2, lang)]
          ]
        });
        return { x: xMap(idx), y: yMap(d.idr), color: C_INK };
      }
      const f = fc[idx - hist.length];
      if (!f) return null;
      onHover?.({
        evt,
        title: `H+${f.h}`,
        badge: fmtDateShort(f.date, lang, true),
        rows: [
          [t('ttForecast', lang), fmtIDR(f.point, 2, lang)],
          [t('ttBand80', lang), `${fmtNum(f.lo80, 0, lang)}–${fmtNum(f.hi80, 0, lang)}`],
          [t('ttBand95', lang), `${fmtNum(f.lo95, 0, lang)}–${fmtNum(f.hi95, 0, lang)}`]
        ],
        hint: t('ttClickHint', lang)
      });
      return { x: xMap(idx), y: yMap(f.point), color: C_BLUE };
    },
    onLeave,
    onClick(idx) {
      if (idx >= hist.length) {
        const f = fc[idx - hist.length];
        if (f) onSelectH?.(f.h);
      }
    }
  });

  container.replaceChildren(svg);
}

/* ============================================================================
   4. Horizontal Distribution Strip (Box + Mean Diamond, Table 3.1)
   ============================================================================ */
export function renderDistributionStrip(container, { lang = 'id' }) {
  const { min, q1, median, mean, q3, max } = DESCRIPTIVE_STATS;
  const w = 560;
  const h = 72;
  const padL = 8;
  const padR = 8;
  const plotW = w - padL - padR;
  const cy = 32;

  const xMap = (v) => padL + ((v - min) / (max - min)) * plotW;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': t('descTitle', lang) });

  svg.appendChild(el('line', {
    x1: xMap(min), x2: xMap(max), y1: cy, y2: cy,
    stroke: 'rgba(245, 247, 250, 0.35)', 'stroke-width': 1.4
  }));

  [min, max].forEach((v) => {
    svg.appendChild(el('line', {
      x1: xMap(v), x2: xMap(v), y1: cy - 8, y2: cy + 8,
      stroke: 'rgba(245, 247, 250, 0.5)', 'stroke-width': 1.4
    }));
  });

  svg.appendChild(el('rect', {
    x: xMap(q1), y: cy - 11, width: Math.max(4, xMap(q3) - xMap(q1)), height: 22,
    rx: 3, fill: 'rgba(59, 130, 246, 0.16)', stroke: C_BLUE, 'stroke-width': 1.25
  }));

  svg.appendChild(el('line', {
    x1: xMap(median), x2: xMap(median), y1: cy - 13, y2: cy + 13,
    stroke: C_INK, 'stroke-width': 2
  }));

  const mx = xMap(mean);
  svg.appendChild(el('polygon', {
    points: `${mx},${cy - 6.5} ${mx + 5.5},${cy} ${mx},${cy + 6.5} ${mx - 5.5},${cy}`,
    fill: C_CRIT, stroke: '#07080a', 'stroke-width': 1
  }));

  [
    { x: xMap(min), y: 60, text: `${fmtNum(min, 0, lang)}`, align: 'start', col: C_AXIS },
    { x: xMap(median), y: 11, text: `${t('distMedian', lang)} ${fmtNum(median, 0, lang)}`, align: 'middle', col: C_INK },
    { x: xMap(mean) + 14, y: 60, text: `${t('distMean', lang)} ${fmtNum(mean, 0, lang)}`, align: 'middle', col: C_CRIT_INK },
    { x: xMap(max), y: 60, text: `${fmtNum(max, 0, lang)}`, align: 'end', col: C_AXIS }
  ].forEach((lb) => {
    svg.appendChild(el('text', {
      x: lb.x, y: lb.y, 'text-anchor': lb.align,
      fill: lb.col, 'font-size': 9.8, 'font-family': MONO, 'font-weight': 500
    }, lb.text));
  });

  container.replaceChildren(svg);
}

/* ============================================================================
   5. Stationarity Chart (Level Y_t vs First Difference ΔY_t)
   ============================================================================ */
export function renderStationarityChart(container, { mode = 'level', lang = 'id', onHover, onLeave }) {
  const isDiff = mode === 'diff1';
  const data = isDiff ? DAILY_SERIES.filter((d) => d.diff !== null) : DAILY_SERIES;
  const vals = data.map((d) => (isDiff ? d.diff : d.idr));

  const w = 560;
  const h = 235;
  const padL = 50;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const rawMin = Math.min(...vals);
  const rawMax = Math.max(...vals);
  const pad = (rawMax - rawMin) * 0.08;
  const yMin = rawMin - pad;
  const yMax = rawMax + pad;

  const xMap = (i) => padL + (i / (data.length - 1)) * plotW;
  const yMap = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': t('statTitle', lang) });

  niceTicks(yMin, yMax, 5).forEach((tv) => {
    const ty = yMap(tv);
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: ty, y2: ty,
      stroke: C_GRID, 'stroke-width': 1
    }));
    svg.appendChild(el('text', {
      x: padL - 7, y: ty + 3.5, 'text-anchor': 'end',
      fill: C_AXIS, 'font-size': 9.8, 'font-family': MONO
    }, isDiff ? fmtNum(tv, 0, lang) : `${(tv / 1000).toFixed(1)}k`));
  });

  if (isDiff) {
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: yMap(0), y2: yMap(0),
      stroke: 'rgba(245, 247, 250, 0.34)', 'stroke-width': 1, 'stroke-dasharray': '4 3'
    }));
  }

  const pts = data.map((d, i) => ({ x: xMap(i), y: yMap(isDiff ? d.diff : d.idr) }));
  svg.appendChild(el('polyline', {
    points: buildPolyline(pts),
    fill: 'none',
    stroke: isDiff ? C_SAFE : C_INK,
    'stroke-width': isDiff ? 1.25 : 1.7,
    'stroke-linejoin': 'round'
  }));

  for (let tIdx = 0; tIdx < 5; tIdx++) {
    const i = Math.round((tIdx / 4) * (data.length - 1));
    svg.appendChild(el('text', {
      x: xMap(i), y: h - 9, 'text-anchor': 'middle',
      fill: C_AXIS, 'font-size': 9.8, 'font-family': MONO
    }, fmtDateShort(data[i].date, lang)));
  }

  attachHoverOverlay(svg, {
    padL, padT, plotW, plotH, count: data.length,
    onMove(idx, evt) {
      const d = data[idx];
      if (!d) return null;
      onHover?.({
        evt,
        title: `${t('ttObs', lang)} #${d.obs}`,
        badge: fmtDateShort(d.date, lang, true),
        rows: [[isDiff ? 'ΔYₜ' : 'Yₜ', isDiff ? fmtSigned(d.diff, 2, lang) : fmtIDR(d.idr, 2, lang)]]
      });
      return { x: pts[idx].x, y: pts[idx].y, color: isDiff ? C_SAFE : C_BLUE };
    },
    onLeave
  });

  container.replaceChildren(svg);
}

/* ============================================================================
   6. ACF & PACF Stem Correlogram (idrd1, Lags 1..21)
   ============================================================================ */
export function renderCorrelogramChart(container, { mode = 'acf', lang = 'id', onHover, onLeave }) {
  const isPacf = mode === 'pacf';
  const data = ACF_PACF;
  const bound = ACF_SIG_BOUND;

  const w = 560;
  const h = 235;
  const padL = 44;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const yMin = -0.4;
  const yMax = 0.4;
  const slotW = plotW / data.length;
  const xMap = (i) => padL + slotW * i + slotW / 2;
  const yMap = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;
  const y0 = yMap(0);

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': t('corrTitle', lang) });

  [-0.4, -0.2, 0, 0.2, 0.4].forEach((tv) => {
    const ty = yMap(tv);
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: ty, y2: ty,
      stroke: tv === 0 ? 'rgba(255,255,255,0.22)' : C_GRID, 'stroke-width': 1
    }));
    svg.appendChild(el('text', {
      x: padL - 7, y: ty + 3.5, 'text-anchor': 'end',
      fill: C_AXIS, 'font-size': 9.8, 'font-family': MONO
    }, fmtNum(tv, 1, lang)));
  });

  svg.appendChild(el('rect', {
    x: padL, y: yMap(bound), width: plotW, height: yMap(-bound) - yMap(bound),
    fill: 'rgba(255, 255, 255, 0.03)'
  }));
  [bound, -bound].forEach((b) => {
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: yMap(b), y2: yMap(b),
      stroke: 'rgba(245, 247, 250, 0.34)', 'stroke-width': 1, 'stroke-dasharray': '4 3'
    }));
  });

  data.forEach((d, i) => {
    const val = isPacf ? d.pacf : d.acf;
    const isSig = Math.abs(val) > bound;
    const cx = xMap(i);
    const cy = yMap(val);
    const col = isSig ? C_CRIT : 'rgba(96, 165, 250, 0.68)';

    svg.appendChild(el('line', {
      x1: cx, x2: cx, y1: y0, y2: cy,
      stroke: col, 'stroke-width': 2.2
    }));
    svg.appendChild(el('circle', {
      cx, cy, r: isSig ? 3.8 : 2.6, fill: col
    }));

    if (d.lag === 1 || d.lag % 5 === 0 || d.lag === 21) {
      svg.appendChild(el('text', {
        x: cx, y: h - 9, 'text-anchor': 'middle',
        fill: C_AXIS, 'font-size': 9.8, 'font-family': MONO
      }, String(d.lag)));
    }
  });

  attachHoverOverlay(svg, {
    padL, padT, plotW, plotH, count: data.length,
    onMove(idx, evt) {
      const d = data[idx];
      if (!d) return null;
      const val = isPacf ? d.pacf : d.acf;
      const isSig = Math.abs(val) > bound;
      onHover?.({
        evt,
        title: `${isPacf ? 'PACF' : 'ACF'} · ${t('ttLag', lang)} ${d.lag}`,
        rows: [
          [isPacf ? 'PACF' : 'ACF', fmtSigned(val, 4, lang)],
          [t('ttThreshold', lang), `±${fmtNum(bound, 4, lang)}`]
        ]
      });
      return { x: xMap(idx), y: yMap(val), color: isSig ? C_CRIT : C_BLUE };
    },
    onLeave
  });

  container.replaceChildren(svg);
}

/* ============================================================================
   7. Residual Normal QQ-Plot (Paper p. 13)
   ============================================================================ */
export function renderQQPlot(container, { lang = 'id', onHover, onLeave }) {
  const pts = QQ_POINTS;
  const { cl, ucl, lcl } = computeSpcLimits(2.0);

  const w = 480;
  const h = 300;
  const padL = 48;
  const padR = 14;
  const padT = 16;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const xMin = Math.min(...pts.map((p) => p.theoretical)) - 0.25;
  const xMax = Math.max(...pts.map((p) => p.theoretical)) + 0.25;
  const yMin = Math.min(...pts.map((p) => p.sample)) - 14;
  const yMax = Math.max(...pts.map((p) => p.sample)) + 14;

  const xMap = (v) => padL + ((v - xMin) / (xMax - xMin)) * plotW;
  const yMap = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': t('qqTitle', lang) });

  niceTicks(yMin, yMax, 5).forEach((tv) => {
    const ty = yMap(tv);
    svg.appendChild(el('line', {
      x1: padL, x2: w - padR, y1: ty, y2: ty,
      stroke: C_GRID, 'stroke-width': 1
    }));
    svg.appendChild(el('text', {
      x: padL - 7, y: ty + 3.5, 'text-anchor': 'end',
      fill: C_AXIS, 'font-size': 9.8, 'font-family': MONO
    }, fmtNum(tv, 0, lang)));
  });

  [-2, -1, 0, 1, 2].forEach((xv) => {
    svg.appendChild(el('text', {
      x: xMap(xv), y: h - 18, 'text-anchor': 'middle',
      fill: C_AXIS, 'font-size': 9.8, 'font-family': MONO
    }, String(xv)));
  });

  svg.appendChild(el('text', {
    x: padL + plotW / 2, y: h - 4, 'text-anchor': 'middle',
    fill: C_MUTED, 'font-size': 10, 'font-family': MONO
  }, t('qqXAxis', lang)));

  const lineY1 = QQ_LINE.intercept + QQ_LINE.slope * xMin;
  const lineY2 = QQ_LINE.intercept + QQ_LINE.slope * xMax;
  svg.appendChild(el('line', {
    x1: xMap(xMin), y1: yMap(lineY1), x2: xMap(xMax), y2: yMap(lineY2),
    stroke: C_CRIT, 'stroke-width': 1.3, opacity: 0.85
  }));

  pts.forEach((p) => {
    const isOut = p.sample > ucl || p.sample < lcl;
    const dot = el('circle', {
      cx: xMap(p.theoretical), cy: yMap(p.sample),
      r: isOut ? 3.8 : 2.3,
      fill: isOut ? (p.sample > cl ? C_CRIT : C_SAFE) : 'rgba(96, 165, 250, 0.72)',
      stroke: isOut ? '#07080a' : 'none', 'stroke-width': 1,
      style: 'cursor: crosshair;'
    });
    dot.addEventListener('pointermove', (evt) => {
      onHover?.({
        evt,
        title: `${t('ttObs', lang)} #${p.obs}`,
        badge: fmtDateShort(p.date, lang, true),
        rows: [
          [t('ttTheo', lang), fmtSigned(p.theoretical, 3, lang)],
          [t('ttSample', lang), fmtSigned(p.sample, 2, lang)]
        ]
      });
    });
    dot.addEventListener('pointerleave', () => onLeave?.());
    svg.appendChild(dot);
  });

  container.replaceChildren(svg);
}
