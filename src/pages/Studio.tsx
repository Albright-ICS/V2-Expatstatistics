import React, { useEffect, useMemo, useRef, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import ProfileSelector from '../components/ProfileSelector';
import { siteContent } from '../content/siteContent';
import { applyPatch, ContentPatch } from '../lib/contentPatch';
import { clearPatch, loadPatch, savePatch } from '../lib/storage';
import HypothesisPanel from '../components/HypothesisPanel';
import Callout from '../components/Callout';

const emptyPatch: ContentPatch = { profiles: {} };

const Studio: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [patch, setPatch] = useState<ContentPatch>(emptyPatch);
  const [activeProfileId, setActiveProfileId] = useState(
    siteContent.profiles[0].id
  );

  useEffect(() => {
    const stored = loadPatch();
    if (stored) setPatch(stored);
  }, []);

  const appliedProfiles = useMemo(
    () => applyPatch(siteContent.profiles, patch),
    [patch]
  );
  const activeProfile = useMemo(
    () =>
      appliedProfiles.find((p) => p.id === activeProfileId) ??
      appliedProfiles[0],
    [appliedProfiles, activeProfileId]
  );

  const updateProfileField = (
    profileId: string,
    field: string,
    value: string | string[]
  ) => {
    setPatch((prev) => ({
      profiles: {
        ...prev.profiles,
        [profileId]: {
          ...prev.profiles[profileId],
          [field]: value
        }
      }
    }));
  };

  const handleSave = () => {
    savePatch(patch);
  };

  const handleReset = () => {
    setPatch(emptyPatch);
    clearPatch();
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(patch, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'contentPatch.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(String(e.target?.result)) as ContentPatch;
        setPatch(parsed);
        savePatch(parsed);
      } catch (error) {
        console.error('Failed to import patch', error);
      }
    };
    reader.readAsText(file);
  };

  const textAreaValue = (value: string[] | undefined) =>
    value ? value.join('\n') : '';

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Teacher tool"
        title="Design Studio"
        description="Edit profile text, hypotheses, and caveats. Export or import a patch. Stats stay locked in content files."
      />
      <Callout title="What you can edit" tone="info">
        <p className="text-slate-800">
          Only community snapshots, cost bundles, pressures, hypotheses, and
          caveats for the three profiles. Stats remain in
          /src/content/siteContent.ts.
        </p>
      </Callout>
      <ProfileSelector
        profiles={appliedProfiles}
        activeId={activeProfile?.id ?? ''}
        onSelect={setActiveProfileId}
      />
      {activeProfile && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 md:p-6 space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">
              Edit profile text
            </h3>
            <label className="text-sm font-semibold text-slate-800">
              Community snapshot
            </label>
            <textarea
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
              rows={3}
              value={activeProfile.communitySnapshot}
              onChange={(e) =>
                updateProfileField(
                  activeProfile.id,
                  'communitySnapshot',
                  e.target.value
                )
              }
            />
            <label className="text-sm font-semibold text-slate-800">
              Cost bundle (one per line)
            </label>
            <textarea
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
              rows={3}
              value={textAreaValue(activeProfile.costBundle)}
              onChange={(e) =>
                updateProfileField(
                  activeProfile.id,
                  'costBundle',
                  e.target.value.split('\n')
                )
              }
            />
            <label className="text-sm font-semibold text-slate-800">
              Likely consumer pressures (one per line)
            </label>
            <textarea
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
              rows={3}
              value={textAreaValue(activeProfile.pressures)}
              onChange={(e) =>
                updateProfileField(
                  activeProfile.id,
                  'pressures',
                  e.target.value.split('\n')
                )
              }
            />
            <label className="text-sm font-semibold text-slate-800">
              Hypotheses (one per line)
            </label>
            <textarea
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
              rows={3}
              value={textAreaValue(activeProfile.hypotheses)}
              onChange={(e) =>
                updateProfileField(
                  activeProfile.id,
                  'hypotheses',
                  e.target.value.split('\n')
                )
              }
            />
            <label className="text-sm font-semibold text-slate-800">
              What this does not prove (caveat)
            </label>
            <textarea
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
              rows={2}
              value={activeProfile.caveat}
              onChange={(e) =>
                updateProfileField(activeProfile.id, 'caveat', e.target.value)
              }
            />
            <label className="text-sm font-semibold text-slate-800">
              Caveat template
            </label>
            <textarea
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
              rows={2}
              value={activeProfile.caveatTemplate}
              onChange={(e) =>
                updateProfileField(
                  activeProfile.id,
                  'caveatTemplate',
                  e.target.value
                )
              }
            />
            <label className="text-sm font-semibold text-slate-800">
              Claim template
            </label>
            <textarea
              className="w-full rounded-lg border border-slate-200 p-3 text-sm"
              rows={2}
              value={activeProfile.claimTemplate}
              onChange={(e) =>
                updateProfileField(
                  activeProfile.id,
                  'claimTemplate',
                  e.target.value
                )
              }
            />
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
              >
                Save patch
              </button>
              <button
                type="button"
                onClick={handleExport}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white font-semibold text-slate-800 hover:border-emerald-300"
              >
                Export contentPatch.json
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white font-semibold text-slate-800 hover:border-emerald-300"
              >
                Import patch
              </button>
              <input
                type="file"
                accept="application/json"
                ref={fileInputRef}
                className="hidden"
                onChange={handleImport}
              />
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-lg border border-amber-200 bg-amber-50 font-semibold text-amber-800 hover:border-amber-300"
              >
                Reset to defaults
              </button>
            </div>
          </div>
          <div className="space-y-3">
            <Callout title="Live preview" tone="info">
              <p className="text-slate-800 leading-relaxed">
                Changes save to localStorage when you click Save patch. Preview
                shows what students see in Choose Your Context.
              </p>
            </Callout>
            <HypothesisPanel
              hypotheses={activeProfile.hypotheses}
              caveat={activeProfile.caveat}
              additionalNote={activeProfile.caveatTemplate}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Studio;
