'use client';

import React, { useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { motion } from 'framer-motion';
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaSyncAlt,
  FaDownload,
} from 'react-icons/fa';
import { Panel, CornerMarks } from '../decorative/decorative';
import { useTheme } from '@/providers/ThemeProvider';

function chartPalette() {
  const dark =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  if (dark) {
    return {
      INK: '#eaeaea',
      G700: '#a6a6a6',
      G500: '#a6a6a6',
      G400: '#828282',
      G300: '#333333',
      G200: '#262626',
      G100: '#1d1d1d',
      PAPER: '#0e0e0e',
    };
  }
  return {
    INK: '#141414',
    G700: '#585858',
    G500: '#585858',
    G400: '#828282',
    G300: '#e0e0e0',
    G200: '#eaeaea',
    G100: '#f6f6f6',
    PAPER: '#ffffff',
  };
}

function tooltipBase() {
  const { INK, PAPER } = chartPalette();
  return {
    backgroundColor: INK,
    borderWidth: 0,
    borderRadius: 0,
    padding: [6, 10] as [number, number],
    textStyle: { color: PAPER, fontSize: 11 },
    extraCssText: 'box-shadow:none;',
  };
}

function catAxisBase() {
  const { G300, G500 } = chartPalette();
  return {
    axisLine: { lineStyle: { color: G300 } },
    axisTick: { show: false },
    axisLabel: { color: G500, fontSize: 10 },
    splitLine: { show: false },
  };
}

function valAxisBase() {
  const { G500, G100 } = chartPalette();
  return {
    axisLine: { show: false },
    axisTick: { show: false },
    axisLabel: { color: G500, fontSize: 10 },
    splitLine: { lineStyle: { color: G100 } },
  };
}

// ---------------------------------------------------------------------------
// Mock analytical data — wire to your quality-scan API
// ---------------------------------------------------------------------------
const OVERALL_SCORE = 94;
const SAMPLE_SIZE = '482,048 rows (1% stratified sample of v14)';

const DIMENSIONS: { label: string; score: number; target: number }[] = [
  { label: 'Completeness', score: 98, target: 95 },
  { label: 'Validity', score: 95, target: 95 },
  { label: 'Consistency', score: 91, target: 95 },
  { label: 'Uniqueness', score: 99, target: 95 },
  { label: 'Timeliness', score: 88, target: 95 },
];

const SCORE_TREND: { version: string; score: number }[] = [
  { version: 'v8', score: 91 },
  { version: 'v9', score: 92 },
  { version: 'v10', score: 90 },
  { version: 'v11', score: 93 },
  { version: 'v12', score: 95 },
  { version: 'v13', score: 93 },
  { version: 'v14', score: 94 },
];

const COLUMN_COMPLETENESS: { field: string; pct: number }[] = [
  { field: 'drg_code', pct: 42.8 },
  { field: 'icd10_secondary', pct: 61.3 },
  { field: 'discharge_ts', pct: 97.2 },
  { field: 'icd10_primary', pct: 99.4 },
  { field: 'admission_ts', pct: 99.9 },
  { field: 'hospital_id', pct: 100 },
  { field: 'patient_hash', pct: 100 },
  { field: 'encounter_id', pct: 100 },
];

type NumericField = 'los_days' | 'total_charge_usd';

const FIELD_LABELS: Record<NumericField, string> = {
  los_days: 'LOS_DAYS',
  total_charge_usd: 'TOTAL_CHARGE_USD',
};

const FIELD_STATS: Record<
  NumericField,
  {
    unit: string;
    mean: number;
    median: number;
    std: number;
    min: number;
    max: number;
    p25: number;
    p75: number;
    p95: number;
    p99: number;
    outlierCount: string;
    outlierPct: string;
    zThreshold: number;
  }
> = {
  los_days: {
    unit: 'days',
    mean: 4.8,
    median: 3.5,
    std: 4.2,
    min: 0.25,
    max: 62.0,
    p25: 2.0,
    p75: 6.25,
    p95: 14.0,
    p99: 28.0,
    outlierCount: '3,214',
    outlierPct: '0.67%',
    zThreshold: 3,
  },
  total_charge_usd: {
    unit: 'USD',
    mean: 9842.3,
    median: 6210.0,
    std: 11204.5,
    min: 180.0,
    max: 248900.0,
    p25: 3100.0,
    p75: 12840.0,
    p95: 31200.0,
    p99: 68400.0,
    outlierCount: '2,891',
    outlierPct: '0.60%',
    zThreshold: 3,
  },
};

