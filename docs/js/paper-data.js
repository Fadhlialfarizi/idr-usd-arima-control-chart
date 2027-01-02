/**
 * IDR/USD ARIMA–Control Chart — Frozen Paper Data Module (Strict Paper-Fidelity)
 * Source: "Deteksi Sinyal Out-of-Control pada Peramalan Nilai Tukar Melalui Pendekatan
 *          ARIMA-Control Chart" — Seminar Nasional Statistika XIV (2026), Universitas Padjadjaran.
 *
 * Transparency Policy:
 * - All summary tables (Tables 3.1–3.11), parameters, diagnostics, and 16 references match
 *   the published manuscript verbatim.
 * - No new statistical extensions (no OOS backtest, no Shapiro-Wilk/JB, no extra model leaderboard)
 *   are introduced in this dashboard.
 * - DAILY_SERIES, ACF_PACF, and QQ_POINTS are deterministically extracted read-only via base R
 *   stats::arima(order = c(0,1,3), xreg = seq_len(n)) from data/idr-usd.csv (N = 148).
 * - FORECAST_30D is read verbatim from outputs/tables/forecast_30d.csv.
 */

export const PAPER_META = {
  titleId: 'Deteksi Sinyal Out-of-Control pada Peramalan Nilai Tukar Melalui Pendekatan ARIMA-Control Chart',
  titleEn: 'Out-of-Control Signal Detection in Exchange Rate Forecasting Through an ARIMA–Control Chart Approach',
  shortTitle: 'IDR/USD ARIMA–SPC',
  venue: 'Seminar Nasional Statistika XIV (2026)',
  venueShort: 'SNS XIV · 2026',
  publisher: 'Departemen Statistika FMIPA Universitas Padjadjaran',
  issnOnline: '2599-2546',
  issnPrint: '2087-2590',
  website: 'http://prosiding.statistics.unpad.ac.id',
  repoUrl: 'https://github.com/Fadhlialfarizi/idr-usd-arima-control-chart',
  pdfPath: '../paper/Makalah_ARIMA_Control_Chart_SNS_XIV_2026.pdf',
  periodStart: '2026-01-01',
  periodEnd: '2026-05-28',
  forecastStart: '2026-05-29',
  forecastEnd: '2026-06-27',
  nObs: 148,
  nForecast: 30,
  authors: [
    {
      name: 'Muhamad Fadhli Alfarizi',
      affil: 'Universitas Padjadjaran',
      email: 'Muhamad24032@unpad.mail.ac.id',
      lead: true
    },
    {
      name: 'Rayyan Ilyas Fadani',
      affil: 'Universitas Padjadjaran',
      email: 'rayyan24001@unpad.mail.unpad.ac.id',
      lead: false
    }
  ],
  keywordsId: ['Nilai Tukar IDR/USD', 'ARIMA', 'Control Chart', 'Residual', 'Deteksi Anomali'],
  keywordsEn: ['IDR/USD Exchange Rate', 'ARIMA', 'Control Chart', 'Residual', 'Anomaly Detection'],
  abstractId:
    'Nilai tukar IDR/USD merupakan indikator makroekonomi yang bersifat dinamis dan rentan terhadap guncangan eksternal, mengingat perekonomian Indonesia sangat sensitif terhadap pergerakan kurs akibat ketergantungan pada impor bahan baku dan aliran modal asing. Penelitian ini mengintegrasikan metode forecasting ARIMA dan Statistical Process Control melalui Individual Control Chart (I-Chart) berbasis residual (Alwan & Roberts; Montgomery & Mastrangelo). Model terbaik yang diperoleh melalui prosedur Box-Jenkins adalah ARIMA(0,1,3) with Drift, yang menghasilkan prediksi tren pelemahan rupiah secara gradual dalam 30 hari ke depan dari kisaran Rp17.800–17.900 menuju Rp18.000–18.200 per USD. Penerapan I-Chart pada residual model dengan batas kendali UCL = +77,2 dan LCL = −77 mengonfirmasi bahwa sebagian besar residual menyebar acak di sekitar nol dan berada dalam batas kendali, namun ditemukannya 9 titik out-of-control mengindikasikan periode guncangan eksternal yang tidak mampu diantisipasi model.',
  abstractEn:
    'The IDR/USD exchange rate is a dynamic macroeconomic indicator vulnerable to external shocks due to Indonesia’s sensitivity to raw-material imports and foreign capital flows. This study integrates Box–Jenkins ARIMA forecasting with Statistical Process Control via a residual-based Individual Control Chart (I-Chart), following Alwan & Roberts and Montgomery & Mastrangelo. The selected optimal model is ARIMA(0,1,3) with Drift, projecting a gradual 30-day Rupiah depreciation from Rp17,800–17,900 toward Rp18,000–18,200 per USD. Applying the I-Chart to white-noise residuals with ±2σ limits (UCL = +77.2, LCL = −77) confirms most residuals fluctuate randomly near zero within control, while 9 out-of-control signals pinpoint periods of external shock beyond the linear model’s anticipation.',
  bibtex: `@inproceedings{alfarizi2026arima_spc,
  author    = {Alfarizi, Muhamad Fadhli and Fadani, Rayyan Ilyas},
  title     = {Deteksi Sinyal Out-of-Control pada Peramalan Nilai Tukar Melalui Pendekatan ARIMA-Control Chart},
  booktitle = {Prosiding Seminar Nasional Statistika XIV (2026)},
  publisher = {Departemen Statistika FMIPA Universitas Padjadjaran},
  year      = {2026},
  issn      = {2599-2546},
  url       = {http://prosiding.statistics.unpad.ac.id}
}`,
  apaCitation:
    'Alfarizi, M. F., & Fadani, R. I. (2026). Deteksi Sinyal Out-of-Control pada Peramalan Nilai Tukar Melalui Pendekatan ARIMA-Control Chart. Seminar Nasional Statistika XIV (2026), Departemen Statistika FMIPA Universitas Padjadjaran. ISSN 2599-2546 / 2087-2590.',
  references: [
    { id: 1, text: 'P. R. Krugman, M. Obstfeld, and M. J. Melitz, International economics: Theory and policy, 11th ed. Pearson, 2018.' },
    { id: 2, text: 'Kementerian Keuangan Republik Indonesia, Laporan stabilitas sistem keuangan 2023. Kemenkeu RI, 2023.' },
    { id: 3, text: 'Bank for International Settlements, Triennial Central Bank Survey: Foreign exchange turnover in April 2022. BIS, 2022.' },
    { id: 4, text: 'F. S. Mishkin, The economics of money, banking, and financial markets, 12th ed. Pearson, 2019.' },
    { id: 5, text: 'G. E. P. Box and G. M. Jenkins, Time series analysis: Forecasting and control. Holden-Day, 1976.' },
    { id: 6, text: 'W. Enders, Applied econometric time series, 4th ed. Wiley, 2015.' },
    { id: 7, text: 'D. C. Montgomery, Introduction to statistical quality control, 8th ed. John Wiley & Sons, 2020.' },
    { id: 8, text: 'W. A. Shewhart, Economic control of quality of manufactured product. Van Nostrand, 1931.' },
    { id: 9, text: 'G. E. P. Box, G. M. Jenkins, G. C. Reinsel, and G. M. Ljung, Time series analysis: Forecasting and control, 5th ed. John Wiley & Sons, 2015.' },
    { id: 10, text: 'L. C. Alwan and H. V. Roberts, “Time-series modeling for statistical process control,” Journal of Business & Economic Statistics, vol. 6, no. 1, pp. 87–95, 1988.' },
    { id: 11, text: 'D. C. Montgomery and C. M. Mastrangelo, “Some statistical process control methods for autocorrelated data,” Journal of Quality Technology, vol. 23, no. 3, pp. 179–193, 1991.' },
    { id: 12, text: 'S. Knoth and W. Schmid, “Control charts for time series: A review,” Frontiers in Statistical Quality Control, vol. 7, pp. 210–236, 2004.' },
    { id: 13, text: 'S. Psarakis, A. K. Vyniou, and P. Castagliola, “Some recent developments on the effects of parameter estimation on control charts,” Quality and Reliability Engineering International, vol. 30, no. 8, pp. 1113–1129, 2014.' },
    { id: 14, text: 'S. A. Yourstone and W. J. Zimmer, “Non-normality and the design of control charts for averages,” Decision Sciences, vol. 23, no. 5, pp. 1099–1113, 1992.' },
    { id: 15, text: 'W. Hachicha, A. Mouakher, and A. Ghorbel, “A control chart to monitor exchange rates,” International Journal of Business and Management, vol. 6, no. 6, pp. 56–68, 2011.' },
    { id: 16, text: 'W. H. Woodall, “The use of control charts in health-care and public-health surveillance,” Journal of Quality Technology, vol. 38, no. 2, pp. 89–104, 2006.' }
  ],
  transparencyNotes: [
    {
      id: 'forecast-day30',
      titleId: 'Catatan Proyeksi Hari ke-30 (Rp18.050,35 vs Rp18.063,28)',
      titleEn: 'Day-30 Forecast Note (Rp18,050.35 vs Rp18,063.28)',
      bodyId:
        'Teks naskah hal. 16 menuliskan estimasi hari ke-30 sebesar Rp18.050,35 (ekstrapolasi drift linier murni: Rp17.819,29 + 30 × Rp7,702). Keluaran eksak forecast() dari ARIMA(0,1,3) with Drift yang turut memperhitungkan efek awal MA(1–3) menghasilkan Rp18.063,28 (95% CI: Rp17.713,72 – Rp18.412,84). Keduanya berada di dalam rentang abstrak Rp18.000–18.200. Grafik menampilkan kurva eksak model.',
      bodyEn:
        'Manuscript p. 16 states a Day-30 point forecast of Rp18,050.35 (pure linear drift extrapolation: Rp17,819.29 + 30 × Rp7.702). The exact forecast() output of ARIMA(0,1,3) with Drift incorporating initial MA(1–3) shock carryover yields Rp18,063.28 (95% CI: Rp17,713.72 – Rp18,412.84). Both fall cleanly inside the abstract range of Rp18,000–18,200. The chart renders the exact model curve.'
    },
    {
      id: 'fig35-typo',
      titleId: 'Catatan Label Footnote Gambar 3.5 PDF',
      titleEn: 'PDF Figure 3.5 Footnote Label Note',
      bodyId:
        'Tangkapan layar Gambar 3.5 di naskah PDF memuat salah ketik label kecil “ARIMA(1,1,1)”, sedangkan judul gambar, seluruh Tabel 3.5–3.10, serta pembahasan secara konsisten mengacu pada ARIMA(0,1,3) with Drift. Dashboard melabeli model secara benar sebagai ARIMA(0,1,3) with Drift.',
      bodyEn:
        'The embedded screenshot of Figure 3.5 in the PDF contains a minor footnote typo reading “ARIMA(1,1,1)”, whereas the figure title, Tables 3.5–3.10, and body text consistently refer to ARIMA(0,1,3) with Drift. This dashboard labels the model accurately as ARIMA(0,1,3) with Drift.'
    },
    {
      id: 'insample-fit',
      titleId: 'Batas Interpretasi Metrik Akurasi (Sec. 3.7)',
      titleEn: 'Accuracy Metric Scope (Sec. 3.7)',
      bodyId:
        'Sesuai penjelasan makalah hal. 15, nilai RMSE (38,4091), MAE (28,9920), dan MAPE (0,1698%) dihitung pada sampel pembentukan model (in-sample fit, N = 148) sehingga tidak secara langsung merepresentasikan akurasi data baru (out-of-sample).',
      bodyEn:
        'As stated on manuscript p. 15, RMSE (38.4091), MAE (28.9920), and MAPE (0.1698%) reflect in-sample historical fit (N = 148) and do not directly guarantee out-of-sample predictive accuracy.'
    },
    {
      id: 'spc-rounding',
      titleId: 'Presisi Batas Kendali ±2σ (Tabel 3.11)',
      titleEn: '±2σ Control Limit Precision (Table 3.11)',
      bodyId:
        'Tabel 3.11 membulatkan batas kendali ke UCL = +77,2 dan LCL = −77 (CL = 0,1175). Kalkulasi eksak dari simpangan baku residual (s = 38,5394) pada k = 2,0 memberikan UCL = +77,20 dan LCL = −76,96.',
      bodyEn:
        'Table 3.11 rounds the control limits to UCL = +77.2 and LCL = −77 (CL = 0.1175). Exact computation from the residual standard deviation (s = 38.5394) at k = 2.0 yields UCL = +77.20 and LCL = −76.96.'
    }
  ]
};

