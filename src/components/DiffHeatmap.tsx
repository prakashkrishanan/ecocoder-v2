import { Fragment } from 'react';
import { ArrowRight, Plus, Minus, Activity } from 'lucide-react';

interface DiffHeatmapProps {
  beforeCode: string;
  afterCode: string;
}

type DiffLine = {
  type: 'unchanged' | 'added' | 'removed';
  beforeLine: string;
  afterLine: string;
  beforeNumber: number | null;
  afterNumber: number | null;
};

const normalizeLines = (code: string) =>
  code.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');

const computeLineDiff = (beforeLines: string[], afterLines: string[]) => {
  const m = beforeLines.length;
  const n = afterLines.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = beforeLines[i] === afterLines[j]
        ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const diffLines: DiffLine[] = [];
  let i = 0;
  let j = 0;

  while (i < m && j < n) {
    if (beforeLines[i] === afterLines[j]) {
      diffLines.push({
        type: 'unchanged',
        beforeLine: beforeLines[i],
        afterLine: afterLines[j],
        beforeNumber: i + 1,
        afterNumber: j + 1,
      });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      diffLines.push({
        type: 'removed',
        beforeLine: beforeLines[i],
        afterLine: '',
        beforeNumber: i + 1,
        afterNumber: null,
      });
      i++;
    } else {
      diffLines.push({
        type: 'added',
        beforeLine: '',
        afterLine: afterLines[j],
        beforeNumber: null,
        afterNumber: j + 1,
      });
      j++;
    }
  }

  while (i < m) {
    diffLines.push({
      type: 'removed',
      beforeLine: beforeLines[i],
      afterLine: '',
      beforeNumber: i + 1,
      afterNumber: null,
    });
    i++;
  }

  while (j < n) {
    diffLines.push({
      type: 'added',
      beforeLine: '',
      afterLine: afterLines[j],
      beforeNumber: null,
      afterNumber: j + 1,
    });
    j++;
  }

  return diffLines;
};

export function DiffHeatmap({ beforeCode, afterCode }: DiffHeatmapProps) {
  const beforeLines = normalizeLines(beforeCode);
  const afterLines = normalizeLines(afterCode);
  const diffLines = computeLineDiff(beforeLines, afterLines);

  const changedCount = diffLines.filter((line) => line.type !== 'unchanged').length;
  const addedCount = diffLines.filter((line) => line.type === 'added').length;
  const removedCount = diffLines.filter((line) => line.type === 'removed').length;
  const totalLines = Math.max(beforeLines.length, afterLines.length);

  const colorClass = (type: DiffLine['type']) => {
    switch (type) {
      case 'added':
        return 'bg-emerald-400/70';
      case 'removed':
        return 'bg-red-400/70';
      default:
        return 'bg-slate-300/60';
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 mt-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-1">
            <Activity className="w-4 h-4 text-blue-600" />
            Code Change Heatmap
          </div>
          <div className="text-xs text-gray-600 max-w-2xl">
            Visualizes line-level diffs between the original and optimized versions. Red segments show removed lines, green segments show added lines.
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-700">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-orange-400"></span>
            {changedCount} changed
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            {addedCount} added
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            {removedCount} removed
          </div>
          <div className="flex items-center gap-1 text-slate-500">
            <span>{totalLines} total lines</span>
          </div>
        </div>
      </div>

      <div className="h-2 rounded-full overflow-hidden mb-4 bg-slate-100 border border-slate-200">
        <div className="flex h-full">
          {diffLines.map((item, index) => (
            <div
              key={`heat-${index}`}
              className={`${colorClass(item.type)} ${item.type === 'unchanged' ? 'opacity-40' : ''} flex-1 min-w-[1px]`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,1fr)] gap-2 text-xs font-mono">
        <div className="text-gray-500">#</div>
        <div className="text-gray-500">Before</div>
        <div className="text-gray-500">#</div>
        <div className="text-gray-500">After</div>

        {diffLines.map((line, index) => (
          <Fragment key={`diff-row-${index}`}>
            <div
              className={`px-2 py-1 text-right text-[11px] text-slate-500 ${
                line.type === 'added' ? 'bg-slate-50' : 'bg-white'
              }`}
            >
              {line.beforeNumber ?? ''}
            </div>
            <div
              className={`px-2 py-1 text-[11px] whitespace-pre-wrap break-words ${
                line.type === 'removed'
                  ? 'bg-red-50 text-red-800 border-l-2 border-red-400'
                  : line.type === 'added'
                  ? 'bg-slate-50 text-slate-700'
                  : 'bg-white text-slate-900'
              }`}
            >
              {line.beforeLine || ' '}
            </div>
            <div
              className={`px-2 py-1 text-right text-[11px] text-slate-500 ${
                line.type === 'removed' ? 'bg-white' : 'bg-slate-50'
              }`}
            >
              {line.afterNumber ?? ''}
            </div>
            <div
              className={`px-2 py-1 text-[11px] whitespace-pre-wrap break-words ${
                line.type === 'added'
                  ? 'bg-emerald-50 text-emerald-800 border-l-2 border-emerald-400'
                  : line.type === 'removed'
                  ? 'bg-white text-slate-500'
                  : 'bg-white text-slate-900'
              }`}
            >
              {line.afterLine || ' '}
            </div>
          </Fragment>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-gray-600">
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2">
          <Minus className="w-3 h-3 text-red-500" />
          Removed lines appear on the left panel only.
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2">
          <Plus className="w-3 h-3 text-emerald-500" />
          Added lines appear on the right panel only.
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2">
          <ArrowRight className="w-3 h-3 text-orange-500" />
          Unchanged lines remain aligned across both versions.
        </div>
      </div>
    </div>
  );
}
