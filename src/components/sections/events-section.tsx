import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Section } from './section';

const events = [
  {
    date: 'OCT 22',
    title: 'Web3 Builders Summit',
    description: 'Join us for a deep dive into the future of decentralized applications, featuring talks from industry leaders on scalability, security, and user experience.',
    location: 'Online',
  },
  {
    date: 'NOV 05',
    title: 'DeFi Alpha: A Data Masterclass',
    description: 'A live, hands-on webinar demonstrating how to leverage Surf Insights to identify alpha in DeFi. Learn advanced on-chain analysis techniques.',
    location: 'Webinar',
  },
  {
    date: 'DEC 01',
    title: 'Crypto Traders London Meetup',
    description: 'An informal meetup for professional traders to discuss strategies, market trends, and network with peers over drinks. Sponsored by Surf Insights.',
    location: 'London, UK',
  },
];

export function EventsSection() {
  return (
    <Section id="events">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Community & Events</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Join our growing community at upcoming digital and physical events. Connect with fellow crypto enthusiasts, learn from experts, and get a firsthand look at the latest features from the Surf Insights platform.</p>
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
              <Button variant="outline" className='w-full'>Register Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
