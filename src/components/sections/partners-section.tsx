import { Section } from './section';

const partners = [
  'AlphaBlock Ventures',
  'Nexus Chain Labs',
  'Quantum Ledger Solutions',
  'ChainLink Capital',
  'DeFi Bridge Protocol',
  'Token Metrics Inc.',
  'Proof of Stake Alliance',
  'Ether Capital',
];

export function PartnersSection() {
  return (
    <Section id="partners" className="bg-secondary">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Ecosystem Partners</h2>
        <div className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          <p>We believe in the power of collaboration to drive the crypto ecosystem forward. We partner with leading venture funds, protocols, and data providers to enhance our platform and contribute to a more transparent and efficient market.</p>
        </div>
      </div>
      <div className="mt-12">
        <div className="grid grid-cols-2 items-center justify-center gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-4">
          {partners.map((partner) => (
            <div key={partner} className="text-center">
              <span className="text-xl font-semibold text-muted-foreground grayscale transition hover:grayscale-0 hover:text-foreground">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