const FIELD_HISTOGRAM: Record<
  NumericField,
  { bins: string[]; counts: number[]; outlierFrom: number }
> = {
  los_days: {
    bins: ['0–2', '2–4', '4–6', '6–8', '8–10', '10–14', '14–21', '21–30', '30+'],
    counts: [148200, 132400, 84300, 51200, 28400, 21100, 11200, 4034, 1214],
    outlierFrom: 7, // index where bars are flagged as outlier zone
  },
  total_charge_usd: {
    bins: ['0–2k', '2–5k', '5–10k', '10–15k', '15–25k', '25–40k', '40–75k', '75–150k', '150k+'],
    counts: [61200, 145800, 128400, 68200, 41300, 22100, 9800, 3892, 1358],
    outlierFrom: 6,
  },
};

const CORR_VARS = ['los_days', 'total_charge_usd', 'readmit_90d'];
const CORR_MATRIX = [
  [1.0, 0.71, 0.34],
  [0.71, 1.0, 0.28],
  [0.34, 0.28, 1.0],
];

const TOP_ICD10: { code: string; label: string; pct: number }[] = [
  { code: 'I21.0', label: 'Acute MI, anterior wall', pct: 12.4 },
  { code: 'J18.9', label: 'Pneumonia, unspecified', pct: 9.8 },
  { code: 'E11.9', label: 'Type 2 diabetes, no complications', pct: 8.1 },
  { code: 'I50.0', label: 'Congestive heart failure', pct: 6.7 },
  { code: 'N18.3', label: 'CKD, stage 3', pct: 5.9 },
  { code: 'K80.2', label: 'Gallstones w/o cholecystitis', pct: 4.2 },
];

type Severity = 'pass' | 'warning' | 'fail';

const CHECKS: { label: string; detail: string; severity: Severity; affected?: string }[] = [
  {
    label: 'Primary key uniqueness',
    detail: 'encounter_id has no duplicate values',
    severity: 'pass',
  },
  {
    label: 'Referential integrity',
    detail: 'hospital_id resolves against hospital registry',
    severity: 'pass',
  },
  {
    label: 'Admission before discharge',
    detail: 'discharge_ts must not precede admission_ts',
    severity: 'pass',
  },
  {
    label: 'ICD-10 code format',
    detail: 'icd10_primary matches ^[A-Z][0-9]{2}(\\.[0-9]{1,2})?$',
    severity: 'pass',
  },
  {
    label: 'Currency normalization',
    detail: 'total_charge_usd consistently in USD',
    severity: 'pass',
  },
  {
    label: 'Future-dated records',
    detail: 'Rows with admission_ts later than ingestion date',
    severity: 'warning',
    affected: '342 rows',
  },
  {
    label: 'Statistical outliers — LOS_DAYS',
    detail: `Values beyond ${FIELD_STATS.los_days.zThreshold}σ from the mean`,
    severity: 'warning',
    affected: `${FIELD_STATS.los_days.outlierCount} rows (${FIELD_STATS.los_days.outlierPct})`,
  },
  {
    label: 'Duplicate encounters',
    detail: 'Same patient_hash + hospital_id + admission_ts combination',
    severity: 'fail',
    affected: '128 rows',
  },
];

const SEVERITY_META: Record<Severity, { icon: React.ReactNode; class: string; label: string }> = {
  pass: { icon: <FaCheckCircle />, class: 'text-foreground', label: 'Pass' },
  warning: { icon: <FaExclamationTriangle />, class: 'text-foreground-muted', label: 'Warning' },
  fail: { icon: <FaTimesCircle />, class: 'text-foreground', label: 'Fail' },
};

