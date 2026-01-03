import React from 'react';
import SectionHeader from '../components/SectionHeader';
import StatTable from '../components/StatTable';
import DataCard from '../components/DataCard';
import Callout from '../components/Callout';
import CitationLink from '../components/CitationLink';
import { siteContent } from '../content/siteContent';

const CostsIncomeSignals: React.FC = () => {
  const { fees } = siteContent;
  const benchmarkStat = fees.benchmark;
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Fees and signals"
        title="Tuition as an income signal"
        description="Pair tuition numbers with a benchmark to consider scale, not affordability certainty."
      />
      <StatTable title="Published tuition" stats={fees.tuition} />
      <div className="grid md:grid-cols-2 gap-4">
        <DataCard
          title="Benchmark"
          description="Annualized median income reference"
          aside={<CitationLink sourceId={benchmarkStat.sourceId} />}
        >
          <p className="text-slate-800">
            {benchmarkStat.value} ({benchmarkStat.year}) — {benchmarkStat.note}
          </p>
        </DataCard>
        <Callout title="Scale comparison" tone="info">
          <p className="text-slate-800 leading-relaxed">
            Juxtapose one tuition value with the benchmark to illustrate scale.
            Avoid calling it “affordable” or “unaffordable” without knowing
            subsidies, savings, or employer support.
          </p>
        </Callout>
      </div>
      <Callout title="Income signal, not proof" tone="warn">
        <p className="text-slate-800">{fees.note}</p>
        <p className="text-slate-700 mt-2">
          Development levy amount is marked TBD until filled from the source.
        </p>
      </Callout>
    </div>
  );
};

export default CostsIncomeSignals;
