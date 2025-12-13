import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, Search, Bot, Feather } from 'lucide-react';
import { Section } from './section';

const services = [
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Real-Time Analytics',
    description: 'Process and visualize crypto data from multiple sources in real-time for immediate insights.',
  },
  {
    icon: <Search className="h-8 w-8 text-primary" />,
    title: 'In-Depth Research',
    description: 'Leverage AI to conduct deep research across on-chain data, social feeds, and the web.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'Automated Execution',
    description: 'Design and deploy automated trading and analysis tools based on your custom queries.',
  },
  {
    icon: <Feather className="h-8 w-8 text-primary" />,
    title: 'Natural Language Queries',
    description: 'Interact with complex crypto data using simple, conversational language.',
  },
];

export function ServicesSection() {
  return (
    <Section id="services" className="bg-secondary">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Our Services</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Our platform offers a suite of services designed to provide you with a competitive edge. From real-time analytics to automated execution, we provide the tools you need to navigate the crypto markets.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Card key={service.title} className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                {service.icon}
              </div>
              <CardTitle className="mt-4">{service.title}</CardTitle>
              <CardDescription className="mt-2">{service.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Section>
  );
}
