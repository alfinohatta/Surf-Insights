import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Section } from './section';
import { Scene } from '../3d-scene';

export function HeroSection() {
  return (
    <Section id="home" className="relative isolate overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 opacity-20">
         <Scene shape="torusKnot" />
      </div>
      <div className="mx-auto max-w-4xl text-center relative z-10">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          Transform Market Noise into{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Quantifiable Alpha
          </span>
        </h1>
        <div className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl mx-auto">
          <p>Surf Insights is the AI-native command center for elite crypto traders, analysts, and institutional funds. We synthesize and structure billions of fragmented data points from on-chain, social, and web sources, empowering you to detect, analyze, and act on market-moving narratives before they become mainstream. Stop drowning in data—start navigating with strategic intelligence.</p>
        </div>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href="#pricing">
              Request Full Access Trial <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#collections">
              Explore Data Collections
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
