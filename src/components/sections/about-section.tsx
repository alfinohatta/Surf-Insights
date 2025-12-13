import { Section } from './section';

export function AboutSection() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6 text-center lg:text-left">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            About Surf Insights
          </h2>
          <div className="text-lg text-muted-foreground space-y-4">
            <p>Surf Insights is an AI-powered crypto command hub that transforms fragmented data from on-chain sources, social media, and web research into actionable insights for traders, analysts, and builders.</p>
          </div>
        </div>
        <div className="flex items-center justify-center">
        </div>
      </div>
    </Section>
  );
}