/** Exact Table 3.1 — Descriptive Statistics (N = 148) */
export const DESCRIPTIVE_STATS = {
  n: 148,
  min: 16699.50,
  max: 17834.75,
  mean: 17044.01,
  median: 16940.29,
  sd: 288.36,
  variance: 83151.86,
  q1: 16836.17,
  q3: 17168.97,
  range: 1135.25
};

/** Exact Tables 3.2, 3.3, 3.4 — Stationarity Checks */
export const STATIONARITY = {
  boxCox: {
    lambda: 1.00,
    tableRef: '3.2'
  },
  adfLevel: {
    variable: 'idr (Level)',
    statistic: 0.10444,
    lagOrder: 5,
    pValue: 0.99,
    stationary: false,
    tableRef: '3.3'
  },
  adfDiff1: {
    variable: 'idrd1 (d = 1)',
    statistic: -5.7259,
    lagOrder: 5,
    pValue: 0.01,
    stationary: true,
    tableRef: '3.4'
  }
};

/** Exact Tables 3.5 & 3.10 — Selected Model Fit & In-Sample Accuracy */
export const MODEL_SUMMARY = {
  name: 'ARIMA(0,1,3) with Drift',
  equation: 'ΔY_t = 7.7020 + ε_t + 0.0149ε_{t−1} − 0.3282ε_{t−2} + 0.1373ε_{t−3}',
  aic: 1500.88,
  bic: 1515.83,
  rmse: 38.4091,
  mae: 28.9920,
  mape: 0.1698
};

/** Exact Table 3.6 — Parameter Estimates */
export const PARAMETERS = [
  {
    key: 'ma1',
    label: 'ma1 (θ₁)',
    estimate: 0.014888,
    se: 0.081599,
    z: 0.1825,
    p: 0.855222,
    pLabel: '0.855222',
    stars: '',
    significant: false,
    noteId: 'Tidak signifikan secara parsial; dipertahankan oleh kriteria AIC untuk menjaga netralitas struktur residual global.',
    noteEn: 'Not individually significant; retained by AIC selection to preserve global residual neutrality.'
  },
  {
    key: 'ma2',
    label: 'ma2 (θ₂)',
    estimate: -0.328209,
    se: 0.079588,
    z: -4.1239,
    p: 0.00003726,
    pLabel: '3.726 × 10⁻⁵',
    stars: '***',
    significant: true,
    noteId: 'Sangat signifikan (p < 0,001). Mengindikasikan mekanisme koreksi jangka pendek dua hari terhadap kejutan acak masa lalu.',
    noteEn: 'Highly significant (p < 0.001). Indicates a 2-day short-term counter-correction to prior random shocks.'
  },
  {
    key: 'ma3',
    label: 'ma3 (θ₃)',
    estimate: 0.137293,
    se: 0.090954,
    z: 1.5095,
    p: 0.131178,
    pLabel: '0.131178',
    stars: '',
    significant: false,
    noteId: 'Tidak signifikan secara parsial pada α = 0,05; tetap dipertahankan guna menjaga parsimoni kriteria AIC.',
    noteEn: 'Not individually significant at α = 0.05; retained to satisfy optimal AIC specification.'
  },
  {
    key: 'drift',
    label: 'drift (c)',
    estimate: 7.702000,
    se: 2.623338,
    z: 2.9360,
    p: 0.003325,
    pLabel: '0.003325',
    stars: '**',
    significant: true,
    noteId: 'Sangat signifikan (p < 0,01). Tanpa kejutan baru, kurs IDR/USD mengalami depresiasi bawaan rata-rata ~Rp7,70 per hari.',
    noteEn: 'Highly significant (p < 0.01). Absent new shocks, IDR/USD exhibits a baseline depreciation of ~Rp7.70 per day.'
  }
];

/** Exact Tables 3.7, 3.8, 3.9 — Residual Diagnostics */
export const DIAGNOSTICS = {
  normality: {
    tableRef: '3.7',
    test: 'Asymptotic One-Sample KS Test',
    stat: 0.07335,
    p: 0.4034,
    pass: true
  },
  whiteNoise: [
    { lag: 6, chi2: 2.0357, df: 6, p: 0.9164, pass: true },
    { lag: 12, chi2: 5.2654, df: 12, p: 0.9485, pass: true },
    { lag: 24, chi2: 15.6100, df: 24, p: 0.9016, pass: true }
  ],
  homoscedasticity: [
    { lag: 6, chi2: 2.9770, df: 6, p: 0.8117, pass: true },
    { lag: 12, chi2: 17.6600, df: 12, p: 0.1264, pass: true },
    { lag: 24, chi2: 29.1440, df: 24, p: 0.2148, pass: true }
  ]
};

/** Exact Table 3.11 & Base R Verified SPC Configuration */
export const SPC_CONFIG = {
  cl: 0.117508,
  clPaper: 0.1175,
  sd: 38.539359,
  uclPaper: 77.2,
  lclPaper: -77,
  defaultK: 2.0,
  naiveCl: 17044.006596,
  naiveSd: 288.36052,
  oocCountAt2Sigma: 9,
  oocCountAt3Sigma: 0,
  naiveOocAt2Sigma: 11
};

export const PAPER_TEXT_DAY30 = 18050.35;
export const ACF_SIG_BOUND = 0.16166;
export const QQ_LINE = {
  slope: 33.07017,
  intercept: 1.83395
};

