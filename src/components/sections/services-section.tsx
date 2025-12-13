import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Search, Bot, Feather } from 'lucide-react';
import { Section } from './section';

const services = [
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Real-Time Analytics Engine',
    description: 'Instantly process and visualize terabytes of blockchain data from multiple L1s and L2s. Never miss a market-moving event with block-by-block data ingestion.',
  },
  {
    icon: <Search className="h-8 w-8 text-primary" />,
    title: 'Cross-Domain Research',
    description: 'Our AI agent conducts deep research across on-chain data, social feeds, and millions of web sources to uncover emerging narratives and thematic trends.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI-Synthesized Insights',
    description: 'Move beyond raw data. Receive automated reports, anomaly alerts, and predictive analytics that highlight critical signals and cut through the market noise.',
  },
  {
    icon: <Feather className="h-8 w-8 text-primary" />,
    title: 'Natural Language Interface',
    description: 'Interact with complex crypto data using simple, conversational language. Ask questions like "Show me whale wallets buying new AI tokens" and get instant answers.',
  },
];

export function ServicesSection() {
  return (
    <Section id="services" className="bg-secondary">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Intelligence, Not Just Information</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Our platform is an integrated suite of services engineered to provide a decisive analytical advantage. We equip you with the tools to master the complexities of the crypto markets, from real-time monitoring to automated AI discovery.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Card key={service.title} className="text-center hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                {service.icon}
              </div>
              <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
              <CardDescription className="mt-2 text-base">{service.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
}
