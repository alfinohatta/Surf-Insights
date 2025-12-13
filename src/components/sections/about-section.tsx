import { DynamicContent } from '@/components/dynamic-content';
import { ThreeScene } from '@/components/three-scene';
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
            <DynamicContent sectionName="About" />
          </div>
        </div>
        <div className="flex items-center justify-center">
          <ThreeScene className="max-w-md" />
        </div>
      </div>
    </Section>
  );
}
