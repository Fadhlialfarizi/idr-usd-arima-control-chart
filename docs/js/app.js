/**
 * IDR/USD ARIMA–SPC — Obsidian Cockpit Controller
 * Synchronizes hero stage (Residual I-Chart / Raw Level), borderless KPIs,
 * right-hand Focus Inspector + Z-score hairline scrub track + OOC queue +
 * 3-bar control mix + 3-dash sensitivity controls, bottom dock, sub-views
 * 2–4, bilingual ID/EN switching, and keyboard shortcuts.
 */

import {
  DAILY_SERIES,
  DESCRIPTIVE_STATS,
  DIAGNOSTICS,
  FORECAST_30D,
  MODEL_SUMMARY,
  PAPER_META,
  PARAMETERS,
  POLICY_IMPLICATIONS,
  RESEARCH_ROADMAP,
  STATIONARITY,
  computeSpcLimits,
  filterSeriesByPhase,
  findThresholdCrossing,
  fmtDateShort,
  fmtIDR,
  fmtNum,
  fmtSigned,
  getOocSignals,
  twoSidedTailPct
} from './paper-data.js?v=2.5';
import {
  renderCorrelogramChart,
  renderDistributionStrip,
  renderForecastChart,
  renderNaiveComparisonChart,
  renderQQPlot,
  renderResidualIChart,
  renderStationarityChart
} from './charts.js?v=2.5';
import { applyStaticTranslations, getSavedLanguage, setSavedLanguage, t } from './i18n.js?v=2.5';

const VIEWS = ['spc', 'forecast', 'diagnostics', 'paper'];
const K_PRESETS = [1.5, 2.0, 3.0];

