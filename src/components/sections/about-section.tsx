import { Section } from './section';

export function AboutSection() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6 text-center lg:text-left">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Our Mission: Decoding the Digital Asset Frontier
          </h2>
          <div className="text-lg text-muted-foreground space-y-4">
            <p>Surf Insights was born from a collective frustration. As traders, builders, and analysts ourselves, we experienced firsthand how the crypto landscape was paradoxically overflowing with data yet barren of true wisdom. We are on a mission to solve this by building an AI-powered crypto command hub that synthesizes the relentless stream of on-chain metrics, social media chatter, and web-wide research into a coherent, actionable intelligence layer.</p>
            <p>We are not just another data dashboard. Our purpose is to empower every participant in the crypto economy—from the solo trader to the institutional fund—with the clarity and foresight needed to navigate the market's inherent complexities. We filter out the distracting noise, so you can execute on high-conviction opportunities with confidence.</p>
          </div>
        </div>
        <div className="flex items-center justify-center">
            <div className="w-full max-w-md space-y-4 rounded-lg border bg-secondary/50 p-6 shadow-md">
                <h3 className="text-xl font-semibold text-center">Our Guiding Principles</h3>
                <ul className="list-disc list-inside space-y-3 text-left text-muted-foreground">
                    <li><span className="font-semibold text-foreground">Radical Insightfulness:</span> We relentlessly pursue the "why" behind the data, transforming raw numbers into strategic intelligence.</li>
                    <li><span className="font-semibold text-foreground">Intuitive by Design:</span> Complexity is our challenge, not our users'. We build powerful tools that feel effortless and are accessible to all.</li>
                    <li><span className="font-semibold text-foreground">Verifiable Integrity:</span> Trust is non-negotiable. We provide transparent, unbiased, and verifiable data, ensuring you can rely on the information we present.</li>
                    <li><span className="font-semibold text-foreground">Proactive Evolution:</span> The crypto market never sleeps, and neither do we. We are committed to continuous innovation, adapting our platform to stay ahead of market dynamics.</li>
                </ul>
            </div>
        </div>
      </div>
    </Section>
  );
}
