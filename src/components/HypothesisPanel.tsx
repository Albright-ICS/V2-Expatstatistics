import React from 'react';
import CitationLink from './CitationLink';
import { StatItem } from '../types/content';

interface HypothesisPanelProps {
  hypotheses: string[];
  caveat: string;
  dataPoints?: StatItem[];
  additionalNote?: string;
}

const HypothesisPanel: React.FC<HypothesisPanelProps> = ({
  hypotheses,
  caveat,
  dataPoints,
  additionalNote
}) => (
  <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 md:p-6 space-y-3">
    <h3 className="text-lg font-semibold text-slate-900">
      Likely Consumer Pressures (Hypotheses)
    </h3>
    <ul className="list-disc pl-5 text-slate-800 space-y-1">
      {hypotheses.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
    {dataPoints && (
      <div className="border-t border-slate-100 pt-3 space-y-1 text-sm text-slate-700">
        {dataPoints.map((dp) => (
          <div key={dp.label} className="flex items-baseline gap-2">
            <span className="font-semibold text-slate-900">{dp.value}</span>
            <span className="text-slate-700">{dp.year}</span>
            <CitationLink sourceId={dp.sourceId} />
          </div>
        ))}
      </div>
    )}
    <div className="border-t border-slate-100 pt-3 text-sm text-slate-700">
      <p className="font-semibold text-slate-900">What this does NOT prove</p>
      <p>{caveat}</p>
      {additionalNote && (
        <p className="mt-2 text-slate-600">{additionalNote}</p>
      )}
    </div>
  </div>
);

export default HypothesisPanel;
