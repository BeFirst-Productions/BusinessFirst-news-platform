import React from 'react';
import { Newspaper, Megaphone, Handshake, MessageSquare } from 'lucide-react';

const helpTopics = [
  {
    title: 'Editorial and News Enquiries',
    description:
      'Share business announcements, corporate developments, industry updates and informative stories relevant to the UAE and international business community.',
    icon: Newspaper,
  },
  {
    title: 'Sponsored Content and Publishing',
    description:
      'Contact us regarding sponsored articles, brand visibility, business features and digital publishing opportunities.',
    icon: Megaphone,
  },
  {
    title: 'Business Partnerships',
    description:
      'We welcome collaboration opportunities with companies, organisations, entrepreneurs and industry professionals.',
    icon: Handshake,
  },
  {
    title: 'General Enquiries',
    description:
      'For website-related questions, feedback, suggestions or other enquiries, please contact our team.',
    icon: MessageSquare,
  },
];

const ContactNewsroom = () => {
  return (
    <div className="w-full lg:flex-1 flex flex-col gap-6">
      {/* Main Page Title */}
      <div className="flex items-center w-full gap-4">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#FF0202]">
          Contact Us
        </h1>
        <div className="h-[2px] flex-1 bg-gray-300"></div>
      </div>

      {/* Subtitle & Intro */}
      <div className="flex flex-col gap-3">
        <h2 className="text-lg md:text-2xl font-bold text-[#24214c] font-newsreader">
          Get in Touch with BusinessFirst
        </h2>
        <p className="text-gray-700 text-sm md:text-base leading-relaxed font-normal">
          Thank you for visiting BusinessFirst, a digital business publishing portal operated by{' '}
          <strong className="font-semibold text-[#24214c]">BeFirst Media and Publishing FZE</strong>,
          licensed under Sharjah Publishing City, UAE.
        </p>
        <p className="text-gray-700 text-sm md:text-base leading-relaxed font-normal">
          We welcome communication from businesses, entrepreneurs, industry professionals, readers,
          media representatives and organisations interested in business publishing and
          industry-related content.
        </p>
      </div>

      {/* How Can We Help You? */}
      <div className="pt-2 flex flex-col gap-4">
        <h2 className="text-lg md:text-xl font-bold text-[#24214c] font-newsreader">
          How Can We Help You?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {helpTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <div
                key={topic.title}
                className="bg-[#f8f9fa] border border-gray-200/80 rounded-2xl p-5 flex flex-col gap-2.5 hover:border-[#24214c]/30 hover:shadow-sm transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#24214c]/10 text-[#FF0202] flex items-center justify-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-sm md:text-base font-bold text-[#24214c] leading-snug">
                    {topic.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                  {topic.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ContactNewsroom;
