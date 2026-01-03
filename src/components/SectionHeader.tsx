import React from 'react';

interface SectionHeaderProps {
  title: string;
  eyebrow?: string;
  description?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  eyebrow,
  description
}) => (
  <div className="mb-4 flex flex-col gap-1">
    {eyebrow && (
      <p className="text-sm uppercase tracking-wide text-emerald-700 font-semibold">
        {eyebrow}
      </p>
    )}
    <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{title}</h2>
    {description && <p className="text-slate-700 max-w-3xl">{description}</p>}
  </div>
);

export default SectionHeader;
