import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BUSINESS_INFO, PageId } from '../data/business';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export const BrandMark: React.FC<{ variant?: 'dark' | 'lime' }> = ({ variant = 'dark' }) => {
  const bg = variant === 'dark' ? 'bg-[#153726]' : 'bg-[#D7F171]';
  const fill = variant === 'dark' ? '#D7F171' : '#153726';
  return (
    <span
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${bg}`}
      aria-hidden="true"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
          fill={fill}
        />
      </svg>
    </span>
  );
};

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7EBE0]/80 bg-[#F7F8F3]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex cursor-pointer items-center gap-2.5 text-left focus:outline-none"
        >
          <BrandMark variant="dark" />
          <span className="text-[17px] font-bold tracking-tight text-[#13261B]">
            {BUSINESS_INFO.name}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-sm transition-colors ${
                  isActive
                    ? 'bg-[#E5EEDB] font-semibold text-[#153726]'
                    : 'font-medium text-[#526056] hover:bg-[#EDF2E7] hover:text-[#153726]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg bg-[#153726] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E4B35] sm:inline-flex"
          >
            <span>Get a quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#DCE1D5] bg-white p-2 text-[#153726] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#E7EBE0] bg-[#F7F8F3] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2.5 text-left text-sm ${
                    isActive
                      ? 'bg-[#E5EEDB] font-semibold text-[#153726]'
                      : 'font-medium text-[#526056] hover:bg-[#EDF2E7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#153726] px-4 py-2.5 text-sm font-medium text-white"
            >
              <span>Get a quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
