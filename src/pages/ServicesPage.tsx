import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageId, SERVICES } from '../data/business';
import { CtaBanner } from '../components/CtaBanner';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
  onEnquireService: (serviceTitle: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onEnquireService }) => {
  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-[#E5EEDB] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#475A4D] uppercase">
            Services / Ahmedabad
          </p>
          <div className="mt-3 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <h1 className="text-4xl leading-[1.06] font-bold tracking-tight text-[#13261B] sm:text-5xl">
              Cleaning &amp;
              <br />
              housekeeping
            </h1>
            <div className="max-w-sm">
              <p className="text-[15px] leading-relaxed text-[#48574C]">
                Explore housekeeping and cleaning options for homes, hotels, campuses and
                workplaces.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#153726] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E4B35]"
              >
                <span>Ask for a quote</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Directory */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#475A4D] uppercase">
          Service Directory
        </p>
        <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#13261B]">
          Explore our services
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E7E0] bg-white"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E5EEDB]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#5C6960] uppercase">
                    {service.category}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#13261B]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C6960]">{service.shortDescription}</p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EFF1EB] pt-4">
                  <span className="text-[15px] font-bold text-[#13261B]">{service.priceLabel}</span>
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.title)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#DCE1D5] bg-white px-4 py-2 text-xs font-semibold text-[#13261B] transition-colors hover:border-[#153726] hover:bg-[#153726] hover:text-white"
                  >
                    <span>Enquire now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#6B786F]">
          Session prices are listed on Justdial. Confirm pricing and availability when you enquire.
        </p>
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </div>
  );
};
