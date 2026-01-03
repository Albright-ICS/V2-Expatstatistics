import React from 'react';
import SectionHeader from '../components/SectionHeader';
import DataCard from '../components/DataCard';
import CitationLink from '../components/CitationLink';
import { siteContent } from '../content/siteContent';

const SchoolModels: React.FC = () => {
  const { contrastModels } = siteContent;
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Contrast models"
        title="Local-international mixes"
        description="Different school models blend Singaporean and multinational reference points. They shape community norms but do not dictate consumer behavior."
      />
      <div className="grid md:grid-cols-2 gap-4">
        {contrastModels.schools.map((school) => (
          <DataCard
            key={school.name}
            title={school.name}
            description={school.mix}
          >
            <CitationLink sourceId={school.sourceId} />
          </DataCard>
        ))}
      </div>
      <DataCard title="Why it matters" description={contrastModels.framing}>
        <p className="text-slate-700">
          Use these mixes as context for how families might compare prices—local
          reference points vs international norms.
        </p>
      </DataCard>
    </div>
  );
};

export default SchoolModels;
