import React from 'react';

interface AdSlotProps {
  label?: string;
  slotName: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({
  label = 'বিজ্ঞাপন · Advertisement (Google AdSense / Ethical Sponsor Zone)',
  slotName,
}) => {
  return (
    <aside
      aria-label="বিজ্ঞাপন স্থান"
      data-ad-slot={slotName}
      className="my-8 p-4 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-center"
    >
      <div className="text-[11px] font-medium text-slate-500 mb-1">{label}</div>
      <div className="text-xs text-slate-400">
        সম্পাদকীয় চিকিৎসা বিষয়বস্তু থেকে সম্পূর্ণ পৃথক · বিজ্ঞাপন নীতিমালা অনুসরণ করে
      </div>
    </aside>
  );
};
