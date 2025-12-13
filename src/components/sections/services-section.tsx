import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Search, Bot, Feather } from 'lucide-react';
import { Section } from './section';

const services = [
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Real-Time Analytics',
    description: 'Process and visualize terabytes of blockchain data from multiple sources in real-time. Never miss a market-moving event.',
  },
  {
    icon: <Search className="h-8 w-8 text-primary" />,
    title: 'In-Depth Research',
    description: 'Leverage our AI to conduct deep research across on-chain data, social feeds, and millions of web sources to uncover emerging narratives.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Insights',
    description: 'Go beyond raw data. Our platform provides automated reports, anomaly detection, and predictive analytics to give you a clear edge.',
  },
  {
    icon: <Feather className="h-8 w-8 text-primary" />,
    title: 'Natural Language Queries',
    description: 'Interact with complex crypto data using simple, conversational language. Ask questions, get answers, and iterate your analysis instantly.',
  },
];

export function ServicesSection() {
  return (
    <Section id="services" className="bg-secondary">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">An Unfair Advantage</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Our platform offers a suite of services designed to provide you with a competitive edge. From real-time analytics to automated AI reports, we provide the tools you need to master the crypto markets.</p>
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
