import { Button } from '@/components/ui/button';
import { Section } from './section';

const careers = [
  {
    title: 'Senior Frontend Engineer',
    location: 'Remote',
  },
{
    title: 'AI/ML Research Scientist',
    location: 'Remote',
  },
  {
    title: 'Product Manager, DeFi Tools',
    location: 'New York, NY',
  },
];

export function CareersSection() {
  return (
    <Section id="careers">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Join Our Team</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>We are a passionate team of builders, traders, and analysts dedicated to making crypto data more accessible and actionable. If you are excited about solving complex problems in the Web3 space, we would love to hear from you.</p>
        </div>
      </div>
      <div className="mt-12 max-w-2xl mx-auto">
        <ul className="space-y-4">
          {careers.map((career) => (
            <li key={career.title} className="flex items-center justify-between p-4 border rounded-lg hover:bg-secondary transition-colors">
              <div>
                <p className="font-semibold">{career.title}</p>
                <p className="text-sm text-muted-foreground">{career.location}</p>
              </div>
              <Button variant="outline">Apply</Button>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