export const POLICY_IMPLICATIONS = [
  {
    key: 'bi',
    roleId: 'Otoritas Moneter (Bank Indonesia)',
    roleEn: 'Monetary Authority (Bank Indonesia)',
    tagId: 'Kebijakan & Intervensi',
    tagEn: 'Policy & Intervention',
    bodyId:
      'Sinyal out-of-control dan lintasan proyeksi menembus Rp18.000 menjadi peringatan dini untuk memperkuat bauran stabilisasi: triple intervention di pasar spot, Domestic Non-Deliverable Forward (DNDF), serta optimalisasi Sekuritas Rupiah Bank Indonesia (SRBI) guna menyerap likuiditas.',
    bodyEn:
      'Out-of-control signals and the projected crossing of Rp18,000 serve as an early-warning cue to reinforce stabilization tools: triple intervention in the spot market, Domestic Non-Deliverable Forwards (DNDF), and liquidity absorption via Bank Indonesia Rupiah Securities (SRBI).'
  },
  {
    key: 'finance',
    roleId: 'Industri Keuangan & Perbankan',
    roleEn: 'Banking & Financial Institutions',
    tagId: 'Manajemen Risiko',
    tagEn: 'Risk Management',
    bodyId:
      'Menyediakan kerangka pemantauan risiko valuta asing berbasis bukti statistik untuk membedakan fluktuasi normal (common cause) dari kejutan eksternal (special cause), sehingga keputusan hedging dan alokasi eksposur FX lebih terstruktur.',
    bodyEn:
      'Offers an evidence-based FX risk framework separating routine fluctuations (common cause) from external shocks (special cause), supporting disciplined hedging and FX exposure governance.'
  },
  {
    key: 'business',
    roleId: 'Pelaku Usaha Berbasis Impor',
    roleEn: 'Import-Dependent Businesses',
    tagId: 'Biaya & Rantai Pasok',
    tagEn: 'Cost & Supply Chain',
    bodyId:
      'Tren depresiasi struktural berpotensi memicu kenaikan biaya bahan baku impor (cost-push inflation). Peta kendali residual bertindak sebagai sistem peringatan dini agar perusahaan dapat mengamankan kontrak harga dan menyesuaikan arus kas lebih cepat.',
    bodyEn:
      'Persistent depreciation can lift imported raw-material costs (cost-push inflation). Monitoring residual control signals provides early warning to lock procurement pricing and protect cash-flow buffers.'
  }
];

export const RESEARCH_ROADMAP = [
  {
    num: '01',
    titleId: 'Data Frekuensi Bulanan',
    titleEn: 'Monthly Frequency Data',
    bodyId: 'Menerapkan kerangka ARIMA–Control Chart pada data bulanan untuk memperluas horizon prediksi dan menangkap pola struktural jangka panjang.',
    bodyEn: 'Apply the ARIMA–Control Chart framework to monthly series to extend forecast horizons and capture longer-run structural dynamics.'
  },
  {
    num: '02',
    titleId: 'Perluasan Periode & Episode Krisis',
    titleEn: 'Extended Horizon & Crisis Episodes',
    bodyId: 'Menambah panjang observasi agar mencakup episode krisis ekonomi atau volatilitas ekstrem guna memperkuat reliabilitas deteksi sinyal.',
    bodyEn: 'Expand sample coverage to incorporate historical crisis episodes and extreme volatility regimes for stronger detection reliability.'
  },
  {
    num: '03',
    titleId: 'Peta Kendali CUSUM & EWMA',
    titleEn: 'CUSUM & EWMA Control Charts',
    bodyId: 'Menguji peta kendali CUSUM atau EWMA yang lebih sensitif terhadap pergeseran rata-rata residual kecil namun persisten.',
    bodyEn: 'Adopt CUSUM or EWMA charts to boost sensitivity to small yet persistent shifts in residual mean.'
  },
  {
    num: '04',
    titleId: 'Integrasi Variabel Eksogen (ARIMAX)',
    titleEn: 'Exogenous Variables (ARIMAX)',
    bodyId: 'Memasukkan inflasi, suku bunga acuan, dan indikator pasar global guna mengantisipasi guncangan eksternal penyebab titik out-of-control.',
    bodyEn: 'Incorporate inflation, policy rates, and global market indicators via ARIMAX to account for external shock drivers.'
  }
];

