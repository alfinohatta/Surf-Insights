import { Button } from '@/components/ui/button';
import { Section } from './section';

const careers = [
  {
    title: 'Senior Frontend Engineer (React & Next.js)',
    location: 'Remote (Global)',
    department: 'Engineering',
    description: 'Build and refine the user-facing experience of our analytics platform, creating intuitive, high-performance interfaces for complex data visualization.'
  },
  {
    title: 'AI/ML Research Scientist (NLP & Time Series)',
    location: 'Remote (Global)',
    department: 'Research & Development',
    description: 'Pioneer new models for market narrative detection, sentiment analysis, and predictive on-chain analytics to power the core of our insights engine.'
  },
  {
    title: 'Product Manager, DeFi Integrations',
    location: 'New York, NY or Remote (US)',
    department: 'Product',
    description: 'Own the roadmap for integrating new L1/L2 ecosystems and DeFi protocols, ensuring our platform provides the most comprehensive data in the industry.'
  },
  {
    title: 'Quantitative Analyst (Crypto Markets)',
    location: 'London, UK or Remote (EU)',
    department: 'Analytics',
    description: 'Bridge the gap between data and alpha by designing and backtesting novel trading strategies and analytical models using our proprietary datasets.'
  },
  {
    title: 'Head of Community & Growth',
    location: 'Remote (Global)',
    department: 'Marketing',
    description: 'Lead the charge in building a vibrant, engaged community of power-users, and drive strategic initiatives to expand our reach across the crypto ecosystem.'
  },
];

export function CareersSection() {
  return (
    <Section id="careers">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Join Us in Building the Future of Crypto Intelligence</h2>
        <div className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          <p>We are a results-oriented, fully-distributed team of builders, researchers, and financial experts united by a single passion: making crypto markets more transparent and efficient. We tackle deeply complex challenges at the nexus of AI, big data, and finance. If you are driven to create category-defining products and thrive in an environment of intellectual curiosity, let's connect.</p>
        </div>
      </div>
      <div className="mt-12 max-w-4xl mx-auto">
        <ul className="space-y-4">
          {careers.map((career) => (
             <li key={career.title} className="p-4 border rounded-lg hover:bg-secondary transition-colors">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div className="flex-1 mb-4 sm:mb-0">
                  <p className="font-semibold text-lg">{career.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{career.location} &bull; {career.department}</p>
                </div>
                <Button variant="outline">View & Apply</Button>
              </div>
              <p className="mt-3 text-muted-foreground text-sm">{career.description}</p>
            </li>
          ))}
        </ul>
        <div className="text-center mt-8">
            <p className="text-muted-foreground">Our team is always growing. Don't see a role that fits? <a href="#" className="text-primary hover:underline font-medium">Send us your resume</a> and tell us how you can make an impact.</p>
        </div>
      </div>
    </Section>
  );
}
