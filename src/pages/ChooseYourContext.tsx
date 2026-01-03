import React, { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import ProfileSelector from '../components/ProfileSelector';
import HypothesisPanel from '../components/HypothesisPanel';
import Callout from '../components/Callout';
import { siteContent } from '../content/siteContent';
import { applyPatch } from '../lib/contentPatch';
import { loadPatch } from '../lib/storage';
import CitationLink from '../components/CitationLink';

const ChooseYourContext: React.FC = () => {
  const [selectedProfileId, setSelectedProfileId] = useState(
    siteContent.profiles[0].id
  );
  const [selectedDataPoints, setSelectedDataPoints] = useState<string[]>([]);
  const [patchedProfiles, setPatchedProfiles] = useState(siteContent.profiles);

  useEffect(() => {
    const patch = loadPatch();
    setPatchedProfiles(applyPatch(siteContent.profiles, patch));
  }, []);

  const activeProfile = useMemo(
    () =>
      patchedProfiles.find((profile) => profile.id === selectedProfileId) ??
      patchedProfiles[0],
    [patchedProfiles, selectedProfileId]
  );

  const toggleDataPoint = (id: string) => {
    setSelectedDataPoints((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const getLabel = (id: string) =>
    siteContent.controlledDataPoints.find((d) => d.id === id)?.label ?? id;

  const claimText = activeProfile
    ? activeProfile.claimTemplate
        .replace(
          '{dataPointA}',
          getLabel(selectedDataPoints[0] ?? '{dataPointA}')
        )
        .replace(
          '{dataPointB}',
          getLabel(selectedDataPoints[1] ?? '{dataPointB}')
        )
    : '';

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Interactive"
        title="Choose your context"
        description="Select a profile, pick two data points, and draft a cautious claim with a built-in caveat."
      />
      <ProfileSelector
        profiles={patchedProfiles}
        activeId={activeProfile?.id ?? ''}
        onSelect={(id) => {
          setSelectedProfileId(id);
          setSelectedDataPoints([]);
        }}
      />
      {activeProfile && (
        <div className="grid md:grid-cols-2 gap-4">
          <Callout title="Community snapshot" tone="info">
            <p className="text-slate-800 leading-relaxed">
              {activeProfile.communitySnapshot}
            </p>
            <div className="mt-3">
              <p className="font-semibold text-slate-900">Cost bundle</p>
              <ul className="list-disc pl-5 text-slate-800 space-y-1">
                {activeProfile.costBundle.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Callout>
          <HypothesisPanel
            hypotheses={activeProfile.hypotheses}
            caveat={activeProfile.caveat}
            additionalNote="Treat these as hypotheses to test with evidence from the Sources page."
          />
        </div>
      )}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 md:p-6 space-y-3">
        <h3 className="text-lg font-semibold text-slate-900">
          Mini-activity: build a claim
        </h3>
        <p className="text-slate-700">
          Select up to two data points. The claim updates live; the caveat is
          required.
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {siteContent.controlledDataPoints.map((dp) => {
            const selected = selectedDataPoints.includes(dp.id);
            return (
              <button
                key={dp.id}
                type="button"
                onClick={() => toggleDataPoint(dp.id)}
                className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm ${
                  selected
                    ? 'border-emerald-400 bg-emerald-50'
                    : 'border-slate-200 bg-white hover:border-emerald-300'
                }`}
              >
                <span className="text-slate-800">{dp.label}</span>
                <CitationLink sourceId={dp.sourceId} />
              </button>
            );
          })}
        </div>
        <div className="border-t border-slate-200 pt-3 space-y-2">
          <p className="text-sm font-semibold text-slate-900">Claim template</p>
          <p className="text-slate-800 leading-relaxed">{claimText}</p>
          <p className="text-sm font-semibold text-slate-900">
            Required caveat
          </p>
          <p className="text-slate-700 leading-relaxed">
            {activeProfile?.caveatTemplate}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChooseYourContext;
