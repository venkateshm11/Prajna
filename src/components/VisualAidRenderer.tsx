import React from 'react';
import type { HierarchyNode, VisualAid } from '../types/content';

const HierarchyBranch: React.FC<{ node: HierarchyNode; depth?: number }> = ({
  node,
  depth = 0,
}) => (
  <div className={depth > 0 ? 'ml-4 border-l-2 border-brand-200 dark:border-brand-800 pl-4 mt-2' : ''}>
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-2">
      <div className="font-semibold text-sm text-slate-900 dark:text-slate-100">{node.label}</div>
      {node.note && (
        <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{node.note}</div>
      )}
    </div>
    {node.children?.map((child, idx) => (
      <HierarchyBranch key={`${child.label}-${idx}`} node={child} depth={depth + 1} />
    ))}
  </div>
);

export const VisualAidRenderer: React.FC<{ visual: VisualAid }> = ({ visual }) => {
  if (visual.type === 'table') {
    const { table } = visual;
    return (
      <div className="my-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard shadow-sm">
        <table className="w-full text-left border-collapse text-sm">
          <caption className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
            {table.caption}
          </caption>
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40">
              {table.headers.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="px-4 py-2.5 font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700/80">
            {table.rows.map((row, idx) => (
              <tr
                key={idx}
                className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-2.5 align-top text-slate-700 dark:text-slate-200 ${
                      cIdx === 0 ? 'font-medium text-slate-900 dark:text-white' : ''
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (visual.type === 'timeline') {
    return (
      <div className="my-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard p-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
          {visual.title}
        </h4>
        <ol className="relative border-l-2 border-brand-300 dark:border-brand-700 ml-2 space-y-4">
          {visual.items.map((item, idx) => (
            <li key={idx} className="ml-5">
              <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-brand-600 dark:bg-brand-400 ring-4 ring-white dark:ring-paper-darkCard" />
              <div className="text-xs font-bold text-brand-700 dark:text-brand-300">
                {item.yearOrPeriod}
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {item.event}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300">{item.significance}</div>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (visual.type === 'flowchart') {
    return (
      <div className="my-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard p-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
          {visual.title}
        </h4>
        <div className="space-y-2.5">
          {visual.steps.map((step, idx) => (
            <div key={step.step} className="flex flex-col items-stretch">
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {step.step}
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {step.title}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">{step.detail}</div>
                </div>
              </div>
              {idx < visual.steps.length - 1 && (
                <div className="flex justify-center py-0.5 text-brand-500 font-bold select-none" aria-hidden="true">
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === 'formula-sheet') {
    return (
      <div className="my-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard p-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
          {visual.title}
        </h4>
        <div className="grid gap-3 sm:grid-cols-2">
          {visual.formulas.map((f) => (
            <div
              key={f.name}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3"
            >
              <div className="text-xs font-semibold text-brand-700 dark:text-brand-300">
                {f.name}
              </div>
              <div className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-white bg-white dark:bg-slate-900 px-2.5 py-1.5 rounded border border-slate-200 dark:border-slate-700 overflow-x-auto">
                {f.expression}
              </div>
              <div className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-medium">Variables:</span> {f.variables}
              </div>
              <div className="mt-1 text-xs text-slate-700 dark:text-slate-200">
                {f.interpretation}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="my-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-paper-darkCard p-4">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
        {visual.title}
      </h4>
      <HierarchyBranch node={visual.root} />
    </div>
  );
};
