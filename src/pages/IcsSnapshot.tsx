import React from 'react';
import SectionHeader from '../components/SectionHeader';
import StatTable from '../components/StatTable';
import Callout from '../components/Callout';
import CitationLink from '../components/CitationLink';
import DataCard from '../components/DataCard';
import { siteContent } from '../content/siteContent';

const IcsSnapshot: React.FC = () => {
  const { icsProfile, populationContext, participation } = siteContent;
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="School snapshot"
        title="ICS profile in numbers"
        description="Ground the conversation with enrollment, nationality mix, and a caution on over-interpreting."
      />
      <StatTable
        title="Population context (Singapore)"
        stats={populationContext.stats}
      />
      <Callout title="Use the denominator wisely" tone="info">
        <p className="text-slate-800 leading-relaxed">
          {populationContext.note}
        </p>
      </Callout>
      <StatTable title="Policy indicator" stats={participation.stats} />
      <DataCard title="Enrollment note">
        <p className="text-slate-800 leading-relaxed">
          {participation.description}
        </p>
      </DataCard>
      <StatTable title="ICS enrollment" stats={icsProfile.enrollment} />
      <DataCard
        title="Nationality shares"
        description="2020–2021 annual report"
      >
        <ul className="space-y-2 text-slate-800">
          {icsProfile.nationalities.map((nat) => (
            <li key={nat.country} className="flex items-center gap-2">
              <span className="font-semibold">{nat.country}:</span>
              <span>{nat.share}</span>
              <CitationLink sourceId={nat.sourceId} />
            </li>
          ))}
        </ul>
      </DataCard>
      <Callout title="Interpret with care" tone="warn">
        <p className="text-slate-800 leading-relaxed">{icsProfile.callout}</p>
      </Callout>
    </div>
  );
};

export default IcsSnapshot;