const OUTLIER_ROWS: {
  encounterId: string;
  field: string;
  value: string;
  zScore: string;
  reason: string;
}[] = [
  {
    encounterId: 'ENC-00481930',
    field: 'los_days',
    value: '48.00',
    zScore: '10.28',
    reason: 'LOS far exceeds cohort mean',
  },
  {
    encounterId: 'ENC-00477281',
    field: 'total_charge_usd',
    value: '248,900.00',
    zScore: '21.34',
    reason: 'Charge outlier, verify billing code',
  },
  {
    encounterId: 'ENC-00465102',
    field: 'los_days',
    value: '41.50',
    zScore: '8.73',
    reason: 'LOS far exceeds cohort mean',
  },
  {
    encounterId: 'ENC-00459817',
    field: 'duplicate',
    value: '—',
    zScore: '—',
    reason: 'Duplicate of ENC-00459812',
  },
  {
    encounterId: 'ENC-00452093',
    field: 'total_charge_usd',
    value: '192,400.00',
    zScore: '16.31',
    reason: 'Charge outlier, verify billing code',
  },
];

// ---------------------------------------------------------------------------
// Chart option builders
// ---------------------------------------------------------------------------
function gaugeOption(value: number) {
  const { INK, G300, G400 } = chartPalette();
  return {
    series: [
      {
        type: 'gauge',
        startAngle: 210,
        endAngle: -30,
        min: 0,
        max: 100,
        radius: '90%',
        axisLine: {
          lineStyle: {
            width: 8,
            color: [
              [0.6, G300],
              [0.85, G400],
              [1, INK],
            ],
          },
        },
        pointer: { show: false },
        progress: { show: true, width: 8, itemStyle: { color: INK } },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        anchor: { show: false },
        title: { show: false },
        detail: {
          valueAnimation: true,
          fontSize: 26,
          fontWeight: 300,
          color: INK,
          offsetCenter: [0, '0%'],
          formatter: '{value}',
        },
        data: [{ value }],
      },
    ],
  };
}

function radarOption() {
  const { INK, G500, G400, G200, G100, PAPER } = chartPalette();
  return {
    tooltip: { ...tooltipBase() },
    legend: {
      bottom: 0,
      icon: 'rect',
      itemWidth: 8,
      itemHeight: 8,
      textStyle: { color: G500, fontSize: 10 },
    },
    radar: {
      indicator: DIMENSIONS.map((d) => ({ name: d.label, max: 100 })),
      shape: 'polygon',
      radius: '62%',
      splitNumber: 4,
      axisName: { color: G500, fontSize: 10 },
      axisLine: { lineStyle: { color: G200 } },
      splitLine: { lineStyle: { color: G200 } },
      splitArea: { areaStyle: { color: [PAPER, G100] } },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: DIMENSIONS.map((d) => d.score),
            name: 'Current',
            lineStyle: { color: INK, width: 2 },
            itemStyle: { color: INK },
            areaStyle: { color: INK + '1f' },
          },
          {
            value: DIMENSIONS.map((d) => d.target),
            name: 'Target',
            lineStyle: { color: G400, width: 1, type: 'dashed' },
            itemStyle: { color: G400 },
            areaStyle: { opacity: 0 },
          },
        ],
      },
    ],
  };
}

function trendOption() {
  const { INK, G400, G500, PAPER } = chartPalette();
  const scores = SCORE_TREND.map((s) => s.score);
  const avg = Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10;
  return {
    tooltip: { ...tooltipBase(), trigger: 'axis' },
    grid: { left: 32, right: 16, top: 16, bottom: 24 },
    xAxis: {
      type: 'category',
      data: SCORE_TREND.map((s) => s.version),
      ...catAxisBase(),
    },
    yAxis: { type: 'value', min: 80, max: 100, ...valAxisBase() },
    series: [
      {
        type: 'line',
        data: scores,
        smooth: 0.3,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: INK, width: 2 },
        itemStyle: { color: INK, borderWidth: 2, borderColor: PAPER },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: INK + '1f' },
              { offset: 1, color: INK + '00' },
            ],
          },
        },
        markLine: {
          symbol: 'none',
          lineStyle: { color: G400, type: 'dashed', width: 1 },
          label: { color: G500, fontSize: 10, formatter: `avg ${avg}` },
          data: [{ yAxis: avg }],
        },
      },
    ],
  };
}

