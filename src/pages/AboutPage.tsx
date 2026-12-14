import React from 'react';
import { ArrowRight, Building2, Home, Landmark } from 'lucide-react';
import { BUSINESS_INFO, PageId } from '../data/business';
import { CtaBanner } from '../components/CtaBanner';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const AUDIENCES = [
  {
    icon: Home,
    title: 'Homes',
    description: 'Recurring housekeeping for residential properties.',
  },
  {
    icon: Building2,
    title: 'Offices & hotels',
    description: 'Cleaning and housekeeping for workplaces and hospitality spaces.',
  },
  {
    icon: Landmark,
    title: 'College campuses',
    description: 'Cleaning for classrooms, corridors and shared areas.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* About Hero Split Card */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] bg-[#E5EEDB] lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-11 lg:p-12">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#475A4D] uppercase">
              About {BUSINESS_INFO.name}
            </p>
            <h1 className="mt-4 text-4xl leading-[1.08] font-bold tracking-tight text-[#13261B] sm:text-[42px]">
              Housekeeping
              <br />
              with a local focus.
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#48574C]">
              {BUSINESS_INFO.name} is a housekeeping business based in {BUSINESS_INFO.shortLocation}
              . Since {BUSINESS_INFO.establishedYear}, we&apos;ve helped care for residential and
              commercial properties.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#153726] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E4B35]"
              >
                <span>Explore services</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative min-h-[280px] sm:min-h-[340px] lg:min-h-[380px]">
            <img
              src="/images/about-hero.jpg"
              alt="Clean towels and eco-friendly housekeeping caddy in a sunlit home"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Dark Green Stats Bar */}
      <section className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 rounded-2xl bg-[#153726] px-7 py-6 text-white sm:px-10 lg:grid-cols-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
              Established
            </p>
            <p className="mt-1.5 text-2xl font-bold tracking-tight">
              {BUSINESS_INFO.establishedYear}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
              Focus
            </p>
            <p className="mt-1.5 text-2xl font-bold tracking-tight">Housekeeping</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
              Justdial Rating
            </p>
            <p className="mt-1.5 text-2xl font-bold tracking-tight">{BUSINESS_INFO.rating} / 5</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
              Location
            </p>
            <p className="mt-1.5 text-2xl font-bold tracking-tight">Ahmedabad</p>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#475A4D] uppercase">
          Who We Work With
        </p>
        <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#13261B] sm:text-[34px]">
          For homes and busy buildings
        </h2>
        <p className="mt-2 text-sm text-[#5C6960]">
          We offer housekeeping and cleaning for private properties, businesses and shared spaces.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {AUDIENCES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E5E7E0] bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EEDB] text-[#153726]">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#13261B]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C6960]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
};
