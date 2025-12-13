import { Section } from './section';

const partners1 = [
  'AlphaBlock Ventures',
  'Nexus Chain Labs',
  'Quantum Ledger Solutions',
  'ChainLink Capital',
  'DeFi Bridge Protocol',
  'Token Metrics Inc.',
];

const partners2 = [
  'Proof of Stake Alliance',
  'Ether Capital',
  'Polygon Ecosystem Fund',
  'Solana Capital',
  'The Arbitrum Foundation',
  'Avalanche Labs',
];

export function PartnersSection() {
  return (
    <Section id="partners" className="bg-secondary/50">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Powering the Ecosystem's Sharpest Minds</h2>
        <div className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          <p>Progress is a collective endeavor. We forge deep, symbiotic partnerships with leading venture funds, protocols, and data providers to enrich our platform, contribute to open data standards, and foster a more transparent, efficient market for every participant.</p>
        </div>
      </div>

      <div className="relative mt-16 flex h-48 flex-col justify-center gap-y-8 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-secondary/50 to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-secondary/50 to-transparent z-10" />


        {/* Lane 1 */}
        <div className="flex animate-[scroll-x_40s_linear_infinite] items-center gap-x-12 will-change-transform">
          {[...partners1, ...partners1].map((partner, index) => (
            <div key={index} className="flex-shrink-0 text-center">
              <span className="whitespace-nowrap text-2xl font-semibold text-muted-foreground transition hover:text-foreground">{partner}</span>
            </div>
          ))}
        </div>

        {/* Lane 2 (Opposite Direction) */}
        <div className="flex animate-[scroll-x-reverse_50s_linear_infinite] items-center gap-x-12 will-change-transform">
          {[...partners2, ...partners2].map((partner, index) => (
            <div key={index} className="flex-shrink-0 text-center">
              <span className="whitespace-nowrap text-2xl font-semibold text-muted-foreground transition hover:text-foreground">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}