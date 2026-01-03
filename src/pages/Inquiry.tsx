import React from 'react';
import SectionHeader from '../components/SectionHeader';
import DataCard from '../components/DataCard';
import { siteContent } from '../content/siteContent';

const Inquiry: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Student inquiry"
        title="Questions and prompts"
        description="Use these to connect data to the guiding idea: What do our possessions reveal about us?"
      />
      <DataCard title="Inquiry questions">
        <ol className="list-decimal pl-5 space-y-2 text-slate-800">
          {siteContent.inquiryQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </DataCard>
      <DataCard title="Writing prompt" description="Try this in 5–7 sentences.">
        <p className="text-slate-800 font-semibold">
          {siteContent.writingPrompt}
        </p>
        <p className="text-slate-700 mt-2">
          Pair any two stats from the site and attach a caveat that names at
          least one missing piece of information.
        </p>
      </DataCard>
    </div>
  );
};

export default Inquiry;
