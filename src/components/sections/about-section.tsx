import { Scene } from '../3d-scene';
import { Section } from './section';

export function AboutSection() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6 text-center lg:text-left">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Our Mission: To Forge Clarity from Crypto's Complexity
          </h2>
          <div className="text-lg text-muted-foreground space-y-4">
            <p>At Surf Insights, we see a digital asset landscape that is simultaneously revolutionary and deeply fragmented. We are a team of veteran traders, data scientists, and engineers who grew tired of navigating a market awash in raw data but starved of genuine wisdom. Our mission is to build the definitive AI-powered crypto command center, a platform that transforms the chaotic streams of on-chain metrics, social media discourse, and global news into a coherent, actionable intelligence layer.</p>
            <p>We are meticulously engineering a system to empower every crypto participant—from the ambitious solo trader to the sophisticated institutional fund—with the clarity and foresight required to master the market’s inherent volatility. Our purpose is to filter signal from noise, allowing you to execute high-conviction strategies with unwavering confidence.</p>
          </div>
        </div>
        <div className="flex items-center justify-center h-80 lg:h-96">
            <Scene shape="icosahedron" />
        </div>
      </div>
    </Section>
  );
}