/** Exact 148 Daily Observations + ARIMA(0,1,3)+Drift Fitted & Residuals */
export const DAILY_SERIES = [
  { obs: 1, date: '2026-01-01', idr: 16699.4995, diff: null, fitted: 16682.8077, residual: 16.6918, z: 0.4301 },
  { obs: 2, date: '2026-01-02', idr: 16711.9341, diff: 12.4347, fitted: 16707.4751, residual: 4.459, z: 0.1127 },
  { obs: 3, date: '2026-01-03', idr: 16710.6627, diff: -1.2714, fitted: 16718.9764, residual: -8.3136, z: -0.2188 },
  { obs: 4, date: '2026-01-04', idr: 16712.2326, diff: 1.5699, fitted: 16717.2747, residual: -5.0421, z: -0.1339 },
  { obs: 5, date: '2026-01-05', idr: 16750.579, diff: 38.3464, fitted: 16723.3182, residual: 27.2608, z: 0.7043 },
  { obs: 6, date: '2026-01-06', idr: 16751.7043, diff: 1.1253, fitted: 16758.8056, residual: -7.1012, z: -0.1873 },
  { obs: 7, date: '2026-01-07', idr: 16760.8982, diff: 9.1939, fitted: 16749.909, residual: 10.9893, z: 0.2821 },
  { obs: 8, date: '2026-01-08', idr: 16814.0778, diff: 53.1796, fitted: 16774.794, residual: 39.2838, z: 1.0163 },
  { obs: 9, date: '2026-01-09', idr: 16839.317, diff: 25.2392, fitted: 16817.7468, residual: 21.5701, z: 0.5566 },
  { obs: 10, date: '2026-01-10', idr: 16817.63, diff: -21.687, fitted: 16835.9607, residual: -18.3308, z: -0.4787 },
  { obs: 11, date: '2026-01-11', idr: 16829.7766, diff: 12.1466, fitted: 16823.3868, residual: 6.3898, z: 0.1627 },
  { obs: 12, date: '2026-01-12', idr: 16881.71, diff: 51.9334, fitted: 16846.5466, residual: 35.1634, z: 0.9094 },
  { obs: 13, date: '2026-01-13', idr: 16863.4913, diff: -18.2188, fitted: 16885.3172, residual: -21.826, z: -0.5694 },
  { obs: 14, date: '2026-01-14', idr: 16854.0857, diff: -9.4056, fitted: 16860.2084, residual: -6.1227, z: -0.1619 },
  { obs: 15, date: '2026-01-15', idr: 16898.9852, diff: 44.8995, fitted: 16873.687, residual: 25.2982, z: 0.6534 },
  { obs: 16, date: '2026-01-16', idr: 16920.1386, diff: 21.1534, fitted: 16906.0764, residual: 14.0622, z: 0.3618 },
  { obs: 17, date: '2026-01-17', idr: 16891.4281, diff: -28.7105, fitted: 16918.9063, residual: -27.4782, z: -0.716 },
  { obs: 18, date: '2026-01-18', idr: 16890.1879, diff: -1.2402, fitted: 16897.5791, residual: -7.3912, z: -0.1948 },
  { obs: 19, date: '2026-01-19', idr: 16977.8934, diff: 87.7055, fitted: 16908.7291, residual: 69.1643, z: 1.7916 },
  { obs: 20, date: '2026-01-20', idr: 16964.4828, diff: -13.4106, fitted: 16985.2783, residual: -20.7955, z: -0.5426 },
  { obs: 21, date: '2026-01-21', idr: 16920.4225, diff: -44.0603, fitted: 16948.1602, residual: -27.7376, z: -0.7228 },
  { obs: 22, date: '2026-01-22', idr: 16850.2156, diff: -70.2069, fitted: 16944.0326, residual: -93.817, z: -2.4374 },
  { obs: 23, date: '2026-01-23', idr: 16809.0542, diff: -41.1614, fitted: 16862.7695, residual: -53.7153, z: -1.3968 },
  { obs: 24, date: '2026-01-24', idr: 16841.8734, diff: 32.8192, fitted: 16842.9399, residual: -1.0664, z: -0.0307 },
  { obs: 25, date: '2026-01-25', idr: 16818.1924, diff: -23.6811, fitted: 16854.309, residual: -36.1166, z: -0.9402 },
  { obs: 26, date: '2026-01-26', idr: 16741.4066, diff: -76.7858, fitted: 16818.3319, residual: -76.9253, z: -1.9991 },
  { obs: 27, date: '2026-01-27', idr: 16700.9743, diff: -40.4324, fitted: 16759.6707, residual: -58.6964, z: -1.5261 },
  { obs: 28, date: '2026-01-28', idr: 16759.4704, diff: 58.4961, fitted: 16728.0914, residual: 31.379, z: 0.8112 },
  { obs: 29, date: '2026-01-29', idr: 16793.3133, diff: 33.8429, fitted: 16776.343, residual: 16.9704, z: 0.4373 },
  { obs: 30, date: '2026-01-30', idr: 16776.5627, diff: -16.7506, fitted: 16782.9105, residual: -6.3477, z: -0.1678 },
  { obs: 31, date: '2026-01-31', idr: 16782.6667, diff: 6.1039, fitted: 16782.9085, residual: -0.2419, z: -0.0093 },
  { obs: 32, date: '2026-02-01', idr: 16782.4998, diff: -0.1668, fitted: 16794.7784, residual: -12.2786, z: -0.3216 },
  { obs: 33, date: '2026-02-02', idr: 16784.8229, diff: 2.3231, fitted: 16789.2269, residual: -4.404, z: -0.1173 },
  { obs: 34, date: '2026-02-03', idr: 16757.5767, diff: -27.2462, fitted: 16796.4561, residual: -38.8794, z: -1.0119 },
  { obs: 35, date: '2026-02-04', idr: 16798.4312, diff: 40.8545, fitted: 16764.4595, residual: 33.9717, z: 0.8784 },
  { obs: 36, date: '2026-02-05', idr: 16866.4552, diff: 68.024, fitted: 16818.795, residual: 47.6603, z: 1.2336 },
  { obs: 37, date: '2026-02-06', idr: 16846.0901, diff: -20.3651, fitted: 16858.3791, residual: -12.289, z: -0.3219 },
  { obs: 38, date: '2026-02-07', idr: 16845.9299, diff: -0.1602, fitted: 16842.6307, residual: 3.2992, z: 0.0826 },
  { obs: 39, date: '2026-02-08', idr: 16847.7564, diff: 1.8265, fitted: 16864.2578, residual: -16.5014, z: -0.4312 },
  { obs: 40, date: '2026-02-09', idr: 16798.6988, diff: -49.0575, fitted: 16852.4427, residual: -53.7438, z: -1.3976 },
  { obs: 41, date: '2026-02-10', idr: 16763.271, diff: -35.4279, fitted: 16811.4695, residual: -48.1986, z: -1.2537 },
  { obs: 42, date: '2026-02-11', idr: 16787.3536, diff: 24.0826, fitted: 16785.629, residual: 1.7245, z: 0.0417 },
  { obs: 43, date: '2026-02-12', idr: 16814.078, diff: 26.7244, fitted: 16803.5218, residual: 10.5562, z: 0.2709 },
  { obs: 44, date: '2026-02-13', idr: 16828.1468, diff: 14.0688, fitted: 16814.7538, residual: 13.393, z: 0.3445 },
  { obs: 45, date: '2026-02-14', idr: 16830.1519, diff: 2.005, fitted: 16832.8204, residual: -2.6685, z: -0.0723 },
  { obs: 46, date: '2026-02-15', idr: 16823.9807, diff: -6.1712, fitted: 16834.8677, residual: -10.8871, z: -0.2855 },
  { obs: 47, date: '2026-02-16', idr: 16825.1419, diff: 1.1612, fitted: 16834.2352, residual: -9.0933, z: -0.239 },
  { obs: 48, date: '2026-02-17', idr: 16838.1762, diff: 13.0343, fitted: 16835.9154, residual: 2.2608, z: 0.0556 },
  { obs: 49, date: '2026-02-18', idr: 16889.5847, diff: 51.4085, fitted: 16847.4017, residual: 42.183, z: 1.0915 },
  { obs: 50, date: '2026-02-19', idr: 16895.7787, diff: 6.194, fitted: 16895.9243, residual: -0.1456, z: -0.0068 },
  { obs: 51, date: '2026-02-20', idr: 16871.5112, diff: -24.2675, fitted: 16889.9441, residual: -18.4329, z: -0.4813 },
  { obs: 52, date: '2026-02-21', idr: 16885.3471, diff: 13.8359, fitted: 16884.778, residual: 0.5691, z: 0.0117 },
  { obs: 53, date: '2026-02-22', idr: 16899.563, diff: 14.2159, fitted: 16899.0874, residual: 0.4755, z: 0.0093 },
  { obs: 54, date: '2026-02-23', idr: 16816.4491, diff: -83.1138, fitted: 16904.5546, residual: -88.1054, z: -2.2892 },
  { obs: 55, date: '2026-02-24', idr: 16826.2409, diff: 9.7918, fitted: 16822.7614, residual: 3.4795, z: 0.0872 },
  { obs: 56, date: '2026-02-25', idr: 16778.1176, diff: -48.1234, fitted: 16862.9771, residual: -84.8595, z: -2.2049 },
  { obs: 57, date: '2026-02-26', idr: 16768.1794, diff: -9.9382, fitted: 16771.3178, residual: -3.1384, z: -0.0845 },
  { obs: 58, date: '2026-02-27', idr: 16793.0141, diff: 24.8347, fitted: 16804.1641, residual: -11.1499, z: -0.2924 },
  { obs: 59, date: '2026-02-28', idr: 16778.2718, diff: -14.7423, fitted: 16789.9295, residual: -11.6577, z: -0.3055 },
  { obs: 60, date: '2026-03-01', idr: 16782.4262, diff: 4.1544, fitted: 16789.0289, residual: -6.6027, z: -0.1744 },
  { obs: 61, date: '2026-03-02', idr: 16866.8873, diff: 84.4611, fitted: 16792.3253, residual: 74.5621, z: 1.9316 },
  { obs: 62, date: '2026-03-03', idr: 16936.5942, diff: 69.7069, fitted: 16876.266, residual: 60.3283, z: 1.5623 },
  { obs: 63, date: '2026-03-04', idr: 16873.5943, diff: -62.9999, fitted: 16919.816, residual: -46.2217, z: -1.2024 },
  { obs: 64, date: '2026-03-05', idr: 16940.8461, diff: 67.2518, fitted: 16871.0447, residual: 69.8014, z: 1.8081 },
  { obs: 65, date: '2026-03-06', idr: 16953.583, diff: 12.7369, fitted: 16973.0404, residual: -19.4574, z: -0.5079 },
  { obs: 66, date: '2026-03-07', idr: 16913.322, diff: -40.2611, fitted: 16931.7399, residual: -18.418, z: -0.4809 },
  { obs: 67, date: '2026-03-08', idr: 16929.0529, diff: 15.731, fitted: 16936.7191, residual: -7.6662, z: -0.202 },
  { obs: 68, date: '2026-03-09', idr: 16932.608, diff: 3.5551, fitted: 16940.0144, residual: -7.4063, z: -0.1952 },
  { obs: 69, date: '2026-03-10', idr: 16838.3889, diff: -94.2192, fitted: 16940.1872, residual: -101.7983, z: -2.6445 },
  { obs: 70, date: '2026-03-11', idr: 16877.529, diff: 39.1401, fitted: 16845.9536, residual: 31.5755, z: 0.8163 },
  { obs: 71, date: '2026-03-12', idr: 16902.8721, diff: 25.3431, fitted: 16918.0954, residual: -15.2233, z: -0.3981 },
  { obs: 72, date: '2026-03-13', idr: 16945.8752, diff: 43.003, fitted: 16886.0079, residual: 59.8673, z: 1.5504 },
  { obs: 73, date: '2026-03-14', idr: 16934.9578, diff: -10.9174, fitted: 16963.8, residual: -28.8423, z: -0.7514 },
  { obs: 74, date: '2026-03-15', idr: 16939.7385, diff: 4.7807, fitted: 16920.4913, residual: 19.2472, z: 0.4964 },
  { obs: 75, date: '2026-03-16', idr: 16971.9103, diff: 32.1718, fitted: 16965.4127, residual: 6.4976, z: 0.1655 },
  { obs: 76, date: '2026-03-17', idr: 16971.6562, diff: -0.2541, fitted: 16969.4321, residual: 2.2241, z: 0.0547 },
  { obs: 77, date: '2026-03-18', idr: 16954.928, diff: -16.7283, fitted: 16979.9013, residual: -24.9733, z: -0.651 },
  { obs: 78, date: '2026-03-19', idr: 16953.5006, diff: -1.4274, fitted: 16962.4203, residual: -8.9197, z: -0.2345 },
  { obs: 79, date: '2026-03-20', idr: 16944.7007, diff: -8.7999, fitted: 16969.5716, residual: -24.8709, z: -0.6484 },
  { obs: 80, date: '2026-03-21', idr: 16977.3191, diff: 32.6184, fitted: 16951.5313, residual: 25.7878, z: 0.6661 },
  { obs: 81, date: '2026-03-22', idr: 16946.3732, diff: -30.9459, fitted: 16992.3433, residual: -45.97, z: -1.1959 },
  { obs: 82, date: '2026-03-23', idr: 16911.4866, diff: -34.8866, fitted: 16941.5124, residual: -30.0258, z: -0.7821 },
  { obs: 83, date: '2026-03-24', idr: 16919.9058, diff: 8.4191, fitted: 16937.3699, residual: -17.4641, z: -0.4562 },
  { obs: 84, date: '2026-03-25', idr: 16853.9097, diff: -65.9961, fitted: 16930.8911, residual: -76.9814, z: -2.0005 },
  { obs: 85, date: '2026-03-26', idr: 16912.8192, diff: 58.9095, fitted: 16862.0751, residual: 50.7441, z: 1.3136 },
  { obs: 86, date: '2026-03-27', idr: 16979.0821, diff: 66.2628, fitted: 16944.145, residual: 34.937, z: 0.9035 },
  { obs: 87, date: '2026-03-28', idr: 16949.0731, diff: -30.0089, fitted: 16960.0805, residual: -11.0074, z: -0.2887 },
  { obs: 88, date: '2026-03-29', idr: 16964.8434, diff: 15.7703, fitted: 16952.1114, residual: 12.732, z: 0.3273 },
  { obs: 89, date: '2026-03-30', idr: 17005.2099, diff: 40.3665, fitted: 16981.1443, residual: 24.0656, z: 0.6214 },
  { obs: 90, date: '2026-03-31', idr: 16987.2167, diff: -17.9932, fitted: 17007.5802, residual: -20.3635, z: -0.5314 },
  { obs: 91, date: '2026-04-01', idr: 16919.4066, diff: -67.8101, fitted: 16988.465, residual: -69.0584, z: -1.7949 },
  { obs: 92, date: '2026-04-02', idr: 16969.0022, diff: 49.5956, fitted: 16936.068, residual: 32.9342, z: 0.8515 },
  { obs: 93, date: '2026-04-03', idr: 17004.07, diff: 35.0678, fitted: 16997.0643, residual: 7.0056, z: 0.1787 },
  { obs: 94, date: '2026-04-04', idr: 17002.0746, diff: -1.9954, fitted: 16991.5857, residual: 10.4889, z: 0.2691 },
  { obs: 95, date: '2026-04-05', idr: 16994.9973, diff: -7.0773, fitted: 17012.1551, residual: -17.1578, z: -0.4482 },
  { obs: 96, date: '2026-04-06', idr: 17024.6869, diff: 29.6895, fitted: 16999.9632, residual: 24.7237, z: 0.6385 },
  { obs: 97, date: '2026-04-07', idr: 17066.2393, diff: 41.5525, fitted: 17039.8284, residual: 26.411, z: 0.6823 },
  { obs: 98, date: '2026-04-08', idr: 17023.0691, diff: -43.1703, fitted: 17063.8644, residual: -40.7953, z: -1.0616 },
  { obs: 99, date: '2026-04-09', idr: 17061.7305, diff: 38.6614, fitted: 17024.8897, residual: 36.8407, z: 0.9529 },
  { obs: 100, date: '2026-04-10', idr: 17092.4069, diff: 30.6764, fitted: 17086.9964, residual: 5.4104, z: 0.1373 },
  { obs: 101, date: '2026-04-11', idr: 17084.6964, diff: -7.7105, fitted: 17082.497, residual: 2.1994, z: 0.054 },
  { obs: 102, date: '2026-04-12', idr: 17085.4854, diff: 0.789, fitted: 17095.7134, residual: -10.228, z: -0.2684 },
  { obs: 103, date: '2026-04-13', idr: 17147.3276, diff: 61.8422, fitted: 17093.0561, residual: 54.2715, z: 1.4052 },
  { obs: 104, date: '2026-04-14', idr: 17134.5723, diff: -12.7553, fitted: 17159.4965, residual: -24.9242, z: -0.6498 },
  { obs: 105, date: '2026-04-15', idr: 17143.0143, diff: 8.442, fitted: 17122.6866, residual: 20.3277, z: 0.5244 },
  { obs: 106, date: '2026-04-16', idr: 17146.8753, diff: 3.861, fitted: 17166.6504, residual: -19.7751, z: -0.5162 },
  { obs: 107, date: '2026-04-17', idr: 17088.4405, diff: -58.4348, fitted: 17144.1892, residual: -55.7487, z: -1.4496 },
  { obs: 108, date: '2026-04-18', idr: 17155.9153, diff: 67.4749, fitted: 17104.5937, residual: 51.3217, z: 1.3286 },
  { obs: 109, date: '2026-04-19', idr: 17148.671, diff: -7.2444, fitted: 17179.9637, residual: -31.2927, z: -0.815 },
  { obs: 110, date: '2026-04-20', idr: 17131.7738, diff: -16.8972, fitted: 17131.4089, residual: 0.3649, z: 0.0064 },
  { obs: 111, date: '2026-04-21', idr: 17141.0591, diff: 9.2853, fitted: 17156.7979, residual: -15.7388, z: -0.4114 },
  { obs: 112, date: '2026-04-22', idr: 17215.5032, diff: 74.444, fitted: 17144.1108, residual: 71.3924, z: 1.8494 },
  { obs: 113, date: '2026-04-23', idr: 17288.3633, diff: 72.8601, fitted: 17229.4838, residual: 58.8795, z: 1.5247 },
  { obs: 114, date: '2026-04-24', idr: 17244.023, diff: -44.3403, fitted: 17271.3495, residual: -27.3265, z: -0.7121 },
  { obs: 115, date: '2026-04-25', idr: 17285.2319, diff: 41.2089, fitted: 17241.7951, residual: 43.4368, z: 1.124 },
  { obs: 116, date: '2026-04-26', idr: 17266.061, diff: -19.1708, fitted: 17310.6331, residual: -44.5721, z: -1.1596 },
  { obs: 117, date: '2026-04-27', idr: 17208.1415, diff: -57.9195, fitted: 17255.0913, residual: -46.9498, z: -1.2213 },
  { obs: 118, date: '2026-04-28', idr: 17258.1782, diff: 50.0367, fitted: 17235.7371, residual: 22.4411, z: 0.5792 },
  { obs: 119, date: '2026-04-29', idr: 17374.6929, diff: 116.5147, fitted: 17275.5042, residual: 99.1887, z: 2.5707 },
  { obs: 120, date: '2026-04-30', idr: 17337.4926, diff: -37.2003, fitted: 17370.0604, residual: -32.5678, z: -0.8481 },
  { obs: 121, date: '2026-05-01', idr: 17316.7976, diff: -20.695, fitted: 17315.236, residual: 1.5615, z: 0.0375 },
  { obs: 122, date: '2026-05-02', idr: 17329.0983, diff: 12.3008, fitted: 17348.8298, residual: -19.7315, z: -0.515 },
  { obs: 123, date: '2026-05-03', idr: 17327.4495, diff: -1.6488, fitted: 17331.5227, residual: -4.0732, z: -0.1087 },
  { obs: 124, date: '2026-05-04', idr: 17417.8057, diff: 90.3562, fitted: 17341.7814, residual: 76.0243, z: 1.9696 },
  { obs: 125, date: '2026-05-05', idr: 17393.2548, diff: -24.5508, fitted: 17425.2674, residual: -32.0126, z: -0.8337 },
  { obs: 126, date: '2026-05-06', idr: 17345.7338, diff: -47.5211, fitted: 17374.9691, residual: -29.2353, z: -0.7616 },
  { obs: 127, date: '2026-05-07', idr: 17315.352, diff: -30.3818, fitted: 17373.945, residual: -58.593, z: -1.5234 },
  { obs: 128, date: '2026-05-08', idr: 17351.7428, diff: 36.3908, fitted: 17327.3818, residual: 24.361, z: 0.6291 },
  { obs: 129, date: '2026-05-09', idr: 17372.6358, diff: 20.893, fitted: 17375.0244, residual: -2.3886, z: -0.065 },
  { obs: 130, date: '2026-05-10', idr: 17376.2374, diff: 3.6015, fitted: 17364.2623, residual: 11.975, z: 0.3077 },
  { obs: 131, date: '2026-05-11', idr: 17423.3079, diff: 47.0706, fitted: 17388.2462, residual: 35.0617, z: 0.9067 },
  { obs: 132, date: '2026-05-12', idr: 17526.5121, diff: 103.2041, fitted: 17427.2737, residual: 99.2384, z: 2.5719 },
  { obs: 133, date: '2026-05-13', idr: 17501.4274, diff: -25.0847, fitted: 17525.8281, residual: -24.4007, z: -0.6362 },
  { obs: 134, date: '2026-05-14', idr: 17531.1927, diff: 29.7654, fitted: 17481.0089, residual: 50.1838, z: 1.2991 },
  { obs: 135, date: '2026-05-15', idr: 17589.7973, diff: 58.6046, fitted: 17561.2752, residual: 28.5221, z: 0.737 },
  { obs: 136, date: '2026-05-16', idr: 17526.6881, diff: -63.1091, fitted: 17578.1031, residual: -51.4149, z: -1.3371 },
  { obs: 137, date: '2026-05-17', idr: 17573.8288, diff: 47.1406, fitted: 17531.1533, residual: 42.6754, z: 1.1043 },
  { obs: 138, date: '2026-05-18', idr: 17690.3621, diff: 116.5333, fitted: 17602.9569, residual: 87.4052, z: 2.2649 },
  { obs: 139, date: '2026-05-19', idr: 17733.757, diff: 43.3949, fitted: 17678.3, residual: 55.4569, z: 1.4359 },
  { obs: 140, date: '2026-05-20', idr: 17699.9937, diff: -33.7632, fitted: 17719.4565, residual: -19.4628, z: -0.5081 },
  { obs: 141, date: '2026-05-21', idr: 17674.1998, diff: -25.7939, fitted: 17701.2046, residual: -27.0048, z: -0.7038 },
  { obs: 142, date: '2026-05-22', idr: 17695.8537, diff: 21.6539, fitted: 17695.5015, residual: 0.3522, z: 0.0061 },
  { obs: 143, date: '2026-05-23', idr: 17700.0001, diff: 4.1464, fitted: 17709.7521, residual: -9.752, z: -0.2561 },
  { obs: 144, date: '2026-05-24', idr: 17699.3463, diff: -0.6538, fitted: 17703.7337, residual: -4.3874, z: -0.1169 },
  { obs: 145, date: '2026-05-25', idr: 17722.9531, diff: 23.6068, fitted: 17710.2321, residual: 12.721, z: 0.327 },
  { obs: 146, date: '2026-05-26', idr: 17832.7161, diff: 109.763, fitted: 17730.9456, residual: 101.7705, z: 2.6376 },
  { obs: 147, date: '2026-05-27', idr: 17834.746, diff: 2.0299, fitted: 17837.1558, residual: -2.4098, z: -0.0656 },
  { obs: 148, date: '2026-05-28', idr: 17819.288, diff: -15.4581, fitted: 17810.7566, residual: 8.5313, z: 0.2183 }
];

