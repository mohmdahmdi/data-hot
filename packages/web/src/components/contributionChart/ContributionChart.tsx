'use client';

import { useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';

type TrendRange = '7D' | '30D' | '90D';

interface ContributionPoint {
  date: string;
  contributions: number;
}

const contributionData: ContributionPoint[] = [
  { date: 'Jan 9', contributions: 145 },
  { date: 'Jan 10', contributions: 172 },
  { date: 'Jan 11', contributions: 168 },
  { date: 'Jan 12', contributions: 190 },
  { date: 'Jan 13', contributions: 164 },
  { date: 'Jan 14', contributions: 205 },
  { date: 'Jan 15', contributions: 240 },
];

export default function ContributionTrend() {
  const [range, setRange] = useState<TrendRange>('7D');

  const total = contributionData.reduce((sum, item) => sum + item.contributions, 0);

  const avg = Math.round(total / contributionData.length);

  const peak = contributionData.reduce((a, b) => (a.contributions > b.contributions ? a : b));

  const option = useMemo(
    () => ({
      animation: false,

      grid: {
        top: 20,
        left: 0,
        right: 0,
        bottom: 30,
        containLabel: true,
      },

      tooltip: {
        trigger: 'axis',
        backgroundColor: '#111',
        borderWidth: 0,
        textStyle: {
          color: '#fff',
        },
      },

      xAxis: {
        type: 'category',
        data: contributionData.map((d) => d.date),

        axisLine: {
          lineStyle: {
            color: '#e5e7eb',
          },
        },

        axisTick: {
          show: false,
        },

        axisLabel: {
          color: '#9ca3af',
          fontSize: 12,
        },
      },

      yAxis: {
        type: 'value',

        splitLine: {
          show: false,
        },

        axisLine: {
          show: false,
        },

        axisTick: {
          show: false,
        },

        axisLabel: {
          show: false,
        },
      },

      series: [
        {
          data: contributionData.map((d) => d.contributions),
          type: 'line',

          smooth: true,

          symbol: 'none',

          lineStyle: {
            width: 3,
            color: '#111111',
          },

          areaStyle: {
            opacity: 0.03,
            color: '#111111',
          },
        },
      ],
    }),
    [],
  );

  return (
    <div className="bg-white col-span-3">
      {/* Header */}

      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 bg-black" />

          <h2 className="text-sm font-medium uppercase tracking-[0.18em]">Contribution Trend</h2>
        </div>

        <div className="flex items-center gap-2">
          {(['7D', '30D', '90D'] as TrendRange[]).map((item) => (
            <button
              key={item}
              onClick={() => setRange(item)}
              className={`px-4 py-2 text-xs transition ${
                range === item ? 'bg-black text-white' : 'border border-gray-100 text-gray-500'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}

      <div className="px-6 pt-6">
        <ReactECharts
          option={option}
          style={{
            height: 260,
            width: '100%',
          }}
        />
      </div>

      {/* Stats */}

      <div className="border-t border-gray-100 px-6 py-5">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="flex gap-12">
            <div>
              <p className="font-jetbrains text-sm text-gray-400">Avg / day</p>

              <p className="mt-1 font-mono text-3xl">{avg}</p>
            </div>

            <div>
              <p className="font-jetbrains text-sm text-gray-400">Peak day</p>

              <p className="mt-1 font-mono text-3xl">{peak.date}</p>
            </div>

            <div>
              <p className="font-jetbrains text-sm text-gray-400">Total 7D</p>

              <p className="mt-1 font-mono text-3xl">{total.toLocaleString()}</p>
            </div>
          </div>

          <div className="border border-gray-100 px-4 py-3 font-jetbrains text-sm text-gray-400">
            contributions / day
          </div>
        </div>
      </div>
    </div>
  );
}
