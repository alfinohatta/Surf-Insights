import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Section } from './section';
import { Scene } from '../3d-scene';

const services = [
  {
    shape: 'sphere' as const,
    title: 'Low-Latency Analytics Engine',
    description: 'Instantly process and visualize terabytes of blockchain data from multiple L1s and L2s. With block-by-block data ingestion, you will never miss a market-moving on-chain event.',
  },
  {
    shape: 'torus' as const,
    title: 'Cross-Domain AI Research',
    description: 'Our AI agent autonomously conducts deep research across on-chain data, social feeds, and millions of web sources to uncover emerging narratives and thematic investment trends before they are widely recognized.',
  },
  {
    shape: 'icosahedron' as const,
    title: 'AI-Synthesized Alpha',
    description: 'Move beyond raw data entirely. Receive automated alpha reports, smart money alerts, and predictive analytics that highlight critical signals and filter out distracting market noise, delivered directly to you.',
  },
  {
    shape: 'torusKnot' as const,
    title: 'Natural Language Interface',
    description: 'Interact with complex, multi-chain crypto data using simple, conversational language. Ask questions like "Show me whale wallets accumulating new AI tokens on Solana" and receive instant, structured answers.',
  },
];

export function ServicesSection() {
  return (
    <Section id="services" className="bg-secondary">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">An Engine for Intelligence, Not Just Information</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Our platform is an integrated suite of services engineered to provide a decisive and sustainable analytical advantage. We equip you with the advanced tools to master the complexities of the crypto markets, from low-latency monitoring to fully automated AI-driven discovery.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Card key={service.title} className="text-center hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1 overflow-hidden">
            <CardHeader>
              <div className="mx-auto h-40 w-40 flex items-center justify-center mb-4">
                <Scene shape={service.shape} />
              </div>
              <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">{service.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
