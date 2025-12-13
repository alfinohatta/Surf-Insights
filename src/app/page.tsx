import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { ServicesSection } from '@/components/sections/services-section';
import { CollectionsSection } from '@/components/sections/collections-section';
import { PricingSection } from '@/components/sections/pricing-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { PartnersSection } from '@/components/sections/partners-section';
import { EventsSection } from '@/components/sections/events-section';
import { FAQSection } from '@/components/sections/faq-section';
import { CareersSection } from '@/components/sections/careers-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CollectionsSection />
        <PricingSection />
        <TestimonialsSection />
        <PartnersSection />
        <EventsSection />
        <FAQSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
