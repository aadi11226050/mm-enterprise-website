import React from 'react';
import { ArrowRight, Clock, Leaf, MapPin, Star } from 'lucide-react';
import { BUSINESS_INFO, PageId, SERVICES } from '../data/business';
import { CtaBanner } from '../components/CtaBanner';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onEnquireService: (serviceTitle: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onEnquireService }) => {
  return (
    <div>
      {/* Hero Split Card */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] bg-[#153726] lg:grid-cols-2">
          {/* Left Content */}
          <div className="flex flex-col justify-between p-8 sm:p-11 lg:p-12">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
                Housekeeping in Ahmedabad
              </p>
              <h1 className="mt-4 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-[44px] lg:text-[48px]">
                A cleaner space.
                <br />A better day.
              </h1>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#D0DFD6]">
                Housekeeping and cleaning for homes, workplaces, hotels and college campuses in
                Ahmedabad.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#D7F171] px-5 py-2.5 text-sm font-semibold text-[#13261B] transition-colors hover:bg-[#CBE959]"
                >
                  <span>Get a quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex cursor-pointer items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#13261B] transition-colors hover:bg-[#EDF2E7]"
                >
                  Explore services
                </button>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 text-xs text-[#B6C8BE]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B9D97A]" />
              <span>Based in {BUSINESS_INFO.shortLocation}</span>
            </div>
          </div>

          {/* Right Photo */}
          <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[420px]">
            <img
              src="/images/home-hero.jpg"
              alt="M M Enterprise housekeeping specialist wiping a sunlit wooden surface"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 rounded-2xl bg-[#E5EEDB] px-6 py-5 sm:grid-cols-3 sm:px-8">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4E1C7] bg-white text-[#153726]">
              <Star className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#13261B]">
                {BUSINESS_INFO.rating} on Justdial
              </p>
              <p className="text-xs text-[#5C6960]">
                Based on {BUSINESS_INFO.totalRatings} ratings
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4E1C7] bg-white text-[#153726]">
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#13261B]">
                Established in {BUSINESS_INFO.establishedYear}
              </p>
              <p className="text-xs text-[#5C6960]">Based in Ahmedabad</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4E1C7] bg-white text-[#153726]">
              <Leaf className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#13261B]">Eco-friendly housekeeping</p>
              <p className="text-xs text-[#5C6960]">Listed on Justdial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#475A4D] uppercase">
              Our Services
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#13261B] sm:text-[34px]">
              Cleaning for every kind of space
            </h2>
            <p className="mt-2 text-sm text-[#5C6960]">
              From a hotel room to a busy campus, find the right housekeeping service for your
              property.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[#DCE1D5] bg-white px-4 py-2.5 text-xs font-semibold text-[#13261B] transition-colors hover:bg-[#EDF2E7]"
          >
            <span>View all services</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onEnquireService(service.title)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E5E7E0] bg-white text-left transition-all hover:-translate-y-0.5 hover:border-[#C7D4BD] hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5EEDB]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4.5">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#5C6960] uppercase">
                    {service.category}
                  </p>
                  <h3 className="mt-1.5 text-[15px] leading-snug font-bold text-[#13261B]">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-4 text-xs font-medium text-[#5C6960]">{service.priceLabel}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
};