/** First-Differenced Series ACF & PACF (Lags 1..21) */
export const ACF_PACF = [
  { lag: 1, acf: -0.02839, pacf: -0.02839 },
  { lag: 2, acf: -0.32821, pacf: -0.32928 },
  { lag: 3, acf: 0.15694, pacf: 0.15177 },
  { lag: 4, acf: 0.05965, pacf: -0.05074 },
  { lag: 5, acf: -0.13502, pacf: -0.03949 },
  { lag: 6, acf: 0.01102, pacf: -0.00687 },
  { lag: 7, acf: 0.08314, pacf: 0.02832 },
  { lag: 8, acf: -0.06431, pacf: -0.04227 },
  { lag: 9, acf: 0.00007, pacf: 0.03783 },
  { lag: 10, acf: 0.02419, pacf: -0.03397 },
  { lag: 11, acf: 0.02239, pacf: 0.05767 },
  { lag: 12, acf: -0.07042, pacf: -0.08523 },
  { lag: 13, acf: 0.08997, pacf: 0.12985 },
  { lag: 14, acf: 0.05259, pacf: -0.01122 },
  { lag: 15, acf: 0.01472, pacf: 0.1246 },
  { lag: 16, acf: 0.12074, pacf: 0.12251 },
  { lag: 17, acf: -0.10489, pacf: -0.09793 },
  { lag: 18, acf: -0.07786, pacf: -0.00037 },
  { lag: 19, acf: 0.13148, pacf: 0.06097 },
  { lag: 20, acf: 0.01773, pacf: 0.0006 },
  { lag: 21, acf: -0.15204, pacf: -0.05836 }
];

