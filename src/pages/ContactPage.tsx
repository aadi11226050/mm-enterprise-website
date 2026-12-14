import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/business';

interface ContactPageProps {
  preselectedService?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ preselectedService = '' }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService);
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setService('');
    setLocation('');
    setDetails('');
    setSubmitted(false);
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#E5EEDB] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#475A4D] uppercase">
            Contact Us / Ahmedabad
          </p>
          <div className="mt-3 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <h1 className="text-4xl leading-[1.06] font-bold tracking-tight text-[#13261B] sm:text-5xl">
              Let&apos;s talk cleaning.
            </h1>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#48574C]">
              Tell us about your space and the kind of cleaning or housekeeping you need.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[#E5E7E0] bg-white p-6">
              <h2 className="text-2xl font-bold tracking-tight text-[#13261B]">Get in touch</h2>

              <div className="mt-5 flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E5EEDB] text-[#153726]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#13261B]">Phone</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-0.5 block text-sm text-[#5C6960] hover:text-[#153726]"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              <hr className="my-4 border-[#EFF1EB]" />

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E5EEDB] text-[#153726]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#13261B]">Address</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#5C6960]">
                    {BUSINESS_INFO.fullAddress}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#153726] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E4B35]"
                >
                  <span>Call now</span>
                  <Phone className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE1D5] bg-white px-4 py-2.5 text-xs font-semibold text-[#13261B] transition-colors hover:bg-[#EDF2E7]"
                >
                  <span>Get directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Dark Green Location Card */}
            <div className="rounded-2xl bg-[#153726] p-6 text-white">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#B9D97A] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                <span>Our Location</span>
              </div>
              <p className="mt-2.5 text-2xl font-bold tracking-tight">Nana Chiloda</p>
              <p className="mt-1 text-sm text-[#BDD0C4]">
                Ahmedabad, Gujarat {BUSINESS_INFO.postalCode}
              </p>
              <p className="mt-3 text-xs text-[#9BB0A3]">
                Open until {BUSINESS_INFO.closingTime}
              </p>
            </div>
          </div>

          {/* Right Column: Quote Form */}
          <div className="rounded-2xl border border-[#E5E7E0] bg-white p-6 sm:p-8 lg:col-span-8">
            <h2 className="text-2xl font-bold tracking-tight text-[#13261B]">Request a quote</h2>
            <p className="mt-1.5 text-sm text-[#5C6960]">
              Share a few details so we can discuss what your space needs.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#D4E1C7] bg-[#F1F6EA] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#153726]" />
                  <div>
                    <h3 className="text-base font-bold text-[#13261B]">
                      Enquiry ready for {BUSINESS_INFO.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#48574C]">
                      Thank you, <span className="font-semibold">{fullName}</span>. For immediate
                      scheduling or pricing confirmation, call us directly on{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold text-[#153726] underline"
                      >
                        {BUSINESS_INFO.phone}
                      </a>
                      .
                    </p>

                    <div className="mt-4 space-y-1 rounded-lg bg-white/80 p-3.5 text-xs text-[#48574C]">
                      <p>
                        <span className="font-semibold text-[#13261B]">Phone:</span> {phone}
                      </p>
                      {service && (
                        <p>
                          <span className="font-semibold text-[#13261B]">Service:</span> {service}
                        </p>
                      )}
                      {location && (
                        <p>
                          <span className="font-semibold text-[#13261B]">Location:</span>{' '}
                          {location}
                        </p>
                      )}
                      {details && (
                        <p>
                          <span className="font-semibold text-[#13261B]">Notes:</span> {details}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#153726] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E4B35]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>Call {BUSINESS_INFO.phone}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="cursor-pointer rounded-lg border border-[#DCE1D5] bg-white px-4 py-2 text-xs font-semibold text-[#13261B] hover:bg-[#EDF2E7]"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#13261B]"
                    >
                      Full name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-[#E3E6DC] bg-[#F4F5F0] px-3.5 py-2.5 text-sm text-[#13261B] placeholder:text-[#7E8980] focus:border-[#153726] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#13261B]"
                    >
                      Phone number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your phone number"
                      className="mt-1.5 w-full rounded-xl border border-[#E3E6DC] bg-[#F4F5F0] px-3.5 py-2.5 text-sm text-[#13261B] placeholder:text-[#7E8980] focus:border-[#153726] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-semibold text-[#13261B]">
                    Service
                  </label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E3E6DC] bg-[#F4F5F0] px-3.5 py-2.5 text-sm text-[#13261B] focus:border-[#153726] focus:bg-white focus:outline-none"
                  >
                    <option value="">Choose a service</option>
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                        {item.priceLabel.includes('₹') ? ` (${item.priceLabel})` : ''}
                      </option>
                    ))}
                    <option value="Residential Property Cleaning">
                      Residential Property Cleaning
                    </option>
                    <option value="Commercial Property Cleaning">
                      Commercial Property Cleaning
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-xs font-semibold text-[#13261B]"
                  >
                    Property location
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Area or neighbourhood"
                    className="mt-1.5 w-full rounded-xl border border-[#E3E6DC] bg-[#F4F5F0] px-3.5 py-2.5 text-sm text-[#13261B] placeholder:text-[#7E8980] focus:border-[#153726] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="details" className="block text-xs font-semibold text-[#13261B]">
                    Tell us what you need
                  </label>
                  <textarea
                    id="details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Property type, size and preferred cleaning schedule"
                    className="mt-1.5 w-full rounded-xl border border-[#E3E6DC] bg-[#F4F5F0] px-3.5 py-2.5 text-sm text-[#13261B] placeholder:text-[#7E8980] focus:border-[#153726] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#153726] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E4B35]"
                  >
                    <span>Send enquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
