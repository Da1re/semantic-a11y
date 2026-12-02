import type { ReactNode } from 'react';

interface DocTableProps {
  caption: string;
  columns: readonly string[];
  /** 각 줄의 첫 칸은 그 줄의 제목 칸이 된다 */
  rows: readonly (readonly [ReactNode, ...ReactNode[]])[];
}

export function DocTable({ caption, columns, rows }: DocTableProps) {
  return (
    <div className="rounded-2xl bg-surface px-3 py-1 inset-ring-2 inset-ring-line sm:px-4">
      <table className="w-full text-[15px] leading-relaxed">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="text-left text-sm text-sub">
            {columns.map((column) => (
              <th key={column} scope="col" className="py-2.5 pr-3 font-semibold last:pr-0 sm:pr-4 sm:last:pr-0">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([head, ...cells], index) => (
            <tr key={index} className="border-t-2 border-line align-top">
              <th scope="row" className="py-2.5 pr-3 text-left font-semibold sm:pr-4">
                {head}
              </th>
              {cells.map((cell, cellIndex) => (
                <td key={cellIndex} className="py-2.5 pr-3 last:pr-0 sm:pr-4 sm:last:pr-0">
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
