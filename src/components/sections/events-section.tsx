import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Section } from './section';

const events = [
  {
    date: 'OCT 22',
    title: 'Web3 Builders Summit: The Scalability Frontier',
    description: 'A two-day virtual summit exploring the future of decentralized applications. Join technical talks from industry leaders on modular blockchain architecture, the latest in zero-knowledge proofs, and strategies for creating frictionless user experiences.',
    location: 'Online',
  },
  {
    date: 'NOV 05',
    title: 'DeFi Alpha Masterclass: On-Chain Forensics',
    description: 'A live, hands-on webinar where our lead research analysts guide you through using Surf Insights to uncover verifiable alpha. Learn advanced on-chain forensics, wallet profiling, and narrative-spotting techniques.',
    location: 'Webinar',
  },
  {
    date: 'DEC 01',
    title: 'Institutional Crypto & Quant London',
    description: 'An exclusive, invitation-only meetup for professional traders, quants, and fund managers. Join us for an evening of candid discussion on market structure, quantitative strategies, and alpha generation. Hosted by Surf Insights.',
    location: 'London, UK',
  },
];

export function EventsSection() {
  return (
    <Section id="events">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Connect with the Crypto Vanguard</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>We firmly believe that learning and innovation accelerate in community. Join us at our upcoming digital and in-person events to network with fellow crypto professionals, learn from industry pioneers, and get an inside look at the future of the Surf Insights platform.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {events.map((event) => (
          <Card key={event.title} className="flex flex-col hover:border-primary transition-all duration-300">
            <CardHeader className="flex-1">
              <div className="flex justify-between items-center">
                <p className="text-sm font-semibold text-primary">{event.date}</p>
                <p className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-1 rounded-full">{event.location}</p>
              </div>
              <CardTitle className="mt-2 text-xl">{event.title}</CardTitle>
              <CardDescription className="mt-2 text-base">{event.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="outline" className='w-full'>Request Invite & Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
