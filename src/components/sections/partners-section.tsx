import { Section } from './section';

const partners = [
  'Alpha Ventures',
  'Nexus Labs',
  'Quantum Ledger',
  'Chain Capital',
  'DeFi Bridge',
  'Token Metrics',
];

export function PartnersSection() {
  return (
    <Section id="partners" className="bg-secondary">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Partners</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>We collaborate with leading companies and protocols in the crypto ecosystem to enhance our data offerings and provide more value to our users. Our partners are integral to our mission.</p>
        </div>
      </div>
      <div className="mt-12">
        <div className="grid grid-cols-2 items-center justify-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div key={partner} className="text-center">
              <span className="text-xl font-semibold text-muted-foreground grayscale transition hover:grayscale-0">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
