import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { sources } from '../content/sources';

const Sources: React.FC = () => {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Citations"
        title="Sources"
        description="Every stat links here. Follow the anchor to view details for each source."
      />
      <div className="space-y-4">
        {sources.map((source) => (
          <div
            key={source.id}
            id={`source-${source.id}`}
            className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
          >
            <p className="text-sm uppercase tracking-wide text-emerald-700 font-semibold">
              Source {source.id}
            </p>
            <h3 className="text-lg font-bold text-slate-900">{source.title}</h3>
            <a
              href={source.url}
              className="text-emerald-700 font-semibold break-words"
              target="_blank"
              rel="noreferrer"
            >
              {source.url}
            </a>
            <p className="text-slate-700 mt-2">{source.annotation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sources;