/** Residual QQ-Plot Coordinates (Sorted by Theoretical Normal Quantile) */
export const QQ_POINTS = [
  { obs: 69, date: '2026-03-10', theoretical: -2.7086, sample: -101.7983 },
  { obs: 22, date: '2026-01-22', theoretical: -2.32131, sample: -93.817 },
  { obs: 54, date: '2026-02-23', theoretical: -2.12264, sample: -88.1054 },
  { obs: 56, date: '2026-02-25', theoretical: -1.98363, sample: -84.8595 },
  { obs: 84, date: '2026-03-25', theoretical: -1.87487, sample: -76.9814 },
  { obs: 26, date: '2026-01-26', theoretical: -1.78461, sample: -76.9253 },
  { obs: 91, date: '2026-04-01', theoretical: -1.70692, sample: -69.0584 },
  { obs: 27, date: '2026-01-27', theoretical: -1.63834, sample: -58.6964 },
  { obs: 127, date: '2026-05-07', theoretical: -1.5767, sample: -58.593 },
  { obs: 107, date: '2026-04-17', theoretical: -1.52053, sample: -55.7487 },
  { obs: 40, date: '2026-02-09', theoretical: -1.46878, sample: -53.7438 },
  { obs: 23, date: '2026-01-23', theoretical: -1.4207, sample: -53.7153 },
  { obs: 136, date: '2026-05-16', theoretical: -1.37569, sample: -51.4149 },
  { obs: 41, date: '2026-02-10', theoretical: -1.3333, sample: -48.1986 },
  { obs: 117, date: '2026-04-27', theoretical: -1.29319, sample: -46.9498 },
  { obs: 63, date: '2026-03-04', theoretical: -1.25505, sample: -46.2217 },
  { obs: 81, date: '2026-03-22', theoretical: -1.21866, sample: -45.97 },
  { obs: 116, date: '2026-04-26', theoretical: -1.18381, sample: -44.5721 },
  { obs: 98, date: '2026-04-08', theoretical: -1.15035, sample: -40.7953 },
  { obs: 34, date: '2026-02-03', theoretical: -1.11813, sample: -38.8794 },
  { obs: 25, date: '2026-01-25', theoretical: -1.08702, sample: -36.1166 },
  { obs: 120, date: '2026-04-30', theoretical: -1.05694, sample: -32.5678 },
  { obs: 125, date: '2026-05-05', theoretical: -1.02778, sample: -32.0126 },
  { obs: 109, date: '2026-04-19', theoretical: -0.99947, sample: -31.2927 },
  { obs: 82, date: '2026-03-23', theoretical: -0.97194, sample: -30.0258 },
  { obs: 126, date: '2026-05-06', theoretical: -0.94513, sample: -29.2353 },
  { obs: 73, date: '2026-03-14', theoretical: -0.91898, sample: -28.8423 },
  { obs: 21, date: '2026-01-21', theoretical: -0.89344, sample: -27.7376 },
  { obs: 17, date: '2026-01-17', theoretical: -0.86847, sample: -27.4782 },
  { obs: 114, date: '2026-04-24', theoretical: -0.84404, sample: -27.3265 },
  { obs: 141, date: '2026-05-21', theoretical: -0.82009, sample: -27.0048 },
  { obs: 77, date: '2026-03-18', theoretical: -0.79661, sample: -24.9733 },
  { obs: 104, date: '2026-04-14', theoretical: -0.77356, sample: -24.9242 },
  { obs: 79, date: '2026-03-20', theoretical: -0.75092, sample: -24.8709 },
  { obs: 133, date: '2026-05-13', theoretical: -0.72865, sample: -24.4007 },
  { obs: 13, date: '2026-01-13', theoretical: -0.70674, sample: -21.826 },
  { obs: 20, date: '2026-01-20', theoretical: -0.68516, sample: -20.7955 },
  { obs: 90, date: '2026-03-31', theoretical: -0.6639, sample: -20.3635 },
  { obs: 106, date: '2026-04-16', theoretical: -0.64293, sample: -19.7751 },
  { obs: 122, date: '2026-05-02', theoretical: -0.62224, sample: -19.7315 },
  { obs: 140, date: '2026-05-20', theoretical: -0.60181, sample: -19.4628 },
  { obs: 65, date: '2026-03-06', theoretical: -0.58164, sample: -19.4574 },
  { obs: 51, date: '2026-02-20', theoretical: -0.56169, sample: -18.4329 },
  { obs: 66, date: '2026-03-07', theoretical: -0.54197, sample: -18.418 },
  { obs: 10, date: '2026-01-10', theoretical: -0.52246, sample: -18.3308 },
  { obs: 83, date: '2026-03-24', theoretical: -0.50314, sample: -17.4641 },
  { obs: 95, date: '2026-04-05', theoretical: -0.48401, sample: -17.1578 },
  { obs: 39, date: '2026-02-08', theoretical: -0.46506, sample: -16.5014 },
  { obs: 111, date: '2026-04-21', theoretical: -0.44627, sample: -15.7388 },
  { obs: 71, date: '2026-03-12', theoretical: -0.42763, sample: -15.2233 },
  { obs: 37, date: '2026-02-06', theoretical: -0.40915, sample: -12.289 },
  { obs: 32, date: '2026-02-01', theoretical: -0.3908, sample: -12.2786 },
  { obs: 59, date: '2026-02-28', theoretical: -0.37258, sample: -11.6577 },
  { obs: 58, date: '2026-02-27', theoretical: -0.35449, sample: -11.1499 },
  { obs: 87, date: '2026-03-28', theoretical: -0.33651, sample: -11.0074 },
  { obs: 46, date: '2026-02-15', theoretical: -0.31864, sample: -10.8871 },
  { obs: 102, date: '2026-04-12', theoretical: -0.30087, sample: -10.228 },
  { obs: 143, date: '2026-05-23', theoretical: -0.2832, sample: -9.752 },
  { obs: 47, date: '2026-02-16', theoretical: -0.26561, sample: -9.0933 },
  { obs: 78, date: '2026-03-19', theoretical: -0.2481, sample: -8.9197 },
  { obs: 3, date: '2026-01-03', theoretical: -0.23067, sample: -8.3136 },
  { obs: 67, date: '2026-03-08', theoretical: -0.21332, sample: -7.6662 },
  { obs: 68, date: '2026-03-09', theoretical: -0.19602, sample: -7.4063 },
  { obs: 18, date: '2026-01-18', theoretical: -0.17878, sample: -7.3912 },
  { obs: 6, date: '2026-01-06', theoretical: -0.1616, sample: -7.1012 },
  { obs: 60, date: '2026-03-01', theoretical: -0.14446, sample: -6.6027 },
  { obs: 30, date: '2026-01-30', theoretical: -0.12737, sample: -6.3477 },
  { obs: 14, date: '2026-01-14', theoretical: -0.11031, sample: -6.1227 },
  { obs: 4, date: '2026-01-04', theoretical: -0.09329, sample: -5.0421 },
  { obs: 33, date: '2026-02-02', theoretical: -0.07629, sample: -4.404 },
  { obs: 144, date: '2026-05-24', theoretical: -0.05931, sample: -4.3874 },
  { obs: 123, date: '2026-05-03', theoretical: -0.04235, sample: -4.0732 },
  { obs: 57, date: '2026-02-26', theoretical: -0.02541, sample: -3.1384 },
  { obs: 45, date: '2026-02-14', theoretical: -0.00847, sample: -2.6685 },
  { obs: 147, date: '2026-05-27', theoretical: 0.00847, sample: -2.4098 },
  { obs: 129, date: '2026-05-09', theoretical: 0.02541, sample: -2.3886 },
  { obs: 24, date: '2026-01-24', theoretical: 0.04235, sample: -1.0664 },
  { obs: 31, date: '2026-01-31', theoretical: 0.05931, sample: -0.2419 },
  { obs: 50, date: '2026-02-19', theoretical: 0.07629, sample: -0.1456 },
  { obs: 142, date: '2026-05-22', theoretical: 0.09329, sample: 0.3522 },
  { obs: 110, date: '2026-04-20', theoretical: 0.11031, sample: 0.3649 },
  { obs: 53, date: '2026-02-22', theoretical: 0.12737, sample: 0.4755 },
  { obs: 52, date: '2026-02-21', theoretical: 0.14446, sample: 0.5691 },
  { obs: 121, date: '2026-05-01', theoretical: 0.1616, sample: 1.5615 },
  { obs: 42, date: '2026-02-11', theoretical: 0.17878, sample: 1.7245 },
  { obs: 101, date: '2026-04-11', theoretical: 0.19602, sample: 2.1994 },
  { obs: 76, date: '2026-03-17', theoretical: 0.21332, sample: 2.2241 },
  { obs: 48, date: '2026-02-17', theoretical: 0.23067, sample: 2.2608 },
  { obs: 38, date: '2026-02-07', theoretical: 0.2481, sample: 3.2992 },
  { obs: 55, date: '2026-02-24', theoretical: 0.26561, sample: 3.4795 },
  { obs: 2, date: '2026-01-02', theoretical: 0.2832, sample: 4.459 },
  { obs: 100, date: '2026-04-10', theoretical: 0.30087, sample: 5.4104 },
  { obs: 11, date: '2026-01-11', theoretical: 0.31864, sample: 6.3898 },
  { obs: 75, date: '2026-03-16', theoretical: 0.33651, sample: 6.4976 },
  { obs: 93, date: '2026-04-03', theoretical: 0.35449, sample: 7.0056 },
  { obs: 148, date: '2026-05-28', theoretical: 0.37258, sample: 8.5313 },
  { obs: 94, date: '2026-04-04', theoretical: 0.3908, sample: 10.4889 },
  { obs: 43, date: '2026-02-12', theoretical: 0.40915, sample: 10.5562 },
  { obs: 7, date: '2026-01-07', theoretical: 0.42763, sample: 10.9893 },
  { obs: 130, date: '2026-05-10', theoretical: 0.44627, sample: 11.975 },
  { obs: 145, date: '2026-05-25', theoretical: 0.46506, sample: 12.721 },
  { obs: 88, date: '2026-03-29', theoretical: 0.48401, sample: 12.732 },
  { obs: 44, date: '2026-02-13', theoretical: 0.50314, sample: 13.393 },
  { obs: 16, date: '2026-01-16', theoretical: 0.52246, sample: 14.0622 },
  { obs: 1, date: '2026-01-01', theoretical: 0.54197, sample: 16.6918 },
  { obs: 29, date: '2026-01-29', theoretical: 0.56169, sample: 16.9704 },
  { obs: 74, date: '2026-03-15', theoretical: 0.58164, sample: 19.2472 },
  { obs: 105, date: '2026-04-15', theoretical: 0.60181, sample: 20.3277 },
  { obs: 9, date: '2026-01-09', theoretical: 0.62224, sample: 21.5701 },
  { obs: 118, date: '2026-04-28', theoretical: 0.64293, sample: 22.4411 },
  { obs: 89, date: '2026-03-30', theoretical: 0.6639, sample: 24.0656 },
  { obs: 128, date: '2026-05-08', theoretical: 0.68516, sample: 24.361 },
  { obs: 96, date: '2026-04-06', theoretical: 0.70674, sample: 24.7237 },
  { obs: 15, date: '2026-01-15', theoretical: 0.72865, sample: 25.2982 },
  { obs: 80, date: '2026-03-21', theoretical: 0.75092, sample: 25.7878 },
  { obs: 97, date: '2026-04-07', theoretical: 0.77356, sample: 26.411 },
  { obs: 5, date: '2026-01-05', theoretical: 0.79661, sample: 27.2608 },
  { obs: 135, date: '2026-05-15', theoretical: 0.82009, sample: 28.5221 },
  { obs: 28, date: '2026-01-28', theoretical: 0.84404, sample: 31.379 },
  { obs: 70, date: '2026-03-11', theoretical: 0.86847, sample: 31.5755 },
  { obs: 92, date: '2026-04-02', theoretical: 0.89344, sample: 32.9342 },
  { obs: 35, date: '2026-02-04', theoretical: 0.91898, sample: 33.9717 },
  { obs: 86, date: '2026-03-27', theoretical: 0.94513, sample: 34.937 },
  { obs: 131, date: '2026-05-11', theoretical: 0.97194, sample: 35.0617 },
  { obs: 12, date: '2026-01-12', theoretical: 0.99947, sample: 35.1634 },
  { obs: 99, date: '2026-04-09', theoretical: 1.02778, sample: 36.8407 },
  { obs: 8, date: '2026-01-08', theoretical: 1.05694, sample: 39.2838 },
  { obs: 49, date: '2026-02-18', theoretical: 1.08702, sample: 42.183 },
  { obs: 137, date: '2026-05-17', theoretical: 1.11813, sample: 42.6754 },
  { obs: 115, date: '2026-04-25', theoretical: 1.15035, sample: 43.4368 },
  { obs: 36, date: '2026-02-05', theoretical: 1.18381, sample: 47.6603 },
  { obs: 134, date: '2026-05-14', theoretical: 1.21866, sample: 50.1838 },
  { obs: 85, date: '2026-03-26', theoretical: 1.25505, sample: 50.7441 },
  { obs: 108, date: '2026-04-18', theoretical: 1.29319, sample: 51.3217 },
  { obs: 103, date: '2026-04-13', theoretical: 1.3333, sample: 54.2715 },
  { obs: 139, date: '2026-05-19', theoretical: 1.37569, sample: 55.4569 },
  { obs: 113, date: '2026-04-23', theoretical: 1.4207, sample: 58.8795 },
  { obs: 72, date: '2026-03-13', theoretical: 1.46878, sample: 59.8673 },
  { obs: 62, date: '2026-03-03', theoretical: 1.52053, sample: 60.3283 },
  { obs: 19, date: '2026-01-19', theoretical: 1.5767, sample: 69.1643 },
  { obs: 64, date: '2026-03-05', theoretical: 1.63834, sample: 69.8014 },
  { obs: 112, date: '2026-04-22', theoretical: 1.70692, sample: 71.3924 },
  { obs: 61, date: '2026-03-02', theoretical: 1.78461, sample: 74.5621 },
  { obs: 124, date: '2026-05-04', theoretical: 1.87487, sample: 76.0243 },
  { obs: 138, date: '2026-05-18', theoretical: 1.98363, sample: 87.4052 },
  { obs: 119, date: '2026-04-29', theoretical: 2.12264, sample: 99.1887 },
  { obs: 132, date: '2026-05-12', theoretical: 2.32131, sample: 99.2384 },
  { obs: 146, date: '2026-05-26', theoretical: 2.7086, sample: 101.7705 }
];

