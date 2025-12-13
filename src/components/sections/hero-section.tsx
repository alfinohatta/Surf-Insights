import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Section } from './section';

export function HeroSection() {
  return (
    <Section id="home" className="relative isolate overflow-hidden bg-background">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          Turn Fragmented Data into{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Actionable Insights
          </span>
        </h1>
        <div className="mt-6 text-lg leading-8 text-muted-foreground">
          <p>Surf Insights is an AI-powered crypto command hub that transforms fragmented data from on-chain sources, social media, and web research into actionable insights for traders, analysts, and builders.</p>
        </div>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href="#about">
              Explore Surf <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#contact">
              Request Demo
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
