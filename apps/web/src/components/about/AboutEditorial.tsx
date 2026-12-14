import React from 'react';
import { Target, Eye, Building2 } from 'lucide-react';

const companyDetails = [
  { label: 'Product / Brand Name', value: 'BusinessFirst' },
  { label: 'Parent Company', value: 'BeFirst Media and Publishing FZE' },
  { label: 'Type of Business', value: 'Online Business Articles and Publishing' },
  { label: 'Licence', value: 'Sharjah Publishing City, UAE' },
];

const AboutEditorial = () => {
  return (
    <div className="w-full lg:flex-1 flex flex-col gap-6">
      {/* Title with matching site style (red title + gray divider) */}
      <div className="flex items-center w-full gap-4">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#FF0202]">
          About Us
        </h1>
        <div className="h-[2px] flex-1 bg-gray-300"></div>
      </div>

      {/* Intro Paragraphs */}
      <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed font-normal">
        <p>
          <strong className="font-semibold text-[#24214c]">BusinessFirst</strong> is part of{' '}
          <strong className="font-semibold text-[#24214c]">BeFirst Media and Publishing FZE</strong>,
          which is based in Sharjah Publishing City in the United Arab Emirates. Our portal produces
          quality, engaging content on UAE and global business matters and issues.
        </p>

        <p>
          To this end, we endeavour to provide our audience with up-to-date knowledge on various
          areas of interest to both businesses and business professionals, such as business
          expansion, investment, real estate, technology, banking, finance, oil, gas and energy,
          together with entrepreneurship and innovation.
        </p>
      </div>

      {/* Our Mission & Vision */}
      <div className="space-y-6 pt-2">
        {/* Our Mission */}
        <section className="p-6 rounded-2xl bg-[#f8f9fb] border-l-4 border-[#FF0202] border border-gray-200/80 shadow-2xs space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FF0202]/10 text-[#FF0202] flex items-center justify-center shrink-0">
              <Target size={18} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#24214c] font-newsreader">
              Our Mission
            </h2>
          </div>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            At BusinessFirst, we aim to keep readers informed about the developments shaping the
            regional and global economy. From UAE business news growth and investment opportunities
            to real estate, technology, banking, finance, energy, entrepreneurship and innovation, we
            cover topics that matter to businesses, professionals, investors and decision-makers.
          </p>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            We are keen to establish BusinessFirst as an excellent online resource for users to gain
            recent knowledge about UAE and business related matters.
          </p>
        </section>

        {/* Vision */}
        <section className="p-6 rounded-2xl bg-[#f8f9fb] border-l-4 border-[#24214c] border border-gray-200/80 shadow-2xs space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#24214c]/10 text-[#24214c] flex items-center justify-center shrink-0">
              <Eye size={18} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#24214c] font-newsreader">
              Vision
            </h2>
          </div>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            We want to develop BusinessFirst so that it becomes well recognised as an online source
            of UAE business related information and so our audience can continue to engage with
            interesting and relevant business related information and opportunities.
          </p>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            By regularly supplying interesting, good quality and specialised content we wish to
            further add to the UAE&apos;s business information environment.
          </p>
        </section>
      </div>

      {/* Company Details */}
      <section className="pt-2 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#24214c]/10 text-[#24214c] flex items-center justify-center shrink-0">
            <Building2 size={18} />
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-[#24214c] font-newsreader">
            Company Details
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {companyDetails.map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-xl bg-[#f8f9fa] border border-gray-200/80 flex flex-col gap-1"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                {item.label}
              </span>
              <span className="text-sm md:text-base font-semibold text-[#24214c]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutEditorial;