/** Exact 30-Day Forward Forecast from outputs/tables/forecast_30d.csv */
export const FORECAST_30D = [
  { h: 1, date: '2026-05-29', point: 17841.8803, lo80: 17791.8039, hi80: 17891.9567, lo95: 17765.295, hi95: 17918.4656 },
  { h: 2, date: '2026-05-30', point: 17846.4514, lo80: 17775.1035, hi80: 17917.7993, lo95: 17737.3342, hi95: 17955.5686 },
  { h: 3, date: '2026-05-31', point: 17855.3247, lo80: 17776.1227, hi80: 17934.5266, lo95: 17734.1958, hi95: 17976.4536 },
  { h: 4, date: '2026-06-01', point: 17863.0267, lo80: 17773.7212, hi80: 17952.3322, lo95: 17726.4458, hi95: 17999.6076 },
  { h: 5, date: '2026-06-02', point: 17870.7287, lo80: 17772.3519, hi80: 17969.1055, lo95: 17720.2744, hi95: 18021.183 },
  { h: 6, date: '2026-06-03', point: 17878.4307, lo80: 17771.7512, hi80: 17985.1102, lo95: 17715.2785, hi95: 18041.5829 },
  { h: 7, date: '2026-06-04', point: 17886.1327, lo80: 17771.7516, hi80: 18000.5138, lo95: 17711.202, hi95: 18061.0634 },
  { h: 8, date: '2026-06-05', point: 17893.8347, lo80: 17772.2389, hi80: 18015.4305, lo95: 17707.8699, hi95: 18079.7995 },
  { h: 9, date: '2026-06-06', point: 17901.5367, lo80: 17773.1308, hi80: 18029.9426, lo95: 17705.1569, hi95: 18097.9165 },
  { h: 10, date: '2026-06-07', point: 17909.2387, lo80: 17774.3662, hi80: 18044.1112, lo95: 17702.969, hi95: 18115.5084 },
  { h: 11, date: '2026-06-08', point: 17916.9407, lo80: 17775.8978, hi80: 18057.9836, lo95: 17701.2342, hi95: 18132.6472 },
  { h: 12, date: '2026-06-09', point: 17924.6427, lo80: 17777.6882, hi80: 18071.5972, lo95: 17699.8952, hi95: 18149.3902 },
  { h: 13, date: '2026-06-10', point: 17932.3447, lo80: 17779.7074, hi80: 18084.982, lo95: 17698.9061, hi95: 18165.7833 },
  { h: 14, date: '2026-06-11', point: 17940.0467, lo80: 17781.9307, hi80: 18098.1627, lo95: 17698.2292, hi95: 18181.8642 },
  { h: 15, date: '2026-06-12', point: 17947.7487, lo80: 17784.3376, hi80: 18111.1598, lo95: 17697.833, hi95: 18197.6644 },
  { h: 16, date: '2026-06-13', point: 17955.4507, lo80: 17786.9108, hi80: 18123.9906, lo95: 17697.6911, hi95: 18213.2103 },
  { h: 17, date: '2026-06-14', point: 17963.1527, lo80: 17789.6355, hi80: 18136.6699, lo95: 17697.781, hi95: 18228.5244 },
  { h: 18, date: '2026-06-15', point: 17970.8547, lo80: 17792.499, hi80: 18149.2104, lo95: 17698.0832, hi95: 18243.6262 },
  { h: 19, date: '2026-06-16', point: 17978.5567, lo80: 17795.4904, hi80: 18161.623, lo95: 17698.581, hi95: 18258.5324 },
  { h: 20, date: '2026-06-17', point: 17986.2587, lo80: 17798.6, hi80: 18173.9174, lo95: 17699.2595, hi95: 18273.2579 },
  { h: 21, date: '2026-06-18', point: 17993.9607, lo80: 17801.8193, hi80: 18186.1021, lo95: 17700.1058, hi95: 18287.8156 },
  { h: 22, date: '2026-06-19', point: 18001.6627, lo80: 17805.1409, hi80: 18198.1845, lo95: 17701.1085, hi95: 18302.2169 },
  { h: 23, date: '2026-06-20', point: 18009.3647, lo80: 17808.558, hi80: 18210.1714, lo95: 17702.2573, hi95: 18316.4721 },
  { h: 24, date: '2026-06-21', point: 18017.0667, lo80: 17812.0646, hi80: 18222.0688, lo95: 17703.543, hi95: 18330.5904 },
  { h: 25, date: '2026-06-22', point: 18024.7687, lo80: 17815.6554, hi80: 18233.882, lo95: 17704.9575, hi95: 18344.5799 },
  { h: 26, date: '2026-06-23', point: 18032.4707, lo80: 17819.3254, hi80: 18245.616, lo95: 17706.4931, hi95: 18358.4483 },
  { h: 27, date: '2026-06-24', point: 18040.1727, lo80: 17823.0704, hi80: 18257.275, lo95: 17708.1433, hi95: 18372.2021 },
  { h: 28, date: '2026-06-25', point: 18047.8747, lo80: 17826.8861, hi80: 18268.8633, lo95: 17709.9019, hi95: 18385.8475 },
  { h: 29, date: '2026-06-26', point: 18055.5767, lo80: 17830.7691, hi80: 18280.3843, lo95: 17711.7631, hi95: 18399.3903 },
  { h: 30, date: '2026-06-27', point: 18063.2787, lo80: 17834.7158, hi80: 18291.8416, lo95: 17713.722, hi95: 18412.8354 }
];

