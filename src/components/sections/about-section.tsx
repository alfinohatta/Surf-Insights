import { Section } from './section';

export function AboutSection() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6 text-center lg:text-left">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Our Mission: Clarity in the Crypto Chaos
          </h2>
          <div className="text-lg text-muted-foreground space-y-4">
            <p>Surf Insights was founded on a simple principle: the crypto world is drowning in data, but starving for wisdom. We are an AI-powered crypto command hub designed to transform fragmented, overwhelming information from on-chain sources, social media, and web research into clear, actionable insights.</p>
            <p>Our goal is to empower traders, analysts, and builders with the tools they need to navigate the complexities of the digital asset landscape with confidence and precision. We cut through the noise so you can focus on what matters most—making informed decisions.</p>
          </div>
        </div>
        <div className="flex items-center justify-center">
            <div className="w-full max-w-md space-y-4 rounded-lg border bg-secondary/50 p-6 shadow-md">
                <h3 className="text-xl font-semibold text-center">Core Values</h3>
                <ul className="list-disc list-inside space-y-2 text-left text-muted-foreground">
                    <li><span className="font-semibold text-foreground">Insight-Driven:</span> We believe data is only as valuable as the insights it provides.</li>
                    <li><span className="font-semibold text-foreground">User-Centric:</span> Our tools are built for humans, designed for clarity and ease of use.</li>
                    <li className="font-semibold text-foreground">Unwavering Integrity: We are committed to providing unbiased, transparent data.</li>
                    <li className="font-semibold text-foreground">Constant Innovation: The crypto space evolves fast. So do we.</li>
                </ul>
            </div>
        </div>
      </div>
    </Section>
  );
}
