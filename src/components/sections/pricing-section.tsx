import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { Section } from './section';

const pricingTiers = [
  {
    name: 'Analyst',
    price: '$49',
    priceFrequency: '/month',
    description: 'For the dedicated individual trader and analyst focused on sharpening their market edge.',
    features: [
        'Unlimited Real-Time Dashboards', 
        'Core On-chain Data (L1s)', 
        'Curated Social Sentiment Feeds',
        'Wallet Profiling & Labeling',
        'Standard Email Support',
        '50 AI Research Queries/Month'
    ],
    cta: 'Start with Analyst',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$99',
    priceFrequency: '/month',
    description: 'For the professional trader and small fund demanding institutional-grade tools and execution speed.',
    features: [
        'Everything in Analyst, plus:',
        'AI-Powered Web & News Research Agent', 
        'Automated Narrative Summary Reports', 
        'Expanded On-chain Data (L1s & L2s)', 
        'Priority Email & Community Chat Support',
        '250 AI Research Queries/Month'
    ],
    cta: 'Go Pro',
    popular: true,
  },
  {
    name: 'Builder',
    price: 'Custom',
    priceFrequency: '',
    description: 'For quantitative funds and development teams building bespoke solutions on our infrastructure.',
    features: [
        'Everything in Pro, plus:',
        'Full REST & WebSocket API Access', 
        'Dedicated Technical Account Manager', 
        'Custom Data Integrations (Proprietary)',
        'On-premise or Private Cloud Deployment',
        'Unlimited AI Queries & Model Training'
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export function PricingSection() {
  return (
    <Section id="pricing" className="bg-secondary">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Pricing That Aligns With Your Ambition</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Select the precise plan to match your strategic requirements. From solo analysts to large-scale quantitative funds, Surf Insights delivers the tools required to find your edge and execute with absolute confidence. Begin your unrestricted 14-day free trial today.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
        {pricingTiers.map((tier) => (
          <Card key={tier.name} className={`flex flex-col ${tier.popular ? 'border-primary shadow-primary/20 shadow-lg' : 'hover:shadow-lg transition-shadow duration-300'}`}>
            {tier.popular && (
              <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold rounded-t-lg">Most Popular</div>
            )}
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
              <div className="mt-4">
                <span className="text-5xl font-extrabold">{tier.price}</span>
                {tier.priceFrequency && <span className="text-lg font-medium text-muted-foreground">{tier.priceFrequency}</span>}
              </div>
              <CardDescription className="mt-4 h-12">{tier.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-4">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className={`h-5 w-5 mr-3 shrink-0 mt-1 ${feature.startsWith('Everything') ? 'text-transparent' : 'text-green-500'}`} />
                    <span className={feature.startsWith('Everything') ? 'text-sm text-muted-foreground' : ''}>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" variant={tier.popular ? 'default' : 'outline'}>
                <Link href="#contact">{tier.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Section>
  );
}