function completenessOption() {
  const { INK, G300, G400, G500, G700 } = chartPalette();
  const sorted = [...COLUMN_COMPLETENESS];
  return {
    tooltip: { ...tooltipBase(), trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 130, right: 40, top: 10, bottom: 20 },
    xAxis: { type: 'value', min: 0, max: 100, ...valAxisBase() },
    yAxis: {
      type: 'category',
      data: sorted.map((c) => c.field),
      axisLine: { lineStyle: { color: G300 } },
      axisTick: { show: false },
      axisLabel: { color: G700, fontSize: 10, fontFamily: 'monospace' },
    },
    series: [
      {
        type: 'bar',
        barWidth: 12,
        data: sorted.map((c) => ({
          value: c.pct,
          itemStyle: { color: c.pct >= 95 ? INK : c.pct >= 80 ? G500 : G300 },
        })),
        label: {
          show: true,
          position: 'right',
          formatter: '{c}%',
          color: G700,
          fontSize: 10,
        },
        markLine: {
          symbol: 'none',
          lineStyle: { color: G400, type: 'dashed', width: 1 },
          label: { formatter: 'target 95%', color: G500, fontSize: 9, position: 'insideEndTop' },
          data: [{ xAxis: 95 }],
        },
      },
    ],
  };
}

function histogramOption(field: NumericField) {
  const { INK, G300 } = chartPalette();
  const cats = catAxisBase();
  const h = FIELD_HISTOGRAM[field];
  return {
    tooltip: { ...tooltipBase(), trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 44, right: 16, top: 16, bottom: 28 },
    xAxis: {
      type: 'category',
      data: h.bins,
      ...cats,
      axisLabel: { ...cats.axisLabel, rotate: 0 },
    },
    yAxis: { type: 'value', ...valAxisBase() },
    series: [
      {
        type: 'bar',
        barWidth: '70%',
        data: h.counts.map((v, i) => ({
          value: v,
          itemStyle: { color: i >= h.outlierFrom ? G300 : INK },
        })),
      },
    ],
  };
}

function correlationOption() {
  const { INK, G100, G300, G400, G500, PAPER } = chartPalette();
  const data: [number, number, number][] = [];
  CORR_MATRIX.forEach((row, y) => row.forEach((v, x) => data.push([x, y, v])));
  return {
    tooltip: {
      ...tooltipBase(),
      formatter: (p: { data: [number, number, number] }) =>
        `${CORR_VARS[p.data[0]]} × ${CORR_VARS[p.data[1]]}<br/>r = ${p.data[2].toFixed(2)}`,
    },
    grid: { left: 110, right: 20, top: 10, bottom: 60 },
    xAxis: {
      type: 'category',
      data: CORR_VARS,
      splitArea: { show: false },
      axisLine: { lineStyle: { color: G300 } },
      axisTick: { show: false },
      axisLabel: { color: G500, fontSize: 9, rotate: 20 },
    },
    yAxis: {
      type: 'category',
      data: CORR_VARS,
      splitArea: { show: false },
      axisLine: { lineStyle: { color: G300 } },
      axisTick: { show: false },
      axisLabel: { color: G500, fontSize: 9 },
    },
    visualMap: {
      show: false,
      min: -1,
      max: 1,
      inRange: { color: [G100, G400, INK] },
    },
    series: [
      {
        type: 'heatmap',
        data,
        itemStyle: { borderColor: PAPER, borderWidth: 2 },
      },
    ],
  };
}

function icd10Option() {
  const { INK, G300, G700 } = chartPalette();
  const vals = valAxisBase();
  const sorted = [...TOP_ICD10].sort((a, b) => a.pct - b.pct);
  return {
    tooltip: { ...tooltipBase(), trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 60, right: 40, top: 10, bottom: 20 },
    xAxis: {
      type: 'value',
      ...vals,
      axisLabel: { ...vals.axisLabel, formatter: '{value}%' },
    },
    yAxis: {
      type: 'category',
      data: sorted.map((c) => c.code),
      axisLine: { lineStyle: { color: G300 } },
      axisTick: { show: false },
      axisLabel: { color: G700, fontSize: 10, fontFamily: 'monospace' },
    },
    series: [
      {
        type: 'bar',
        barWidth: 12,
        data: sorted.map((c) => c.pct),
        itemStyle: { color: INK },
        label: { show: true, position: 'right', formatter: '{c}%', color: G700, fontSize: 10 },
      },
    ],
  };
}

