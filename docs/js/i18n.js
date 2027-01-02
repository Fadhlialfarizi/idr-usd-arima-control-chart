/**
 * IDR/USD ARIMA–SPC — Bilingual Dictionary (ID / EN)
 * Default: Bahasa Indonesia ('id'), persisted in localStorage ('arima-spc-lang').
 */

export const TRANSLATIONS = {
  id: {
    skipLink: 'Lewati ke konten utama',
    pageTitle: 'IDR/USD ARIMA–SPC — Obsidian Cockpit · SNS XIV (2026)',
    pdfAria: 'Buka dokumen PDF makalah lengkap',
    langGroupAria: 'Pilih bahasa antarmuka',
    navAria: 'Navigasi ruang kerja dashboard',

    // Bottom dock short mobile labels
    navShortSpc: 'SPC',
    navShortFc: 'Proyeksi',
    navShortDiag: 'Audit',
    navShortPaper: 'Makalah',

    // Hero
    heroWindowShort: '1 Jan – 28 Mei 2026',
    heroSubtitle2s: 'ARIMA(0,1,3) + Drift · 1 Jan – 28 Mei 2026',
    heroSubtitle3s: 'ARIMA(0,1,3) + Drift · ±3,0σ Shewhart',
    heroSubtitleDyn: 'ARIMA(0,1,3) + Drift · Simulasi ±{k}σ',
    heroSubtitleNaive: 'Kurs Mentah Yₜ · Non-stasioner',

    kpiSpotShort: 'Spot · 28 Mei',
    kpiDriftShort: 'Drift',
    kpiOocLabelDyn: 'OOC ±{k}σ',
    kpiMapeShort: 'MAPE',

    heroTabResidual: 'Residual',
    heroTabNaive: 'Kurs Mentah',
    ctaSim3s: 'Simulasi ±3,0σ',
    ctaReset2s: 'Kembali ±2,0σ',

    ichartTitle: 'Residual I-Chart — ARIMA(0,1,3) with Drift',
    ichartLegendIn: 'Dalam Batas',
    ichartLegendDep: 'Depresiasi (+)',
    ichartLegendApp: 'Apresiasi (−)',
    ichartLegend3s: 'Ref. ±3σ',

    naiveTitle: 'Peta Kendali Naif pada Kurs Mentah (Yₜ)',
    naiveLegendLine: 'IDR/USD',
    naiveLegendOoc: 'Bias Tren',

    calloutOocTitle: '{count} sinyal di luar ±{k}σ',
    calloutOocSub: 'UCL {ucl} · LCL {lcl}',
    calloutSafeTitle: 'Dalam kendali pada ±{k}σ',
    calloutSafeSub: '0 pelanggaran · α = {alpha}%',
    calloutNaiveTitle: '{n} alarm bias pada kurs mentah',
    calloutNaiveSub: 'Melanggar asumsi independensi',

    // Right Inspector Panel
    inspectorTitle: 'Inspektor Sinyal',
    inspStatusIn: 'Dalam Batas',
    inspStatusDep: 'Kejutan Depresiasi (+)',
    inspStatusApp: 'Kejutan Apresiasi (−)',
    inspActual: 'Kurs Aktual',
    inspDiff: 'Δ Harian',
    inspFitted: 'Fitted',
    inspObsPrefix: 'Obs',
    inspDescOoc: 'Residual {res} melampaui batas {lim} ({margin} di luar ambang). Penyimpangan {dir} terhadap prediksi model ARIMA.',
    inspDescIn: 'Residual {res} berada di dalam koridor kendali ±{k}σ (LCL {lcl} s.d. UCL {ucl}), tergolong variasi acak umum.',
    inspDirDep: 'depresiasi mendadak',
    inspDirApp: 'apresiasi mendadak',
    inspPrev: 'Sinyal sebelumnya',
    inspNext: 'Sinyal berikutnya',

    phaseAll: 'Semua',
    phase1: 'Obs 1–84',
    phase2: 'Obs 85–148',

    queueTitle: '{count} Sinyal > ±{k}σ',
    queueShowForecast: 'Proyeksi 30H →',
    queueEmpty: 'Tidak ada pelanggaran pada ±{k}σ di jendela ini. Turunkan ke ±2,0σ untuk meninjau sinyal peringatan dini.',

    mixTitle: 'Komposisi Kendali',
    mixInControl: 'Normal',
    mixApp: 'Apresiasi',
    mixDep: 'Depresiasi',
    dashSensitivity: 'Batas (k·σ)',
    dashPaperLabel: 'SNS XIV',
    dashPaperLink: 'Makalah →',

    // View 2 — Forecast
    fcTitle: 'Proyeksi 30 Hari · IDR/USD',
    fcSubtitle: '29 Mei – 27 Jun 2026 · ARIMA(0,1,3) + Drift',
    fcZoomFull: 'Penuh (178H)',
    fcZoom60: '60H Terakhir',
    fcToggle80: 'CI 80%',
    fcToggle95: 'CI 95%',
    fcLegendObs: 'Historis',
    fcLegendPt: 'Proyeksi',
    fcLegendRef: 'Batas Rp18.000',

    fcStatLast: 'Penutupan Terakhir',
    fcStatLastSub: '28 Mei 2026 (N = 148)',
    fcStatDay1: 'Hari ke-1',
    fcStatDay1Sub: '29 Mei 2026',
    fcStatDay30: 'Hari ke-30 (Model)',
    fcStatDay30Sub: 'Teks hal. 16: Rp18.050,35',
    fcStatCross: 'Tembus Rp18.000',
    fcStatCrossVal: 'Hari ke-{h}',
    fcStatCrossSub: '{date} (titik tengah)',

    fcTransparencyTitle: 'Catatan Transparansi Proyeksi: ',
    fcTransparencyBody: 'Teks naskah hal. 16 menuliskan estimasi hari ke-30 sebesar Rp18.050,35 (ekstrapolasi drift linier murni). Keluaran eksak ARIMA(0,1,3) with Drift dengan efek awal MA(1–3) adalah Rp18.063,28 — keduanya konsisten dalam rentang abstrak Rp18.000–18.200.',

    descTitle: 'Tabel 3.1 · Statistik Deskriptif IDR/USD',
    descSub: 'Mean lebih besar dari Median mengindikasikan distribusi miring kanan (right-skewed) akibat tekanan depresiasi.',
    descN: 'Observasi (N)',
    descMin: 'Minimum',
    descQ1: 'Kuartil 1 (Q1)',
    descMedian: 'Median',
    descMean: 'Mean',
    descQ3: 'Kuartil 3 (Q3)',
    descMax: 'Maksimum',
    descRange: 'Rentang',
    descSd: 'Standar Deviasi',
    descVar: 'Varians',
    descDaysUnit: 'hari',
    distMean: 'Mean',
    distMedian: 'Median',

    accTitle: 'Tabel 3.10 · Akurasi Model',
    accBadge: 'IN-SAMPLE FIT',
    accNote: 'Sesuai catatan makalah hal. 15, metrik galat ini dihitung pada sampel pembentukan model (N = 148), bukan jaminan akurasi out-of-sample.',
    accMetric: 'Indikator',
    accValue: 'Nilai',
    accClass: 'Kategori Makalah',
    accRmseCat: 'Sangat Rendah',
    accMaeCat: 'Sangat Presisi',
    accMapeCat: 'Sangat Akurat (Lewis, 1982)',

    fcTableTitle: 'Proyeksi Harian (30 Hari)',
    fcTableSub: 'Klik baris untuk menyorot titik pada grafik.',
    colHorizon: 'H+',
    colDate: 'Tanggal',
    colPoint: 'Titik Tengah',
    colCI95: 'CI 95%',

    // View 3 — Diagnostics
    diagPageTitle: 'Box–Jenkins & Diagnostik',
    diagPageSub: 'Tabel 3.2–3.9 · Validasi stasioneritas, parameter, dan residual.',
    statLevel: 'Level (Yₜ)',
    statDiff1: 'Diff. 1 (ΔYₜ)',
    statTitle: 'Stasioneritas Varians & Rata-Rata',
    statSub: 'Gambar 3.1–3.2 · Transformasi pembedaan orde pertama (d = 1) menghilangkan tren.',
    statBoxCox: 'Box-Cox λ (Tab. 3.2)',
    statBoxCoxSub: 'Varians konstan',
    statAdfLvl: 'ADF Level (Tab. 3.3)',
    statAdfLvlSub: 'p = 0,99 · Tidak stasioner',
    statAdfD1: 'ADF d = 1 (Tab. 3.4)',
    statAdfD1Sub: 'p = 0,01 · Stasioner',
    statAic: 'AIC Model Terpilih',
    statAicSub: 'BIC 1.515,83 (Tab. 3.5)',

    corrTitle: 'Korelogram ACF & PACF (idrd1)',
    corrSub: 'Gambar 3.3–3.4 · Garis putus-putus = batas signifikansi ±1,96/√147 (±0,1617).',
    corrLegendSig: 'Melampaui batas',
    corrLegendIn: 'Dalam batas',

    eqTitle: 'Persamaan Empiris & Tabel 3.5',
    eqSub: 'Dipilih melalui auto.arima(..., d = 1) berdasarkan nilai AIC terkecil.',
    eqCaption: 'ΔYₜ = Yₜ − Yₜ₋₁; seluruh komponen galat εₜ diverifikasi sebagai white noise.',
    fitCrit: 'Kriteria',
    fitVal: 'Nilai',

    paramTitle: 'Tabel 3.6 · Estimasi Parameter',
    paramSub: 'Uji signifikansi parsial z-statistic pada taraf α = 0,05.',
    colParam: 'Parameter',
    colEst: 'Estimate',
    colSe: 'Std. Error',
    colZstat: 'Nilai z',
    colPval: 'p-value',
    colSig: 'Status',
    sigVeryHigh: 'Sig. (***)',
    sigHigh: 'Sig. (**)',
    sigNo: 'Tidak Sig.',
    sigFootnote: 'Kode signifikansi: *** p < 0,001 · ** p < 0,01 · * p < 0,05',

    diagTitle: 'Matriks Diagnostik Residual (Tabel 3.7–3.9)',
    diagSub: 'Seluruh pengujian gagal menolak H₀ (p > 0,05).',
    diagPass: 'LOLOS SEMUA',
    colCheck: 'Uji & Asumsi',
    colStat: 'Statistik',
    colDf: 'df',
    colConclusion: 'Keputusan',
    diagNormGroup: 'Normalitas (Tabel 3.7)',
    diagWnGroup: 'White Noise · Box-Ljung Residual (Tabel 3.8)',
    diagArchGroup: 'Homoskedastisitas · Box-Ljung e² (Tabel 3.9)',
    diagConclNorm: 'Normal',
    diagConclWn: 'White Noise',
    diagConclArch: 'Homoskedastis',

    qqTitle: 'QQ-Plot Residual Model',
    qqSub: 'Reproduksi Gambar QQ-Plot hal. 13 · Sebaran mengikuti garis teoritis.',
    qqXAxis: 'Kuantil Teoretis',
    qqLegendIn: 'Dalam ±2σ',
    qqLegendOoc: 'Titik |z| > 2',

    // View 4 — Paper & Policy
    metaAbstract: 'Abstrak',
    policyTitle: 'Implikasi Makroekonomi & Kebijakan',
    policySub: 'Sintesis manfaat praktis (Sec. 1.4.2) dan implikasi proyeksi (Sec. 3.8).',
    roadmapTitle: 'Kesimpulan & Saran Pengembangan',
    conclusionText:
      'Integrasi ARIMA(0,1,3) with Drift dan peta kendali I-Chart berbasis residual mengatasi keterbatasan masing-masing metode: ARIMA memberikan proyeksi ekspektasi sementara I-Chart mendeteksi penyimpangan abnormal dari sebab khusus. Dengan batas ±2σ (UCL = +77,2; LCL = −77), 9 sinyal teridentifikasi di tengah proses yang secara keseluruhan acak dan lolos seluruh uji diagnostik.',
    metaTitle: 'Metadata Publikasi',
    metaAuthors: 'Penulis',
    metaVenue: 'Prosiding',
    metaPublisher: 'Penerbit',
    metaIssn: 'ISSN',
    metaPeriod: 'Periode Data',
    transpTitle: 'Transparansi & Audit Naskah',
    transpSub: 'Pengungkapan jujur perbedaan minor naskah cetak dan ruang lingkup metrik.',
    refTitle: 'Daftar Pustaka ([1]–[16])',
    refPlaceholder: 'Cari penulis, tahun, atau judul...',
    refClear: 'Hapus',
    refEmpty: 'Tidak ada referensi yang cocok.',
    btnCopyApa: 'Salin APA',
    btnCopyBib: 'Salin BibTeX',
    btnOpenPdf: 'Buka PDF Lengkap ↗',
    btnOpenRepo: 'Lihat Repositori ↗',
    toastApa: 'Sitasi APA tersalin.',
    toastBib: 'Sitasi BibTeX tersalin.',
    toastFail: 'Clipboard diblokir browser.',

    // Tooltips
    ttObs: 'Obs',
    ttActual: 'Aktual',
    ttDiff: 'Δ Harian',
    ttResid: 'Residual',
    ttForecast: 'Proyeksi',
    ttBand80: 'CI 80%',
    ttBand95: 'CI 95%',
    ttLag: 'Lag',
    ttTheo: 'Teoretis',
    ttSample: 'Sampel',
    ttThreshold: 'Batas ±1,96/√147',
    ttClickHint: 'Klik untuk inspeksi'
  },

  en: {
    skipLink: 'Skip to main content',
    pageTitle: 'IDR/USD ARIMA–SPC — Obsidian Cockpit · SNS XIV (2026)',
    pdfAria: 'Open full manuscript PDF',
    langGroupAria: 'Select interface language',
    navAria: 'Dashboard workspace navigation',

    // Bottom dock short mobile labels
    navShortSpc: 'SPC',
    navShortFc: 'Forecast',
    navShortDiag: 'Audit',
    navShortPaper: 'Paper',

    // Hero
    heroWindowShort: 'Jan 1 – May 28, 2026',
    heroSubtitle2s: 'ARIMA(0,1,3) + Drift · Jan 1 – May 28, 2026',
    heroSubtitle3s: 'ARIMA(0,1,3) + Drift · ±3.0σ Shewhart',
    heroSubtitleDyn: 'ARIMA(0,1,3) + Drift · Simulating ±{k}σ',
    heroSubtitleNaive: 'Raw Level Yₜ · Non-stationary',

    kpiSpotShort: 'Spot · May 28',
    kpiDriftShort: 'Drift',
    kpiOocLabelDyn: 'OOC ±{k}σ',
    kpiMapeShort: 'MAPE',

    heroTabResidual: 'Residual',
    heroTabNaive: 'Raw Level',
    ctaSim3s: 'Simulate ±3.0σ',
    ctaReset2s: 'Reset ±2.0σ',

    ichartTitle: 'Residual I-Chart — ARIMA(0,1,3) with Drift',
    ichartLegendIn: 'In-Control',
    ichartLegendDep: 'Depreciation (+)',
    ichartLegendApp: 'Appreciation (−)',
    ichartLegend3s: 'Ref. ±3σ',

    naiveTitle: 'Naive Control Chart on Raw Exchange Rates (Yₜ)',
    naiveLegendLine: 'IDR/USD',
    naiveLegendOoc: 'Trend Bias',

    calloutOocTitle: '{count} signals beyond ±{k}σ',
    calloutOocSub: 'UCL {ucl} · LCL {lcl}',
    calloutSafeTitle: 'In control at ±{k}σ',
    calloutSafeSub: '0 breaches · α = {alpha}%',
    calloutNaiveTitle: '{n} biased alarms on raw level',
    calloutNaiveSub: 'Violates independence assumption',

    // Right Inspector Panel
    inspectorTitle: 'Signal Inspector',
    inspStatusIn: 'In-Control',
    inspStatusDep: 'Depreciation Shock (+)',
    inspStatusApp: 'Appreciation Shock (−)',
    inspActual: 'Actual Rate',
    inspDiff: 'Daily Δ',
    inspFitted: 'Fitted',
    inspObsPrefix: 'Obs',
    inspDescOoc: 'Residual {res} breaches {lim} ({margin} beyond threshold). Indicates a {dir} relative to the ARIMA forecast.',
    inspDescIn: 'Residual {res} stays within ±{k}σ (LCL {lcl} to UCL {ucl}), consistent with common-cause variation.',
    inspDirDep: 'sudden depreciation shock',
    inspDirApp: 'sudden appreciation shock',
    inspPrev: 'Previous signal',
    inspNext: 'Next signal',

    phaseAll: 'All',
    phase1: 'Obs 1–84',
    phase2: 'Obs 85–148',

    queueTitle: '{count} Signals > ±{k}σ',
    queueShowForecast: '30D Forecast →',
    queueEmpty: 'No breaches at ±{k}σ in this window. Lower to ±2.0σ to inspect early-warning signals.',

    mixTitle: 'Control Mix',
    mixInControl: 'Normal',
    mixApp: 'Appreciation',
    mixDep: 'Depreciation',
    dashSensitivity: 'Limits (k·σ)',
    dashPaperLabel: 'SNS XIV',
    dashPaperLink: 'Paper →',

    // View 2 — Forecast
    fcTitle: '30-Day Forecast · IDR/USD',
    fcSubtitle: 'May 29 – Jun 27, 2026 · ARIMA(0,1,3) + Drift',
    fcZoomFull: 'Full (178D)',
    fcZoom60: 'Last 60D',
    fcToggle80: '80% CI',
    fcToggle95: '95% CI',
    fcLegendObs: 'Observed',
    fcLegendPt: 'Forecast',
    fcLegendRef: 'Rp18,000 Ref.',

    fcStatLast: 'Last Close',
    fcStatLastSub: 'May 28, 2026 (N = 148)',
    fcStatDay1: 'Day 1',
    fcStatDay1Sub: 'May 29, 2026',
    fcStatDay30: 'Day 30 (Model)',
    fcStatDay30Sub: 'Text p. 16: Rp18,050.35',
    fcStatCross: 'Crosses Rp18,000',
    fcStatCrossVal: 'Day {h}',
    fcStatCrossSub: '{date} (point forecast)',

    fcTransparencyTitle: 'Forecast Transparency Note: ',
    fcTransparencyBody: 'Manuscript p. 16 cites a Day-30 value of Rp18,050.35 (pure linear drift extrapolation). The exact ARIMA(0,1,3) with Drift output incorporating initial MA(1–3) carryover is Rp18,063.28 — both fall within the abstract range Rp18,000–18,200.',

    descTitle: 'Table 3.1 · IDR/USD Descriptive Statistics',
    descSub: 'Mean exceeding Median indicates right-skewed depreciation pressure across the sample.',
    descN: 'Observations (N)',
    descMin: 'Minimum',
    descQ1: 'Quartile 1 (Q1)',
    descMedian: 'Median',
    descMean: 'Mean',
    descQ3: 'Quartile 3 (Q3)',
    descMax: 'Maximum',
    descRange: 'Range',
    descSd: 'Std. Deviation',
    descVar: 'Variance',
    descDaysUnit: 'days',
    distMean: 'Mean',
    distMedian: 'Median',

    accTitle: 'Table 3.10 · Model Accuracy',
    accBadge: 'IN-SAMPLE FIT',
    accNote: 'Per manuscript p. 15, these error metrics reflect in-sample historical fit (N = 148) and do not guarantee out-of-sample accuracy.',
    accMetric: 'Metric',
    accValue: 'Value',
    accClass: 'Paper Classification',
    accRmseCat: 'Very Low',
    accMaeCat: 'High Precision',
    accMapeCat: 'Highly Accurate (Lewis, 1982)',

    fcTableTitle: 'Daily Forecast (30 Days)',
    fcTableSub: 'Click any row to highlight on the chart.',
    colHorizon: 'H+',
    colDate: 'Date',
    colPoint: 'Point Forecast',
    colCI95: '95% CI',

    // View 3 — Diagnostics
    diagPageTitle: 'Box–Jenkins & Diagnostics',
    diagPageSub: 'Tables 3.2–3.9 · Stationarity, parameters, and residual checks.',
    statLevel: 'Level (Yₜ)',
    statDiff1: '1st Diff (ΔYₜ)',
    statTitle: 'Variance & Mean Stationarity',
    statSub: 'Figs. 3.1–3.2 · First differencing (d = 1) removes the stochastic trend.',
    statBoxCox: 'Box-Cox λ (Tab. 3.2)',
    statBoxCoxSub: 'Constant variance',
    statAdfLvl: 'ADF Level (Tab. 3.3)',
    statAdfLvlSub: 'p = 0.99 · Non-stationary',
    statAdfD1: 'ADF d = 1 (Tab. 3.4)',
    statAdfD1Sub: 'p = 0.01 · Stationary',
    statAic: 'Selected Model AIC',
    statAicSub: 'BIC 1,515.83 (Tab. 3.5)',

    corrTitle: 'ACF & PACF Correlogram (idrd1)',
    corrSub: 'Figs. 3.3–3.4 · Dashed lines = ±1.96/√147 (±0.1617) significance band.',
    corrLegendSig: 'Beyond band',
    corrLegendIn: 'Within band',

    eqTitle: 'Empirical Equation & Table 3.5',
    eqSub: 'Selected via auto.arima(..., d = 1) minimizing AIC.',
    eqCaption: 'ΔYₜ = Yₜ − Yₜ₋₁; residual stream εₜ verified as white noise.',
    fitCrit: 'Criterion',
    fitVal: 'Value',

    paramTitle: 'Table 3.6 · Parameter Estimates',
    paramSub: 'Partial z-statistic significance tests at α = 0.05.',
    colParam: 'Parameter',
    colEst: 'Estimate',
    colSe: 'Std. Error',
    colZstat: 'z-Value',
    colPval: 'p-value',
    colSig: 'Status',
    sigVeryHigh: 'Sig. (***)',
    sigHigh: 'Sig. (**)',
    sigNo: 'Not Sig.',
    sigFootnote: 'Significance codes: *** p < 0.001 · ** p < 0.01 · * p < 0.05',

    diagTitle: 'Residual Diagnostic Matrix (Tables 3.7–3.9)',
    diagSub: 'All tests fail to reject H₀ (p > 0.05).',
    diagPass: 'ALL PASSED',
    colCheck: 'Test & Assumption',
    colStat: 'Statistic',
    colDf: 'df',
    colConclusion: 'Decision',
    diagNormGroup: 'Normality (Table 3.7)',
    diagWnGroup: 'White Noise · Box-Ljung Residuals (Table 3.8)',
    diagArchGroup: 'Homoscedasticity · Box-Ljung e² (Table 3.9)',
    diagConclNorm: 'Normal',
    diagConclWn: 'White Noise',
    diagConclArch: 'Homoscedastic',

    qqTitle: 'Residual Normal QQ-Plot',
    qqSub: 'Reproduces manuscript QQ-Plot (p. 13) · Points track the reference line.',
    qqXAxis: 'Theoretical Quantiles',
    qqLegendIn: 'Within ±2σ',
    qqLegendOoc: 'Points |z| > 2',

    // View 4 — Paper & Policy
    metaAbstract: 'Abstract',
    policyTitle: 'Macroeconomic & Policy Implications',
    policySub: 'Practical implications (Sec. 1.4.2) and forecast takeaways (Sec. 3.8).',
    roadmapTitle: 'Conclusion & Future Directions',
    conclusionText:
      'Integrating ARIMA(0,1,3) with Drift and a residual-based I-Chart overcomes each method’s limitation: ARIMA supplies conditional forecasts while the I-Chart flags abnormal special-cause shocks. At ±2σ (UCL = +77.2; LCL = −77), 9 signals are identified inside an otherwise random, diagnostic-verified process.',
    metaTitle: 'Publication Metadata',
    metaAuthors: 'Authors',
    metaVenue: 'Proceedings',
    metaPublisher: 'Publisher',
    metaIssn: 'ISSN',
    metaPeriod: 'Data Window',
    transpTitle: 'Transparency & Manuscript Audit',
    transpSub: 'Honest disclosure of minor print nuances and metric scope.',
    refTitle: 'References ([1]–[16])',
    refPlaceholder: 'Search author, year, or title...',
    refClear: 'Clear',
    refEmpty: 'No matching references found.',
    btnCopyApa: 'Copy APA',
    btnCopyBib: 'Copy BibTeX',
    btnOpenPdf: 'Open Full PDF ↗',
    btnOpenRepo: 'View Repository ↗',
    toastApa: 'APA citation copied.',
    toastBib: 'BibTeX citation copied.',
    toastFail: 'Clipboard blocked by browser.',

    // Tooltips
    ttObs: 'Obs',
    ttActual: 'Actual',
    ttDiff: 'Daily Δ',
    ttResid: 'Residual',
    ttForecast: 'Forecast',
    ttBand80: '80% CI',
    ttBand95: '95% CI',
    ttLag: 'Lag',
    ttTheo: 'Theoretical',
    ttSample: 'Sample',
    ttThreshold: '±1.96/√147 Band',
    ttClickHint: 'Click to inspect'
  }
};

const STORAGE_KEY = 'arima-spc-lang';

export function getSavedLanguage() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'id' || q === 'en') return q;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch (_) {
    /* storage blocked */
  }
  return 'id';
}

export function setSavedLanguage(lang) {
  const valid = lang === 'en' ? 'en' : 'id';
  try {
    localStorage.setItem(STORAGE_KEY, valid);
  } catch (_) {
    /* storage blocked */
  }
  document.documentElement.lang = valid;
  return valid;
}

export function t(key, lang = 'id', vars = null) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.id;
  let str = dict[key] ?? TRANSLATIONS.id[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
}

export function applyStaticTranslations(lang = 'id') {
  document.documentElement.lang = lang;
  document.title = t('pageTitle', lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'), lang);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'), lang));
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), lang));
  });

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const active = btn.getAttribute('data-lang-btn') === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}
