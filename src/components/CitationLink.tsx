import React from 'react';
import { Link } from 'react-router-dom';

interface CitationLinkProps {
  sourceId: string;
  label?: string;
}

export const CitationLink: React.FC<CitationLinkProps> = ({
  sourceId,
  label
}) => {
  const display = label || 'Source';
  return (
    <Link
      to={`/sources#source-${sourceId}`}
      className="text-emerald-700 font-semibold hover:underline"
    >
      {display}
    </Link>
  );
};

export default CitationLink;
