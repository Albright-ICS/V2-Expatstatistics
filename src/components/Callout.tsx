import React from 'react';

interface CalloutProps {
  title: string;
  tone?: 'info' | 'warn';
  children: React.ReactNode;
}

const toneStyles = {
  info: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  warn: 'bg-amber-50 text-amber-900 border-amber-200'
};

const Callout: React.FC<CalloutProps> = ({
  title,
  tone = 'info',
  children
}) => {
  return (
    <div
      className={`border rounded-xl px-4 py-3 ${toneStyles[tone]} shadow-sm`}
    >
      <h4 className="font-semibold text-lg mb-1">{title}</h4>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
};

export default Callout;
