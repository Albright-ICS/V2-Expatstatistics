import React from 'react';
import { SchoolProfile } from '../types/content';

interface ProfileSelectorProps {
  profiles: SchoolProfile[];
  activeId: string;
  onSelect: (id: string) => void;
}

const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  profiles,
  activeId,
  onSelect
}) => {
  return (
    <div className="grid md:grid-cols-3 gap-3">
      {profiles.map((profile) => {
        const isActive = profile.id === activeId;
        return (
          <button
            key={profile.id}
            className={`text-left rounded-xl border px-4 py-3 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
              isActive
                ? 'bg-emerald-50 border-emerald-400'
                : 'bg-white border-slate-200 hover:border-emerald-300'
            }`}
            onClick={() => onSelect(profile.id)}
            type="button"
          >
            <p className="text-sm font-semibold text-emerald-800">
              {profile.name}
            </p>
            <p className="text-sm text-slate-700 mt-1 leading-relaxed">
              {profile.communitySnapshot}
            </p>
          </button>
        );
      })}
    </div>
  );
};

export default ProfileSelector;
