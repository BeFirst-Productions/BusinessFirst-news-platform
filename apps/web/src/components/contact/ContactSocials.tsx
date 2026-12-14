import React from 'react';
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { MapPin, Mail, ShieldCheck } from 'lucide-react';

const ContactSocials = () => {
  return (
    <div className="w-full lg:w-[38%] shrink-0">
      <div className="bg-[#24214c] rounded-[24px] p-8 flex flex-col gap-6 shadow-xl text-white">

        {/* Office Address Header */}
        <div className="flex flex-col gap-1.5">
          <h3 className="text-xl font-bold text-white tracking-wide font-newsreader">
            Our Office Address
          </h3>
          <p className="text-white/70 text-xs md:text-sm">
            Reach out to us directly through any of the channels below.
          </p>
        </div>

        {/* Info Items List */}
        <div className="flex flex-col gap-5">
          {/* Address */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
              <MapPin size={20} className="text-[#fbbf24]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-white font-bold text-sm md:text-base leading-snug">
                BusinessFirst
              </span>
              <span className="text-white/80 text-xs md:text-sm font-medium leading-relaxed">
                A Product of BeFirst Media and Publishing FZE
              </span>
              <address className="not-italic text-white/85 text-xs md:text-sm leading-relaxed mt-0.5">
                M02-12, Arzoo Building,<br />
                Near Al Twar Centre, Al Qusais,<br />
                Dubai, United Arab Emirates.
              </address>
            </div>
          </div>

          {/* License Authority */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck size={20} className="text-white" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                License Authority
              </span>
              <span className="text-sm font-medium leading-relaxed">
                Sharjah Publishing City, UAE
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
              <Mail size={20} className="text-white" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">Email</span>
              <a href="mailto:info@businessfirstnews.com" className="text-sm font-medium hover:text-[#fbbf24] transition-colors break-all">
                info@businessfirstnews.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-white/10"></div>

        {/* Social Media Links */}
        <div className="flex flex-col gap-4">
          <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">Follow Us</span>
          <div className="flex items-center gap-4">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/businessfirstuae"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#FF0202] hover:scale-105 transition-all duration-300 shadow-md"
            >
              <FaInstagram className="w-5 h-5" />
            </a>

            {/* X (Twitter) */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-black hover:scale-105 transition-all duration-300 shadow-md"
            >
              <FaXTwitter className="w-5 h-5" />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/109375094"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#0077b5] hover:scale-105 transition-all duration-300 shadow-md"
            >
              <FaLinkedinIn className="w-5 h-5" />
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/businessfirstuae"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#1877f2] hover:scale-105 transition-all duration-300 shadow-md"
            >
              <FaFacebookF className="w-5 h-5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactSocials;
