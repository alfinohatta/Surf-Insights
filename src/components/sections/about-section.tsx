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
        <div className="flex items-center justify-center">
            <div className="w-full max-w-md space-y-4 rounded-lg border bg-secondary/50 p-6 shadow-md">
                <h3 className="text-xl font-semibold text-center">Our Core Philosophy</h3>
                <ul className="list-disc list-inside space-y-3 text-left text-muted-foreground">
                    <li><span className="font-semibold text-foreground">Intelligence over Information:</span> We go beyond surface-level data, relentlessly pursuing the 'why' to deliver deep, strategic intelligence that drives decisions.</li>
                    <li><span className="font-semibold text-foreground">Effortless Power:</span> We believe the most powerful tools should feel intuitive. We shoulder the burden of complexity, delivering a seamless and accessible user experience.</li>
                    <li><span className="font-semibold text-foreground">Unyielding Integrity:</span> In a market where trust is paramount, our commitment to transparent, unbiased, and verifiable data is absolute. Every insight is traceable to its source.</li>
                    <li><span className="font-semibold text-foreground">Relentless Adaptation:</span> The crypto market is in a state of perpetual motion, and so are we. Our platform is built for continuous evolution, ensuring you always stay ahead of market dynamics.</li>
                </ul>
            </div>
        </div>
      </div>
    </Section>
  );
}
