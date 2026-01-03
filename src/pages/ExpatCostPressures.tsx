import React from 'react';
import SectionHeader from '../components/SectionHeader';
import StatTable from '../components/StatTable';
import Callout from '../components/Callout';
import { siteContent } from '../content/siteContent';

const ExpatCostPressures: React.FC = () => {
  const { perceptions } = siteContent;
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Survey perceptions"
        title="Expat cost-of-living signals"
        description="InterNations Expat Insider 2024 captures perceptions—signals to investigate, not conclusions to accept."
      />
      <StatTable
        title="Perception indicators"
        stats={perceptions.surveyStats}
      />
      <Callout title="Survey framing" tone="info">
        <p className="text-slate-800 leading-relaxed">{perceptions.framing}</p>
      </Callout>
    </div>
  );
};

export default ExpatCostPressures;
