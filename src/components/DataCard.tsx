import React from 'react';

interface DataCardProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}

const DataCard: React.FC<DataCardProps> = ({
  title,
  description,
  children,
  aside
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 md:p-6 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          {description && (
            <p className="text-sm text-slate-600 mt-1">{description}</p>
          )}
        </div>
        {aside && <div className="text-sm text-slate-600">{aside}</div>}
      </div>
      <div className="text-slate-800 text-base leading-relaxed">{children}</div>
    </div>
  );
};

export default DataCard;
