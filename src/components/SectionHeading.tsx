import React from 'react';

export const SectionHeading: React.FC<{ title: string }> = ({ title }) => (
  <div className="mb-6">
    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">{title}</h2>
    <div aria-hidden="true" className="mt-2 h-1 w-12 rounded-full bg-brand" />
  </div>
);