// ---------------------------------------------------------------------------
const StatCell = ({ label, value }: { label: string; value: string }) => (
  <div className="border border-border px-3 py-2">
    <p className="text-[9px] tracking-widest text-foreground-muted">{label}</p>
    <p className="text-sm font-mono tabular-nums mt-0.5">{value}</p>
  </div>
);

const fadeUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
};

const QualityReportTab = () => {
  const { theme } = useTheme();
  const [field, setField] = useState<NumericField>('los_days');
  const stats = FIELD_STATS[field];

  const gaugeOpt = useMemo(() => gaugeOption(OVERALL_SCORE), [theme]);
  const radarOpt = useMemo(() => radarOption(), [theme]);
  const trendOpt = useMemo(() => trendOption(), [theme]);
  const completenessOpt = useMemo(() => completenessOption(), [theme]);
  const histOpt = useMemo(() => histogramOption(field), [field, theme]);
  const corrOpt = useMemo(() => correlationOption(), [theme]);
  const icdOpt = useMemo(() => icd10Option(), [theme]);

  return (
    <div className="flex flex-col gap-y-6">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-foreground-muted">
          Sample basis: <span className="text-foreground">{SAMPLE_SIZE}</span>
        </p>
        <div className="flex items-center gap-x-2">
          <button className="flex items-center gap-x-1.5 text-xs text-foreground-muted hover:text-foreground transition-colors">
            <FaDownload className="text-[10px]" />
            Export report (CSV)
          </button>
          <button className="flex items-center gap-x-1.5 text-xs px-2.5 py-1 border border-border hover:border-foreground hover:text-foreground text-foreground-muted transition-colors">
            <FaSyncAlt className="text-[10px]" />
            Rescan
          </button>
        </div>
      </div>

      {/* Row 1 — overview */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.35 }}
        className="grid grid-cols-1 lg:grid-cols-[220px_1fr_1fr] gap-4"
      >
        <div className="relative border border-border p-4 flex flex-col items-center justify-center">
          <CornerMarks />
          <ReactECharts option={gaugeOpt} style={{ height: 150, width: 150 }} />
          <p className="text-[10px] tracking-widest text-foreground-muted mt-1">OVERALL SCORE</p>
          <p className="text-[10px] text-foreground-muted mt-1">Last scanned 2026-01-15 04:00</p>
        </div>

        <Panel title="SCORE BY DIMENSION">
          <ReactECharts option={radarOpt} style={{ height: 220 }} />
        </Panel>

        <Panel title="QUALITY SCORE TREND (v8–v14)">
          <ReactECharts option={trendOpt} style={{ height: 220 }} />
        </Panel>
      </motion.div>

      {/* Row 2 — completeness */}
      <motion.div {...fadeUp} transition={{ duration: 0.35, delay: 0.05 }}>
        <Panel title="COLUMN COMPLETENESS">
          <ReactECharts option={completenessOpt} style={{ height: 260 }} />
        </Panel>
      </motion.div>

      {/* Row 3 — distribution + correlation */}
      <motion.div
        {...fadeUp}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        <Panel
          title="DISTRIBUTION"
          action={
            <select
              value={field}
              onChange={(e) => setField(e.target.value as NumericField)}
              className="text-[10px] border border-border px-2 py-1 bg-surface focus:outline-none focus:border-foreground"
            >
              {(Object.keys(FIELD_LABELS) as NumericField[]).map((f) => (
                <option key={f} value={f}>
                  {FIELD_LABELS[f]}
                </option>
              ))}
            </select>
          }
        >
          <ReactECharts option={histOpt} style={{ height: 190 }} />
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-3">
            <StatCell label="MEAN" value={stats.mean.toLocaleString()} />
            <StatCell label="MEDIAN" value={stats.median.toLocaleString()} />
            <StatCell label="STD DEV" value={stats.std.toLocaleString()} />
            <StatCell label="P95" value={stats.p95.toLocaleString()} />
            <StatCell label="P99" value={stats.p99.toLocaleString()} />
          </div>
          <p className="text-[10px] text-foreground-muted mt-2">
            Range {stats.min.toLocaleString()}–{stats.max.toLocaleString()} {stats.unit} · gray bins
            beyond {stats.zThreshold}σ flagged as outliers ({stats.outlierCount} rows,{' '}
            {stats.outlierPct})
          </p>
        </Panel>

        <Panel title="FIELD CORRELATION (PEARSON r)">
          <ReactECharts option={corrOpt} style={{ height: 190 }} />
          <div className="flex flex-col gap-y-1 mt-3 text-[10px] text-foreground-muted">
            <p>los_days × total_charge_usd = 0.71 — longer stays track closely with cost</p>
            <p>los_days × readmit_90d = 0.34 — weak positive association with readmission</p>
            <p>total_charge_usd × readmit_90d = 0.28 — weak positive association</p>
          </div>
        </Panel>
      </motion.div>

      {/* Row 4 — categorical distribution */}
      <motion.div {...fadeUp} transition={{ duration: 0.35, delay: 0.15 }}>
        <Panel title="TOP ICD-10 PRIMARY CODES">
          <ReactECharts option={icdOpt} style={{ height: 220 }} />
        </Panel>
      </motion.div>

      {/* Row 5 — outlier table */}
      <motion.div {...fadeUp} transition={{ duration: 0.35, delay: 0.2 }}>
        <Panel
          title="FLAGGED OUTLIERS"
          action={<span className="text-[10px] text-foreground-muted">{OUTLIER_ROWS.length} shown</span>}
        >
          <div className="overflow-x-auto -mx-4">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-left text-[9px] tracking-widest text-foreground-muted border-b border-border">
                  <th className="px-4 py-2 font-medium">ENCOUNTER_ID</th>
                  <th className="px-4 py-2 font-medium">FIELD</th>
                  <th className="px-4 py-2 font-medium">VALUE</th>
                  <th className="px-4 py-2 font-medium">Z-SCORE</th>
                  <th className="px-4 py-2 font-medium">REASON</th>
                </tr>
              </thead>
              <tbody>
                {OUTLIER_ROWS.map((r) => (
                  <tr
                    key={r.encounterId}
                    className="border-b border-neutral-50 hover:bg-surface-secondary"
                  >
                    <td className="px-4 py-2 font-jetbrains text-foreground whitespace-nowrap">
                      {r.encounterId}
                    </td>
                    <td className="px-4 py-2 font-mono">{r.field}</td>
                    <td className="px-4 py-2 tabular-nums">{r.value}</td>
                    <td className="px-4 py-2 tabular-nums">{r.zScore}</td>
                    <td className="px-4 py-2 text-foreground-muted">{r.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </motion.div>

      {/* Row 6 — validation checks */}
      <motion.div {...fadeUp} transition={{ duration: 0.35, delay: 0.25 }}>
        <Panel
          title="VALIDATION CHECKS"
          action={
            <span className="text-[10px] text-foreground-muted">
              {CHECKS.filter((c) => c.severity === 'pass').length} / {CHECKS.length} passing
            </span>
          }
        >
          <ul className="flex flex-col divide-y divide-border -mx-4">
            {CHECKS.map((c) => (
              <li key={c.label} className="flex items-start gap-x-3 px-4 py-2.5">
                <span className={`mt-0.5 text-sm flex-shrink-0 ${SEVERITY_META[c.severity].class}`}>
                  {SEVERITY_META[c.severity].icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-x-2 flex-wrap">
                    <span className="text-sm font-medium">{c.label}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 border ${
                        c.severity === 'pass'
                          ? 'border-border text-foreground-muted'
                          : c.severity === 'warning'
                            ? 'border-border text-foreground-muted'
                            : 'border-foreground text-foreground'
                      }`}
                    >
                      {SEVERITY_META[c.severity].label}
                    </span>
                  </div>
                  <p className="text-xs text-foreground-muted mt-0.5">{c.detail}</p>
                </div>
                {c.affected && (
                  <span className="text-[10px] text-foreground-muted font-mono flex-shrink-0">
                    {c.affected}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Panel>
      </motion.div>
    </div>
  );
};

export default QualityReportTab;
