import { SchoolProfile } from '../types/content';

export interface ContentPatch {
  profiles: Record<string, Partial<SchoolProfile>>;
}

export const applyPatch = (
  base: SchoolProfile[],
  patch?: ContentPatch
): SchoolProfile[] => {
  if (!patch) return base;
  return base.map((profile) => {
    const updates = patch.profiles?.[profile.id];
    if (!updates) return profile;
    return { ...profile, ...updates };
  });
};