const state = {
  view: 'spc',
  lang: getSavedLanguage(),
  k: 2.0,
  phase: 'all',
  heroMode: 'residual', // 'residual' | 'naive'
  selectedObs: 146,
  fcZoom: 'full',
  showCi80: true,
  showCi95: true,
  selectedH: 30,
  statMode: 'level',
  corrMode: 'acf',
  diagTab: 'model',
  paperRightTab: 'refs',
  refQuery: ''
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function announce(msg) {
  const el = $('#sr-announcer');
  if (!el) return;
  el.textContent = '';
  requestAnimationFrame(() => { el.textContent = msg; });
}

/* ---------- Floating Hover Tooltip ---------- */
const tooltip = $('#chart-tooltip');
function showTooltip({ evt, title, badge, rows = [], hint = null }) {
  if (!tooltip || !evt) return;
  tooltip.innerHTML = `
    <div class="tt-head">
      <span>${esc(title)}</span>
      ${badge ? `<span style="color:rgba(245,247,250,0.48);font-weight:400;">${esc(badge)}</span>` : ''}
    </div>
    ${rows.map(([k, v]) => `<div class="tt-row"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('')}
    ${hint ? `<div class="tt-hint">${esc(hint)}</div>` : ''}
  `;
  tooltip.classList.add('is-visible');
  tooltip.setAttribute('aria-hidden', 'false');

  const pad = 14;
  const rect = tooltip.getBoundingClientRect();
  let x = evt.clientX + pad;
  let y = evt.clientY - rect.height / 2;
  if (x + rect.width > window.innerWidth - 10) x = evt.clientX - rect.width - pad;
  if (y < 10) y = 10;
  if (y + rect.height > window.innerHeight - 10) y = window.innerHeight - rect.height - 10;
  tooltip.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
}

function hideTooltip() {
  if (!tooltip) return;
  tooltip.classList.remove('is-visible');
  tooltip.setAttribute('aria-hidden', 'true');
}

async function copyText(text, okMsg) {
  const fb = $('#paper-feedback');
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
    else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    if (fb) fb.textContent = okMsg;
  } catch (_) {
    if (fb) fb.textContent = t('toastFail', state.lang);
  }
  setTimeout(() => { if (fb) fb.textContent = ''; }, 2600);
}

/* ---------- Sync All k·σ Controls (Hero CTA, 3-Dash, Dock Stepper & Slider) ---------- */
function syncKControls() {
  const { lang, k } = state;
  const oocAll = getOocSignals(DAILY_SERIES, k, 'all');
  const isSafe = oocAll.length === 0;
  const kStr = `±${fmtNum(k, 1, lang)}σ`;

  // Dock
  $('#dock-k-text').textContent = kStr;
  $('#dock-k-toggle').classList.toggle('is-safe', isSafe);
  $('#dock-k-slider').value = String(k.toFixed(1));
  $('#dock-slider-label').textContent = kStr;
  $('#mobile-brand-dot')?.classList.toggle('is-safe', isSafe);

  // Right panel 3-dash segments
  $('#dash-k-val').textContent = kStr;
  $$('[data-dash-k]').forEach((btn) => {
    const val = parseFloat(btn.dataset.dashK);
    const active = Math.abs(val - k) < 1e-6;
    btn.classList.toggle('active', active);
    btn.classList.toggle('crit', active && !isSafe);
    btn.classList.toggle('safe', active && isSafe);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  // Hero white CTA
  const isAt3 = Math.abs(k - 3.0) < 1e-6;
  $('#hero-cta-text').textContent = isAt3 ? t('ctaReset2s', lang) : t('ctaSim3s', lang);
}

/* ============================================================================
   VIEW 1: OPEN OBSIDIAN COCKPIT (SPC MONITOR)
   ============================================================================ */
function renderViewSpc() {
  const { lang, k, phase, heroMode } = state;
  const filtered = filterSeriesByPhase(DAILY_SERIES, phase);
  const { cl, ucl, lcl } = computeSpcLimits(k);
  const ooc = getOocSignals(DAILY_SERIES, k, phase);
  const oocAll = getOocSignals(DAILY_SERIES, k, 'all');
  const isSafeAll = oocAll.length === 0;
  const alphaPct = twoSidedTailPct(k);
  const expAll = (alphaPct / 100) * DAILY_SERIES.length;
  const expWin = (alphaPct / 100) * filtered.length;

  if (!filtered.some((d) => d.obs === state.selectedObs)) {
    state.selectedObs = ooc.length > 0 ? ooc[ooc.length - 1].obs : filtered[filtered.length - 1].obs;
  }

  // Right-hand Focus Inspector & Queue updated synchronously
  const selItem = DAILY_SERIES.find((item) => item.obs === state.selectedObs) || DAILY_SERIES[145];
  if (!selItem) return;

  syncKControls();

  // Borderless Hero KPIs (3 crisp stats)
  const last = DAILY_SERIES[DAILY_SERIES.length - 1];
  $('#kpi-spot').innerHTML = `${esc(fmtNum(Math.round(last.idr), 0, lang))}<span>Rp</span>`;
  $('#kpi-drift').innerHTML = `${esc(fmtSigned(7.70, 2, lang))}<span>/${lang === 'en' ? 'day' : 'hari'}</span>`;

  const oocEl = $('#kpi-ooc-val');
  oocEl.innerHTML = `${oocAll.length}<span>/ ${DAILY_SERIES.length}</span>`;
  oocEl.className = `hkpi-val tabular ${isSafeAll ? 'safe-text' : 'crit-text'}`;
  $('#kpi-ooc-label').textContent = t('kpiOocLabelDyn', lang, { k: fmtNum(k, 1, lang) });

  // Hero mode tabs
  $$('[data-hero-mode]').forEach((btn) => {
    const active = btn.dataset.heroMode === heroMode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  // Hero chart stage (residual vs raw level proof)
  const chartMount = $('#hero-chart-mount');
  const legend = $('#hero-chart-legend');
  const icon = $('#hero-alert-icon');

  if (heroMode === 'naive') {
    const naiveCount = renderNaiveComparisonChart(chartMount, { k, lang, onHover: showTooltip, onLeave: hideTooltip });
    $('#hero-subtitle').textContent = t('heroSubtitleNaive', lang);
    legend.innerHTML = `
      <span class="leg-item"><i class="leg-line" style="background:#f5f7fa;"></i><span>${esc(t('naiveLegendLine', lang))}</span></span>
      <span class="leg-item"><i class="leg-dot leg-dot--diamond" style="background:#ef4444;"></i><span>${esc(t('naiveLegendOoc', lang))}</span></span>
      <span class="leg-item"><i class="leg-line leg-line--dashed"></i><span>±${esc(fmtNum(k, 1, lang))}σ</span></span>
    `;
    icon.setAttribute('class', 'callout-icon crit');
    $('#hero-callout-title').textContent = t('calloutNaiveTitle', lang, { n: naiveCount });
    $('#hero-callout-sub').textContent = t('calloutNaiveSub', lang);
  } else {
    renderResidualIChart(chartMount, {
      k, phase, selectedObs: state.selectedObs, lang,
      onSelect: (obs) => {
        state.selectedObs = obs;
        renderViewSpc();
        announce(`${t('ttObs', lang)} #${obs}`);
      },
      onHover: showTooltip,
      onLeave: hideTooltip
    });

    if (Math.abs(k - 2.0) < 1e-6) $('#hero-subtitle').textContent = t('heroSubtitle2s', lang);
    else if (Math.abs(k - 3.0) < 1e-6) $('#hero-subtitle').textContent = t('heroSubtitle3s', lang);
    else $('#hero-subtitle').textContent = t('heroSubtitleDyn', lang, { k: fmtNum(k, 1, lang) });

    const limCls = ooc.length === 0 ? 'leg-line--dashed-safe' : 'leg-line--dashed';
    legend.innerHTML = `
      <span class="leg-item"><i class="leg-dot" style="background:#60a5fa;"></i><span>${esc(t('ichartLegendIn', lang))}</span></span>
      <span class="leg-item"><i class="leg-dot" style="background:#ef4444;"></i><span>${esc(t('ichartLegendDep', lang))}</span></span>
      <span class="leg-item"><i class="leg-dot" style="background:#4ade80;"></i><span>${esc(t('ichartLegendApp', lang))}</span></span>
      <span class="leg-item"><i class="leg-line ${limCls}"></i><span>±${esc(fmtNum(k, 1, lang))}σ</span></span>
    `;

    icon.setAttribute('class', `callout-icon ${isSafeAll ? 'safe' : 'crit'}`);
    if (isSafeAll) {
      $('#hero-callout-title').textContent = t('calloutSafeTitle', lang, { k: fmtNum(k, 1, lang) });
      $('#hero-callout-sub').textContent = t('calloutSafeSub', lang, { alpha: fmtNum(alphaPct, 2, lang) });
    } else {
      $('#hero-callout-title').textContent = t('calloutOocTitle', lang, { count: oocAll.length, k: fmtNum(k, 1, lang) });
      $('#hero-callout-sub').textContent = t('calloutOocSub', lang, {
        ucl: fmtSigned(ucl, 1, lang),
        lcl: fmtSigned(lcl, 1, lang)
      });
    }
  }

  // Right Panel: Focus Inspector + Z-Score Hairline Scrub Track
  const d = DAILY_SERIES.find((item) => item.obs === state.selectedObs) || DAILY_SERIES[145];
  const isOoc = d.residual > ucl || d.residual < lcl;
  const isDep = d.residual > cl;
  const tone = !isOoc ? 'blue' : isDep ? 'crit' : 'safe';

  $('#focus-meta-right').textContent = `${t('inspObsPrefix', lang)} ${d.obs} / ${DAILY_SERIES.length}`;
  const box = $('#focus-obs-box');
  box.textContent = `#${d.obs}`;
  box.className = `focus-iso-box mono ${tone}`;

  $('#focus-title').textContent = !isOoc ? t('inspStatusIn', lang) : isDep ? t('inspStatusDep', lang) : t('inspStatusApp', lang);
  $('#focus-sub').textContent = `${fmtIDR(d.idr, 2, lang)} · ${d.diff === null ? '—' : fmtSigned(d.diff, 2, lang)}`;
  $('#focus-date-line').textContent = fmtDateShort(d.date, lang, true);

  const zEl = $('#focus-z-val');
  zEl.textContent = `${fmtSigned(d.z, 2, lang)}σ`;
  zEl.className = `focus-z tabular ${tone}`;

  // Z-Score hairline track mapped on [-3.2, +3.2]
  const zMin = -3.2;
  const zMax = 3.2;
  const pctOf = (z) => Math.max(0, Math.min(100, ((z - zMin) / (zMax - zMin)) * 100));
  const lclPct = pctOf(-k);
  const uclPct = pctOf(k);
  const dotPct = pctOf(d.z);
  const midPct = 50;

  $('#focus-track-lcl').style.left = `${lclPct}%`;
  $('#focus-track-ucl').style.left = `${uclPct}%`;
  $('#focus-track-lcl').classList.toggle('is-safe', ooc.length === 0);
  $('#focus-track-ucl').classList.toggle('is-safe', ooc.length === 0);
  $('#focus-track-lcl-lbl').textContent = `LCL −${fmtNum(k, 1, lang)}`;
  $('#focus-track-ucl-lbl').textContent = `UCL +${fmtNum(k, 1, lang)}`;

  const fill = $('#focus-track-fill');
  fill.style.left = `${Math.min(midPct, dotPct)}%`;
  fill.style.width = `${Math.abs(dotPct - midPct)}%`;
  fill.style.background = tone === 'crit' ? 'var(--crit)' : tone === 'safe' ? 'var(--safe-bright)' : 'var(--blue-bright)';

  const dot = $('#focus-track-dot');
  dot.style.left = `${dotPct}%`;
  dot.className = `track-dot ${tone}`;

  $('#focus-mini-metrics').innerHTML = `
    <div class="fmm-item"><span>${esc(t('inspActual', lang))}</span><strong class="mono">${esc(fmtNum(d.idr, 0, lang))}</strong></div>
    <div class="fmm-item"><span>${esc(t('inspFitted', lang))}</span><strong class="mono">${esc(fmtNum(d.fitted, 0, lang))}</strong></div>
    <div class="fmm-item"><span>${esc(t('inspDiff', lang))}</span><strong class="mono">${d.diff === null ? '—' : esc(fmtSigned(d.diff, 2, lang))}</strong></div>
  `;

  // Phase tabs & prev/next buttons
  $$('[data-phase]').forEach((btn) => {
    const active = btn.dataset.phase === phase;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  $('#btn-prev-ooc').disabled = ooc.length === 0;
  $('#btn-next-ooc').disabled = ooc.length === 0;

  // Borderless OOC Signal Queue
  $('#queue-title').textContent = t('queueTitle', lang, { count: ooc.length, k: fmtNum(k, 1, lang) });
  const queueEl = $('#signal-queue');
  if (ooc.length === 0) {
    queueEl.innerHTML = `<div class="queue-empty">${esc(t('queueEmpty', lang, { k: fmtNum(k, 1, lang) }))}</div>`;
  } else {
    queueEl.innerHTML = ooc.map((item) => {
      const active = item.obs === state.selectedObs;
      const isItemDep = item.direction === 'depreciation';
      const cls = isItemDep ? 'crit' : 'safe';
      return `
        <button type="button" class="queue-row${active ? ' active' : ''}" data-queue-obs="${item.obs}" role="listitem">
          <span class="q-obs mono">#${item.obs}</span>
          <span class="q-badge ${cls}">${isItemDep ? '↑' : '↓'}</span>
          <span class="q-info">
            <span class="q-date">${esc(fmtDateShort(item.date, lang))}</span>
            <span class="q-rate mono">${esc(fmtNum(item.idr, 0, lang))}</span>
          </span>
          <span class="q-val ${cls} mono">${esc(fmtSigned(item.residual, 1, lang))}</span>
        </button>
      `;
    }).join('');

    queueEl.querySelectorAll('[data-queue-obs]').forEach((row) => {
      row.addEventListener('click', () => {
        state.selectedObs = Number(row.dataset.queueObs);
        renderViewSpc();
        announce(`${t('ttObs', lang)} #${state.selectedObs}`);
      });
    });
  }

  // Bottom Control Composition Bars (Dalam Batas / Apresiasi / Depresiasi)
  const totalN = filtered.length;
  const appN = ooc.filter((item) => item.direction === 'appreciation').length;
  const depN = ooc.filter((item) => item.direction === 'depreciation').length;
  const inN = Math.max(0, totalN - appN - depN);
  const pIn = (inN / totalN) * 100;
  const pApp = (appN / totalN) * 100;
  const pDep = (depN / totalN) * 100;

  $('#mix-alpha-meta').textContent = `α = ${fmtNum(alphaPct, 2, lang)}%`;
  $('#mix-stacked-wrap').innerHTML = `
    <div class="mix-stacked-bar" aria-hidden="true">
      <span class="mix-seg" style="width:${pIn}%;background:#3b82f6;"></span>
      <span class="mix-seg" style="width:${pApp}%;background:#22c55e;"></span>
      <span class="mix-seg" style="width:${pDep}%;background:#ef4444;"></span>
    </div>
  `;
  $('#mix-inline-stats').innerHTML = `
    <span class="mis-item"><i class="mix-dot" style="background:#3b82f6;"></i><strong>${inN}</strong> ${esc(t('mixInControl', lang))}</span>
    <span class="mis-item"><i class="mix-dot" style="background:#4ade80;"></i><strong>${appN}</strong> ${esc(t('mixApp', lang))}</span>
    <span class="mis-item"><i class="mix-dot is-crit" style="background:#ef4444;"></i><strong>${depN}</strong> ${esc(t('mixDep', lang))}</span>
  `;
}

function stepOoc(delta) {
  const ooc = getOocSignals(DAILY_SERIES, state.k, state.phase);
  if (ooc.length === 0) return;
  const idx = ooc.findIndex((d) => d.obs === state.selectedObs);
  const nextIdx = idx === -1 ? 0 : (idx + delta + ooc.length) % ooc.length;
  state.selectedObs = ooc[nextIdx].obs;
  renderViewSpc();
  announce(`${t('ttObs', state.lang)} #${state.selectedObs}`);
}

/* ============================================================================
   VIEW 2: 30-DAY FORECAST (OPEN EDITORIAL)
   ============================================================================ */
function renderViewForecast() {
  const { lang, fcZoom, showCi80, showCi95, selectedH } = state;

  $$('[data-fc-zoom]').forEach((btn) => {
    const active = btn.dataset.fcZoom === fcZoom;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  $('#chk-ci80').checked = showCi80;
  $('#chk-ci95').checked = showCi95;

  const last = DAILY_SERIES[DAILY_SERIES.length - 1];
  const f1 = FORECAST_30D[0];
  const f30 = FORECAST_30D[29];
  const cross = findThresholdCrossing(18000);

  $('#fc-stats-strip').innerHTML = `
    <div class="stat-box"><span>${esc(t('fcStatLast', lang))}</span><strong class="mono">${esc(fmtIDR(last.idr, 2, lang))}</strong><small>${esc(t('fcStatLastSub', lang))}</small></div>
    <div class="stat-box"><span>${esc(t('fcStatDay1', lang))}</span><strong class="mono">${esc(fmtIDR(f1.point, 2, lang))}</strong><small>${esc(t('fcStatDay1Sub', lang))}</small></div>
    <div class="stat-box"><span>${esc(t('fcStatDay30', lang))}</span><strong class="mono blue">${esc(fmtIDR(f30.point, 2, lang))}</strong><small>${esc(t('fcStatDay30Sub', lang))}</small></div>
    <div class="stat-box"><span>${esc(t('fcStatCross', lang))}</span><strong class="mono crit">${cross ? esc(t('fcStatCrossVal', lang, { h: cross.h })) : '—'}</strong><small>${cross ? esc(t('fcStatCrossSub', lang, { date: fmtDateShort(cross.date, lang) })) : ''}</small></div>
  `;

  renderForecastChart($('#chart-forecast'), {
    zoom: fcZoom, show80: showCi80, show95: showCi95, selectedH, lang,
    onSelectH: (h) => { state.selectedH = h; renderViewForecast(); },
    onHover: showTooltip,
    onLeave: hideTooltip
  });

  renderDistributionStrip($('#chart-dist-strip'), { lang });

  const descRows = [
    [t('descN', lang), `${DESCRIPTIVE_STATS.n} ${t('descDaysUnit', lang)}`],
    [t('descRange', lang), fmtIDR(DESCRIPTIVE_STATS.range, 2, lang)],
    [t('descMin', lang), fmtIDR(DESCRIPTIVE_STATS.min, 2, lang)],
    [t('descMax', lang), fmtIDR(DESCRIPTIVE_STATS.max, 2, lang)],
    [t('descQ1', lang), fmtIDR(DESCRIPTIVE_STATS.q1, 2, lang)],
    [t('descQ3', lang), fmtIDR(DESCRIPTIVE_STATS.q3, 2, lang)],
    [t('descMedian', lang), fmtIDR(DESCRIPTIVE_STATS.median, 2, lang)],
    [t('descMean', lang), fmtIDR(DESCRIPTIVE_STATS.mean, 2, lang)],
    [t('descSd', lang), fmtIDR(DESCRIPTIVE_STATS.sd, 2, lang)],
    [t('descVar', lang), fmtNum(DESCRIPTIVE_STATS.variance, 2, lang)]
  ];
  $('#descriptive-grid').innerHTML = descRows.map(([k, v]) => `<div class="desc-row"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join('');

  $('#accuracy-table-panel').innerHTML = `
    <table>
      <thead><tr><th>${esc(t('accMetric', lang))}</th><th class="num">${esc(t('accValue', lang))}</th><th class="num">${esc(t('accClass', lang))}</th></tr></thead>
      <tbody>
        <tr><td class="mono">RMSE</td><td class="num">${esc(fmtNum(MODEL_SUMMARY.rmse, 4, lang))}</td><td class="num" style="color:var(--ink-muted);">${esc(t('accRmseCat', lang))}</td></tr>
        <tr><td class="mono">MAE</td><td class="num">${esc(fmtNum(MODEL_SUMMARY.mae, 4, lang))}</td><td class="num" style="color:var(--ink-muted);">${esc(t('accMaeCat', lang))}</td></tr>
        <tr><td class="mono">MAPE</td><td class="num" style="color:var(--safe-bright);font-weight:600;">${esc(fmtNum(MODEL_SUMMARY.mape, 4, lang))}%</td><td class="num" style="color:var(--safe-bright);">${esc(t('accMapeCat', lang))}</td></tr>
      </tbody>
    </table>
  `;

  $('#forecast-ledger-panel').innerHTML = `
    <table>
      <thead><tr><th>${esc(t('colHorizon', lang))}</th><th>${esc(t('colDate', lang))}</th><th class="num">${esc(t('colPoint', lang))}</th><th class="num">${esc(t('colCI95', lang))}</th></tr></thead>
      <tbody>
        ${FORECAST_30D.map((d) => `
          <tr class="is-clickable${d.h === selectedH ? ' is-selected' : ''}" data-h="${d.h}" tabindex="0">
            <td class="mono">H+${d.h}</td>
            <td class="mono">${esc(fmtDateShort(d.date, lang))}</td>
            <td class="num" style="${d.point >= 18000 ? 'color:var(--blue-bright);font-weight:600;' : ''}">${esc(fmtIDR(d.point, 2, lang))}</td>
            <td class="num" style="color:var(--ink-muted);">${esc(fmtNum(d.lo95, 0, lang))}–${esc(fmtNum(d.hi95, 0, lang))}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  $$('#forecast-ledger-panel tr[data-h]').forEach((tr) => {
    const pick = () => { state.selectedH = Number(tr.dataset.h); renderViewForecast(); };
    tr.addEventListener('click', pick);
    tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
}

/* ============================================================================
   VIEW 3: BOX–JENKINS & DIAGNOSTICS (OPEN EDITORIAL)
   ============================================================================ */
function syncDiagTab() {
  const { diagTab } = state;
  $$('[data-diag-tab]').forEach((btn) => {
    const active = btn.dataset.diagTab === diagTab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  $('#diag-pane-model')?.classList.toggle('is-active', diagTab === 'model');
  $('#diag-pane-residual')?.classList.toggle('is-active', diagTab === 'residual');
}

function renderViewDiagnostics() {
  const { lang, statMode, corrMode } = state;

  syncDiagTab();

  $$('[data-stat-mode]').forEach((btn) => {
    const active = btn.dataset.statMode === statMode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  $$('[data-corr-mode]').forEach((btn) => {
    const active = btn.dataset.corrMode === corrMode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  renderStationarityChart($('#chart-stationarity'), { mode: statMode, lang, onHover: showTooltip, onLeave: hideTooltip });
  renderCorrelogramChart($('#chart-correlogram'), { mode: corrMode, lang, onHover: showTooltip, onLeave: hideTooltip });

  $('#fit-strip-inline').innerHTML = `
    <span>AIC <strong>${esc(fmtNum(MODEL_SUMMARY.aic, 2, lang))}</strong></span>
    <span>BIC <strong>${esc(fmtNum(MODEL_SUMMARY.bic, 2, lang))}</strong></span>
    <span>RMSE <strong>${esc(fmtNum(MODEL_SUMMARY.rmse, 4, lang))}</strong></span>
    <span>MAE <strong>${esc(fmtNum(MODEL_SUMMARY.mae, 4, lang))}</strong></span>
    <span>MAPE <strong style="color:var(--safe-bright);">${esc(fmtNum(MODEL_SUMMARY.mape, 4, lang))}%</strong></span>
  `;

  $('#stat-summary-inline').innerHTML = `
    <div class="ssi-item"><span>${esc(t('statBoxCox', lang))}</span><strong>λ = ${esc(fmtNum(STATIONARITY.boxCox.lambda, 2, lang))}</strong><small>${esc(t('statBoxCoxSub', lang))}</small></div>
    <div class="ssi-item"><span>${esc(t('statAdfLvl', lang))}</span><strong class="crit">DF ${esc(fmtNum(STATIONARITY.adfLevel.statistic, 4, lang))}</strong><small>${esc(t('statAdfLvlSub', lang))}</small></div>
    <div class="ssi-item"><span>${esc(t('statAdfD1', lang))}</span><strong class="safe">DF ${esc(fmtNum(STATIONARITY.adfDiff1.statistic, 4, lang))}</strong><small>${esc(t('statAdfD1Sub', lang))}</small></div>
  `;

  $('#param-table-panel').innerHTML = `
    <table>
      <thead>
        <tr>
          <th>${esc(t('colParam', lang))}</th>
          <th class="num">${esc(t('colEst', lang))}</th>
          <th class="num">${esc(t('colSe', lang))}</th>
          <th class="num">${esc(t('colZstat', lang))}</th>
          <th class="num">${esc(t('colPval', lang))}</th>
          <th class="num">${esc(t('colSig', lang))}</th>
        </tr>
      </thead>
      <tbody>
        ${PARAMETERS.map((p) => `
          <tr>
            <td class="mono" style="font-weight:600;">${esc(p.label)}</td>
            <td class="num">${esc(fmtSigned(p.estimate, 6, lang))}</td>
            <td class="num" style="color:var(--ink-muted);">${esc(fmtNum(p.se, 6, lang))}</td>
            <td class="num">${esc(fmtSigned(p.z, 4, lang))}</td>
            <td class="num">${esc(p.pLabel)}</td>
            <td class="num"><span class="status-txt ${p.significant ? 'blue' : 'dim'}">${esc(p.stars === '***' ? t('sigVeryHigh', lang) : p.stars === '**' ? t('sigHigh', lang) : t('sigNo', lang))}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  const norm = DIAGNOSTICS.normality;
  $('#diagnostics-matrix-panel').innerHTML = `
    <table>
      <thead>
        <tr>
          <th>${esc(t('colCheck', lang))}</th>
          <th class="num">${esc(t('colStat', lang))}</th>
          <th class="num">${esc(t('colDf', lang))}</th>
          <th class="num">${esc(t('colPval', lang))}</th>
          <th class="num">${esc(t('colConclusion', lang))}</th>
        </tr>
      </thead>
      <tbody>
        <tr class="group-row"><td colspan="5">${esc(t('diagNormGroup', lang))}</td></tr>
        <tr>
          <td>${esc(norm.test)}</td>
          <td class="num">D = ${esc(fmtNum(norm.stat, 5, lang))}</td>
          <td class="num">—</td>
          <td class="num" style="color:var(--safe-bright);">${esc(fmtNum(norm.p, 4, lang))}</td>
          <td class="num"><span class="status-txt safe">${esc(t('diagConclNorm', lang))}</span></td>
        </tr>
        <tr class="group-row"><td colspan="5">${esc(t('diagWnGroup', lang))}</td></tr>
        ${DIAGNOSTICS.whiteNoise.map((r) => `
          <tr>
            <td>Box-Ljung Lag ${r.lag}</td>
            <td class="num">${esc(fmtNum(r.chi2, 4, lang))}</td>
            <td class="num">${r.df}</td>
            <td class="num" style="color:var(--safe-bright);">${esc(fmtNum(r.p, 4, lang))}</td>
            <td class="num"><span class="status-txt safe">${esc(t('diagConclWn', lang))}</span></td>
          </tr>
        `).join('')}
        <tr class="group-row"><td colspan="5">${esc(t('diagArchGroup', lang))}</td></tr>
        ${DIAGNOSTICS.homoscedasticity.map((r) => `
          <tr>
            <td>Box-Ljung e² Lag ${r.lag}</td>
            <td class="num">${esc(fmtNum(r.chi2, 4, lang))}</td>
            <td class="num">${r.df}</td>
            <td class="num" style="color:var(--safe-bright);">${esc(fmtNum(r.p, 4, lang))}</td>
            <td class="num"><span class="status-txt safe">${esc(t('diagConclArch', lang))}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  renderQQPlot($('#chart-qq'), { lang, onHover: showTooltip, onLeave: hideTooltip });
}

/* ============================================================================
   VIEW 4: PAPER & POLICY (OPEN EDITORIAL)
   ============================================================================ */
function renderViewPaper() {
  const { lang } = state;

  $('#paper-title-main').textContent = lang === 'id' ? PAPER_META.titleId : PAPER_META.titleEn;
  $('#paper-abstract').textContent = lang === 'id' ? PAPER_META.abstractId : PAPER_META.abstractEn;
  $('#paper-keywords').innerHTML = (lang === 'id' ? PAPER_META.keywordsId : PAPER_META.keywordsEn).map((k) => `<span># ${esc(k)}</span>`).join('');

  $('#policy-panel').innerHTML = POLICY_IMPLICATIONS.map((p) => `
    <article class="policy-row">
      <div class="policy-row-head">
        <h4>${esc(lang === 'id' ? p.roleId : p.roleEn)}</h4>
        <span class="status-txt blue">${esc(lang === 'id' ? p.tagId : p.tagEn)}</span>
      </div>
      <p>${esc(lang === 'id' ? p.bodyId : p.bodyEn)}</p>
    </article>
  `).join('');

  $('#roadmap-panel').innerHTML = RESEARCH_ROADMAP.map((r) => `
    <div class="roadmap-item">
      <div class="roadmap-num">${esc(r.num)}</div>
      <h4>${esc(lang === 'id' ? r.titleId : r.titleEn)}</h4>
      <p>${esc(lang === 'id' ? r.bodyId : r.bodyEn)}</p>
    </div>
  `).join('');

  $('#meta-panel').innerHTML = `
    <div class="meta-row">
      <span class="meta-key">${esc(t('metaAuthors', lang))}</span>
      <span class="meta-val">${PAPER_META.authors.map((a) => `<div><strong>${esc(a.name)}</strong> · ${esc(a.affil)}<span class="author-email">${esc(a.email)}</span></div>`).join('')}</span>
    </div>
    <div class="meta-row"><span class="meta-key">${esc(t('metaVenue', lang))}</span><span class="meta-val">${esc(PAPER_META.venue)}</span></div>
    <div class="meta-row"><span class="meta-key">${esc(t('metaPublisher', lang))}</span><span class="meta-val">${esc(PAPER_META.publisher)}</span></div>
    <div class="meta-row"><span class="meta-key">${esc(t('metaIssn', lang))}</span><span class="meta-val mono">Online ${esc(PAPER_META.issnOnline)} · Print ${esc(PAPER_META.issnPrint)}</span></div>
    <div class="meta-row"><span class="meta-key">${esc(t('metaPeriod', lang))}</span><span class="meta-val mono">${esc(PAPER_META.periodStart)} → ${esc(PAPER_META.periodEnd)} (N = ${PAPER_META.nObs})</span></div>
  `;

  $('#transparency-panel').innerHTML = PAPER_META.transparencyNotes.map((n) => `
    <div class="transp-row">
      <h4>${esc(lang === 'id' ? n.titleId : n.titleEn)}</h4>
      <p>${esc(lang === 'id' ? n.bodyId : n.bodyEn)}</p>
    </div>
  `).join('');

  syncPaperRightTab();
  renderReferences();
}

function syncPaperRightTab() {
  const { paperRightTab } = state;
  $$('[data-paper-tab]').forEach((btn) => {
    const active = btn.dataset.paperTab === paperRightTab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  $('#paper-tab-refs')?.classList.toggle('is-active', paperRightTab === 'refs');
  $('#paper-tab-transparency')?.classList.toggle('is-active', paperRightTab === 'transparency');
  const refCount = $('#ref-count');
  if (refCount) refCount.style.visibility = paperRightTab === 'refs' ? 'visible' : 'hidden';
}

function renderReferences() {
  const { lang, refQuery } = state;
  const q = refQuery.trim().toLowerCase();
  const list = q
    ? PAPER_META.references.filter((r) => r.text.toLowerCase().includes(q) || String(r.id).includes(q))
    : PAPER_META.references;

  $('#ref-count').textContent = `${list.length} / ${PAPER_META.references.length}`;
  $('#ref-list').innerHTML = list.length === 0
    ? `<li class="ref-item" style="grid-template-columns:1fr;color:var(--ink-dim);">${esc(t('refEmpty', lang))}</li>`
    : list.map((r) => `<li class="ref-item"><span class="ref-id">[${r.id}]</span><span>${esc(r.text)}</span></li>`).join('');
}

/* ============================================================================
   View Navigation, Language & Controls Wiring
   ============================================================================ */
function switchView(nextView, updateHash = true) {
  if (!VIEWS.includes(nextView)) return;
  state.view = nextView;
  hideTooltip();

  $$('[data-view]').forEach((btn) => {
    const active = btn.dataset.view === nextView;
    btn.classList.toggle('active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });

  VIEWS.forEach((v) => $(`#view-${v}`)?.classList.toggle('active', v === nextView));

  if (updateHash && window.location.hash !== `#${nextView}`) {
    history.replaceState(null, '', `#${nextView}`);
  }

  renderActiveView();
}

function renderActiveView() {
  syncKControls();
  if (state.view === 'spc') renderViewSpc();
  else if (state.view === 'forecast') renderViewForecast();
  else if (state.view === 'diagnostics') renderViewDiagnostics();
  else if (state.view === 'paper') renderViewPaper();
}

function setK(nextK) {
  const clamped = Math.max(1.5, Math.min(3.0, Math.round(nextK * 10) / 10));
  state.k = clamped;
  renderActiveView();
}

function setLanguage(lang) {
  state.lang = setSavedLanguage(lang);
  applyStaticTranslations(state.lang);
  renderActiveView();
}

function bindEvents() {
  // Bottom dock nav
  $$('[data-view]').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));

  // Language switches (both mobile bar & desktop dock)
  $$('[data-lang-btn]').forEach((btn) => btn.addEventListener('click', () => setLanguage(btn.dataset.langBtn)));

  // Quick cross-view text links
  $('#queue-goto-forecast')?.addEventListener('click', () => switchView('forecast'));
  $('#dash-goto-paper')?.addEventListener('click', () => switchView('paper'));

  // Hero mode tabs (Residual I-Chart | Raw Level)
  $$('[data-hero-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heroMode = btn.dataset.heroMode;
      renderViewSpc();
    });
  });

  // Hero primary solid white CTA
  $('#hero-primary-cta')?.addEventListener('click', () => {
    setK(Math.abs(state.k - 3.0) < 1e-6 ? 2.0 : 3.0);
  });

  // Right panel phase tabs & steppers
  $$('[data-phase]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.phase = btn.dataset.phase;
      renderViewSpc();
    });
  });
  $('#btn-prev-ooc')?.addEventListener('click', () => stepOoc(-1));
  $('#btn-next-ooc')?.addEventListener('click', () => stepOoc(1));

  // Right panel 3-dash sensitivity buttons
  $$('[data-dash-k]').forEach((btn) => {
    btn.addEventListener('click', () => setK(parseFloat(btn.dataset.dashK)));
  });

  // Bottom dock k·σ stepper, toggle & slider
  $('#dock-k-dec')?.addEventListener('click', () => {
    const idx = K_PRESETS.findIndex((p) => p >= state.k - 0.05);
    setK(idx > 0 ? K_PRESETS[idx - 1] : state.k - 0.1);
  });
  $('#dock-k-inc')?.addEventListener('click', () => {
    const next = K_PRESETS.find((p) => p > state.k + 0.05);
    setK(next !== undefined ? next : state.k + 0.1);
  });
  $('#dock-k-toggle')?.addEventListener('click', () => {
    setK(Math.abs(state.k - 2.0) < 0.05 ? 3.0 : 2.0);
  });
  $('#dock-k-slider')?.addEventListener('input', (e) => setK(parseFloat(e.target.value)));

  // View 2 controls
  $$('[data-fc-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => { state.fcZoom = btn.dataset.fcZoom; renderViewForecast(); });
  });
  $('#chk-ci80')?.addEventListener('change', (e) => { state.showCi80 = e.target.checked; renderViewForecast(); });
  $('#chk-ci95')?.addEventListener('change', (e) => { state.showCi95 = e.target.checked; renderViewForecast(); });

  // View 3 controls (sub-pane tabs + toggles)
  $$('[data-diag-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.diagTab = btn.dataset.diagTab;
      syncDiagTab();
    });
  });
  $$('[data-stat-mode]').forEach((btn) => {
    btn.addEventListener('click', () => { state.statMode = btn.dataset.statMode; renderViewDiagnostics(); });
  });
  $$('[data-corr-mode]').forEach((btn) => {
    btn.addEventListener('click', () => { state.corrMode = btn.dataset.corrMode; renderViewDiagnostics(); });
  });

  // View 4 actions, right tab toggle & reference search
  $$('[data-paper-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paperRightTab = btn.dataset.paperTab;
      syncPaperRightTab();
    });
  });
  $('#btn-copy-apa')?.addEventListener('click', () => copyText(PAPER_META.apaCitation, t('toastApa', state.lang)));
  $('#btn-copy-bib')?.addEventListener('click', () => copyText(PAPER_META.bibtex, t('toastBib', state.lang)));

  const refInput = $('#ref-search');
  refInput?.addEventListener('input', (e) => { state.refQuery = e.target.value; renderReferences(); });
  $('#ref-clear')?.addEventListener('click', () => {
    state.refQuery = '';
    if (refInput) { refInput.value = ''; refInput.focus(); }
    renderReferences();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select';
    if (e.key === 'Escape' && state.view === 'paper' && state.refQuery) {
      state.refQuery = '';
      if (refInput) refInput.value = '';
      renderReferences();
      return;
    }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (['1', '2', '3', '4'].includes(e.key)) {
      switchView(VIEWS[Number(e.key) - 1]);
      return;
    }
    if (state.view === 'spc' && e.key === 'ArrowLeft') stepOoc(-1);
    if (state.view === 'spc' && e.key === 'ArrowRight') stepOoc(1);
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (VIEWS.includes(h)) switchView(h, false);
  });
}

function init() {
  const hashView = window.location.hash.replace('#', '');
  if (VIEWS.includes(hashView)) state.view = hashView;
  applyStaticTranslations(state.lang);
  bindEvents();
  switchView(state.view, false);
}

init();
