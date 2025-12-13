import { Button } from '@/components/ui/button';
import { Section } from './section';

const careers = [
  {
    title: 'Senior Frontend Engineer (React & Next.js)',
    location: 'Remote (Global)',
    department: 'Engineering',
  },
  {
    title: 'AI/ML Research Scientist (NLP & Time Series)',
    location: 'Remote (Global)',
    department: 'Research & Development',
  },
  {
    title: 'Product Manager, DeFi Integrations',
    location: 'New York, NY or Remote (US)',
    department: 'Product',
  },
  {
    title: 'Quantitative Analyst (Crypto Markets)',
    location: 'London, UK or Remote (EU)',
    department: 'Analytics',
  },
  {
    title: 'Head of Community & Growth',
    location: 'Remote (Global)',
    department: 'Marketing',
  },
];

export function CareersSection() {
  return (
    <Section id="careers">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Build the Future of Crypto Intelligence</h2>
        <div className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          <p>We are a passionate, fully-distributed team of builders, traders, and analysts dedicated to making crypto data more accessible and actionable. We thrive on solving complex problems at the intersection of finance and technology. If you are excited about building category-defining products in the Web3 space, we would love to hear from you.</p>
        </div>
      </div>
      <div className="mt-12 max-w-3xl mx-auto">
        <ul className="space-y-4">
          {careers.map((career) => (
            <li key={career.title} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg hover:bg-secondary transition-colors">
              <div className="flex-1 mb-4 sm:mb-0">
                <p className="font-semibold">{career.title}</p>
                <p className="text-sm text-muted-foreground">{career.location} &bull; {career.department}</p>
              </div>
              <Button variant="outline">View & Apply</Button>
            </li>
          ))}
        </ul>
        <div className="text-center mt-8">
            <p className="text-muted-foreground">Don't see a role that fits? <a href="#" className="text-primary hover:underline">Send us your resume</a>.</p>
        </div>
      </div>
    </Section>
  );
}
