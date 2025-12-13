import { Button } from '@/components/ui/button';
import { Section } from './section';

const careers = [
  {
    title: 'Senior Frontend Engineer (React & Next.js)',
    location: 'Remote (Global)',
    department: 'Engineering',
    description: 'Spearhead the development of our user-facing analytics platform. You will be responsible for creating highly performant, intuitive, and visually stunning interfaces for complex data visualization, setting the standard for user experience in the crypto data space.'
  },
  {
    title: 'AI/ML Research Scientist (NLP & Time Series)',
    location: 'Remote (Global)',
    department: 'Research & Development',
    description: 'Join our core R&D team to pioneer novel machine learning models. Your work will focus on market narrative detection, advanced sentiment analysis, and predictive on-chain analytics that form the intelligent heart of our insights engine.'
  },
  {
    title: 'Senior Product Manager, DeFi Integrations',
    location: 'New York, NY or Remote (US)',
    department: 'Product',
    description: 'Take full ownership of the product roadmap for integrating new L1/L2 ecosystems, DeFi protocols, and emerging data sources. Your strategic vision will ensure our platform offers the most comprehensive and cutting-edge data in the industry.'
  },
  {
    title: 'Quantitative Analyst (Crypto Markets)',
    location: 'London, UK or Remote (EU)',
    department: 'Analytics',
    description: 'Act as the crucial bridge between raw data and verifiable alpha. You will design, backtest, and deploy novel trading strategies and analytical models using our proprietary datasets, directly influencing the next wave of quantitative tools.'
  },
  {
    title: 'Head of Community & Strategic Growth',
    location: 'Remote (Global)',
    department: 'Marketing',
    description: 'Become the voice of Surf Insights. You will lead the charge in cultivating a vibrant, highly engaged community of power-users and drive strategic initiatives to expand our global footprint across the entire crypto ecosystem.'
  },
];

export function CareersSection() {
  return (
    <Section id="careers">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Build the Future of Financial Intelligence</h2>
        <div className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          <p>We are a lean, fully-distributed team of builders, researchers, and financial experts united by a singular obsession: making crypto markets more transparent, efficient, and accessible. We thrive on solving deeply complex challenges at the nexus of artificial intelligence, big data, and decentralized finance. If you are relentlessly driven to create category-defining products and flourish in an environment of intense intellectual curiosity, we want to hear from you.</p>
        </div>
      </div>
      <div className="mt-12 max-w-4xl mx-auto">
        <div className="space-y-4">
          {careers.map((career) => (
             <div key={career.title} className="p-6 border rounded-lg hover:bg-secondary/50 transition-colors group">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div className="flex-1 mb-4 sm:mb-0">
                  <p className="font-semibold text-lg text-foreground">{career.title}</p>
                  <p className="text-sm text-muted-foreground mt-1">{career.location} &bull; {career.department}</p>
                </div>
                <Button variant="outline" className="group-hover:border-primary group-hover:text-primary transition-colors">View & Apply</Button>
              </div>
              <p className="mt-4 text-muted-foreground">{career.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
            <p className="text-muted-foreground">We are always seeking exceptional talent. Don't see a role that fits your unique skillset? <a href="#contact" className="text-primary hover:underline font-medium">Send us your resume</a> and tell us how you can make a transformative impact.</p>
        </div>
      </div>
    </Section>
  );
}