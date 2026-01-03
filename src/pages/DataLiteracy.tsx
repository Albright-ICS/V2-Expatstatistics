import React from 'react';
import SectionHeader from '../components/SectionHeader';
import Accordion from '../components/Accordion';
import Callout from '../components/Callout';
import { siteContent } from '../content/siteContent';

const DataLiteracy: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Toolkit"
        title="Data literacy for this topic"
        description="Use these terms to keep claims humble and transparent."
      />
      <Accordion
        items={siteContent.glossary.map((entry) => ({
          id: entry.term,
          title: entry.term,
          content: entry.definition
        }))}
      />
      <Callout title="Remember">
        Keep questioning proxies, benchmarks, and sample sizes before making a
        leap from signal to proof.
      </Callout>
    </div>
  );
};

export default DataLiteracy;
