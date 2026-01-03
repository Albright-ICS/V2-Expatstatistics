import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import DataCard from '../components/DataCard';
import Callout from '../components/Callout';
import { siteContent } from '../content/siteContent';

const Home: React.FC = () => {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="International-School Families in Singapore"
        title={siteContent.hero.title}
        description={siteContent.hero.subtitle}
      />
      <p className="text-lg text-slate-800 leading-relaxed">
        {siteContent.hero.intro}
      </p>
      <div className="grid md:grid-cols-3 gap-3">
        {siteContent.hero.highlights.map((item) => (
          <DataCard key={item} title="Why this site" description={item} />
        ))}
      </div>
      <Callout title="How to navigate" tone="info">
        <ul className="list-disc pl-5 space-y-1 text-slate-800">
          <li>
            Start with{' '}
            <Link to="/ics-snapshot" className="text-emerald-700 font-semibold">
              ICS Snapshot
            </Link>{' '}
            for a profile view.
          </li>
          <li>
            Compare tuition and income signals in{' '}
            <Link
              to="/costs-income-signals"
              className="text-emerald-700 font-semibold"
            >
              Costs &amp; Income
            </Link>
            .
          </li>
          <li>
            Test claims in{' '}
            <Link
              to="/choose-your-context"
              className="text-emerald-700 font-semibold"
            >
              Choose Your Context
            </Link>{' '}
            and share in class.
          </li>
        </ul>
      </Callout>
      <div className="grid md:grid-cols-2 gap-4">
        <DataCard
          title="Laptop-first layout"
          description="Readable widths (~1000px) with sticky navigation for quick jumps."
        />
        <DataCard
          title="Citations baked in"
          description="Every stat shows value + year + link to the Sources page."
        />
      </div>
    </div>
  );
};

export default Home;
