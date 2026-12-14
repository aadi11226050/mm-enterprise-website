import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageId } from '../data/business';

interface CtaBannerProps {
  onNavigate: (page: PageId) => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onNavigate }) => {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#153726] px-7 py-9 text-white sm:flex-row sm:items-center sm:px-10 sm:py-10">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
            Let&apos;s Talk
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-[28px]">
            What space can we help you clean?
          </h2>
          <p className="mt-2 text-sm text-[#BDD0C4]">
            Tell us about your property and how often you need housekeeping.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#D7F171] px-5 py-3 text-sm font-semibold text-[#13261B] transition-colors hover:bg-[#CBE959]"
        >
          <span>Get a quote</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
