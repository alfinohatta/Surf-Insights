import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Section } from './section';

export function HeroSection() {
  return (
    <Section id="home" className="relative isolate overflow-hidden bg-background">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          Turn Market Noise into{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Actionable Alpha
          </span>
        </h1>
        <div className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl mx-auto">
          <p>Surf Insights is the AI-native command hub for elite traders, analysts, and builders. We synthesize and structure fragmented data from on-chain, social, and web sources, empowering you to identify and act on market-moving narratives before they become mainstream. Stop drowning in data—start navigating with intelligence.</p>
        </div>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href="#pricing">
              Start Your 14-Day Free Trial <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#services">
              Explore Core Features
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