/* ============================================================================
   Deterministic Statistical & Formatting Helpers
   ============================================================================ */

/** Abramowitz & Stegun approximation for standard normal CDF Φ(z) */
export function normalCdf(z) {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

/** Two-sided tail probability α = 2·(1 − Φ(k)) expressed in percentage (e.g., 4.55 at k = 2) */
export function twoSidedTailPct(k) {
  return 2 * (1 - normalCdf(Math.abs(k))) * 100;
}

/** Residual I-Chart control limits for arbitrary multiplier k */
export function computeSpcLimits(k = SPC_CONFIG.defaultK) {
  return {
    k,
    cl: SPC_CONFIG.cl,
    sd: SPC_CONFIG.sd,
    ucl: SPC_CONFIG.cl + k * SPC_CONFIG.sd,
    lcl: SPC_CONFIG.cl - k * SPC_CONFIG.sd
  };
}

/** Naive raw-level I-Chart control limits (demonstrates non-stationary SPC failure) */
export function computeNaiveLimits(k = SPC_CONFIG.defaultK) {
  return {
    k,
    cl: SPC_CONFIG.naiveCl,
    sd: SPC_CONFIG.naiveSd,
    ucl: SPC_CONFIG.naiveCl + k * SPC_CONFIG.naiveSd,
    lcl: SPC_CONFIG.naiveCl - k * SPC_CONFIG.naiveSd
  };
}

/** Filter observations by phase window */
export function filterSeriesByPhase(series = DAILY_SERIES, phase = 'all') {
  if (phase === 'phase1') return series.filter((d) => d.obs <= 84);
  if (phase === 'phase2') return series.filter((d) => d.obs >= 85);
  return series;
}

/** Return out-of-control observations for a given k·σ multiplier and phase window */
export function getOocSignals(series = DAILY_SERIES, k = SPC_CONFIG.defaultK, phase = 'all') {
  const { cl, ucl, lcl } = computeSpcLimits(k);
  return filterSeriesByPhase(series, phase)
    .filter((d) => d.residual > ucl || d.residual < lcl)
    .map((d) => ({
      ...d,
      direction: d.residual > cl ? 'depreciation' : 'appreciation',
      breachMargin: d.residual > ucl ? d.residual - ucl : lcl - d.residual
    }));
}

/** Format nominal IDR currency cleanly according to locale */
export function fmtIDR(val, decimals = 2, lang = 'id') {
  if (val === null || val === undefined || Number.isNaN(val)) return '—';
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  return `Rp${Number(val).toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}

/** Format plain numeric value according to locale */
export function fmtNum(val, decimals = 2, lang = 'id') {
  if (val === null || val === undefined || Number.isNaN(val)) return '—';
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  return Number(val).toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

/** Format signed numeric value with explicit + / − sign */
export function fmtSigned(val, decimals = 2, lang = 'id') {
  if (val === null || val === undefined || Number.isNaN(val)) return '—';
  const absFormatted = fmtNum(Math.abs(val), decimals, lang);
  if (val > 0) return `+${absFormatted}`;
  if (val < 0) return `−${absFormatted}`;
  return absFormatted;
}

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Format ISO date (YYYY-MM-DD) into compact localized label */
export function fmtDateShort(iso, lang = 'id', includeYear = false) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  const mon = (lang === 'id' ? MONTHS_ID : MONTHS_EN)[m - 1] || '';
  return includeYear ? `${d} ${mon} ${y}` : `${d} ${mon}`;
}

/** Find first forecast day where point estimate reaches or exceeds threshold */
export function findThresholdCrossing(threshold = 18000) {
  return FORECAST_30D.find((d) => d.point >= threshold) || null;
}
