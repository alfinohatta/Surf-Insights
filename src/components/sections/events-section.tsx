import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Section } from './section';

const events = [
  {
    date: 'OCT 22',
    title: 'Web3 Builders Summit',
    description: 'Join us for a deep dive into the future of decentralized applications.',
  },
  {
    date: 'NOV 05',
    title: 'DeFi Analytics Webinar',
    description: 'A live webinar on using Surf Insights for advanced DeFi analytics.',
  },
  {
    date: 'DEC 01',
    title: 'Crypto Traders Meetup',
    description: 'An informal meetup for traders to discuss strategies and market trends.',
  },
];

export function EventsSection() {
  return (
    <Section id="events">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Upcoming Events</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Join our community at upcoming events, webinars, and meetups. Connect with fellow crypto enthusiasts, learn from experts, and get a firsthand look at the latest features from Surf Insights.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {events.map((event) => (
          <Card key={event.title} className="flex flex-col">
            <CardHeader className="flex-1">
              <p className="text-sm font-semibold text-primary">{event.date}</p>
              <CardTitle className="mt-2">{event.title}</CardTitle>
              <CardDescription className="mt-2">{event.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="outline">Learn More</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}
