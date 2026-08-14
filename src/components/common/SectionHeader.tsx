// src/components/common/SectionHeader.tsx
import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle }) => (
  <div className="mb-8">
    <span className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.2em] mb-1 block">
      {subtitle}
    </span>
    <h2 className="text-3xl font-display font-bold tracking-tight">
      {title}
    </h2>
  </div>
);

export default SectionHeader;
