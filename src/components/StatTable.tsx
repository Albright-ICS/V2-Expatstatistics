import React from 'react';
import { StatItem } from '../types/content';
import CitationLink from './CitationLink';

interface StatTableProps {
  title?: string;
  stats: StatItem[];
}

const StatTable: React.FC<StatTableProps> = ({ title, stats }) => (
  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    {title && (
      <div className="px-4 py-3 text-lg font-semibold text-slate-900 border-b">
        {title}
      </div>
    )}
    <table className="min-w-full text-left">
      <thead className="bg-slate-50">
        <tr>
          <th className="px-4 py-3 text-sm font-semibold text-slate-700">
            Indicator
          </th>
          <th className="px-4 py-3 text-sm font-semibold text-slate-700">
            Value
          </th>
          <th className="px-4 py-3 text-sm font-semibold text-slate-700">
            Year
          </th>
          <th className="px-4 py-3 text-sm font-semibold text-slate-700">
            Citation
          </th>
        </tr>
      </thead>
      <tbody>
        {stats.map((stat) => (
          <tr
            key={`${stat.label}-${stat.value}`}
            className="odd:bg-white even:bg-slate-50/60"
          >
            <td className="px-4 py-3 text-slate-800">{stat.label}</td>
            <td className="px-4 py-3 font-semibold text-slate-900">
              {stat.value}
            </td>
            <td className="px-4 py-3 text-slate-700">{stat.year}</td>
            <td className="px-4 py-3 text-slate-700">
              <CitationLink sourceId={stat.sourceId} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default StatTable;
