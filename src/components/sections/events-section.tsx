import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Section } from './section';

const events = [
  {
    date: 'OCT 22',
    title: 'Web3 Builders Summit',
    description: 'A two-day virtual summit focused on the future of dApps. Join talks from industry leaders on modular architecture, zero-knowledge proofs, and creating delightful user experiences in a decentralized world.',
    location: 'Online',
  },
  {
    date: 'NOV 05',
    title: 'DeFi Alpha: A Data Masterclass',
    description: 'This live, hands-on webinar will guide you through using Surf Insights to find verifiable alpha in DeFi. Learn advanced on-chain forensics and narrative-spotting techniques directly from our research team.',
    location: 'Webinar',
  },
  {
    date: 'DEC 01',
    title: 'Crypto Traders London Meetup',
    description: 'An exclusive, informal meetup for professional traders and quants. Discuss strategies, market structure, and network with your peers over drinks. Sponsored and hosted by Surf Insights.',
    location: 'London, UK',
  },
];

export function EventsSection() {
  return (
    <Section id="events">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Connect with the Community</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>We believe learning and growth happen best in community. Join us at our upcoming digital and in-person events to connect with fellow crypto professionals, learn from experts, and get a sneak peek at the future of the Surf Insights platform.</p>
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
              <Button variant="outline" className='w-full'>RSVP and Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
