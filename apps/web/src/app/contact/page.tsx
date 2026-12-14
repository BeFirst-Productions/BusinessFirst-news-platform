import React from 'react';
import { getPageSeoProps } from '@/lib/fetchPageSeo';
import { buildMetadata } from '@/components/seo/seo.types';
import SectionContainer from "@/components/SectionContainer";
import ContactBreadcrumbs from "@/components/contact/ContactBreadcrumbs";
import ContactNewsroom from "@/components/contact/ContactNewsroom";
import ContactSocials from "@/components/contact/ContactSocials";
import ContactForm from "@/components/contact/ContactForm";
import FullWidthAdBanner from '@/components/FullWidthAdBanner';

export async function generateMetadata() {
  const seoProps = await getPageSeoProps('contact');
  return buildMetadata(seoProps);
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center w-full">
      {/* Breadcrumbs */}
      <ContactBreadcrumbs />

      {/* Main Section */}
      <SectionContainer className="bg-white ">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-14 items-start w-full">
          {/* Left Column: Heading, Intro & Help Categories */}
          <ContactNewsroom />

          {/* Right Column: Office Address & Social Media Card */}
          <ContactSocials />
        </div>

        {/* Lower Row: Form */}
        <div className="w-full mt-16">
          <ContactForm />
        </div>
        <div className='w-full py-8 md:py-12'>
          <FullWidthAdBanner ratio="contact_bottom" targetPage="contact" imageUrl="/ads/invest-first_1600x140.jpeg" />
        </div>
      </SectionContainer>
    </main>
  );
}
