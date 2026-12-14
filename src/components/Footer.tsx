import React from 'react';
import { BUSINESS_INFO, PageId } from '../data/business';
import { BrandMark } from './Header';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const EXPLORE_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#132F21] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Left: Brand */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex cursor-pointer items-center gap-2.5 text-left focus:outline-none"
            >
              <BrandMark variant="lime" />
              <span className="text-lg font-bold tracking-tight text-white">
                {BUSINESS_INFO.name}
              </span>
            </button>
            <p className="mt-3 text-sm text-[#B7C8BE]">{BUSINESS_INFO.tagline}</p>
          </div>

          {/* Center: Explore */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
              Explore
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="cursor-pointer text-sm text-[#E5ECE8] transition-colors hover:text-[#D7F171]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact */}
          <div className="md:col-span-3 md:text-right">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
              Contact
            </p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-2.5 block text-lg font-bold tracking-tight text-white transition-colors hover:text-[#D7F171]"
            >
              {BUSINESS_INFO.phone}
            </a>
            <p className="mt-1 text-sm text-[#B7C8BE]">{BUSINESS_INFO.shortLocation}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9BB0A3] sm:flex-row sm:items-center">
          <p>© {BUSINESS_INFO.name}</p>
          <p>{BUSINESS_INFO.cityStateCountry}</p>
        </div>
      </div>
    </footer>
  );
};
