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
    description: 'For individual traders and analysts getting started with crypto data.',
    features: ['Real-time Analytics', 'On-chain Data Access', 'Curated Twitter Feeds', 'Email Support'],
    cta: 'Start with Analyst',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$99',
    priceFrequency: '/month',
    description: 'For professional traders who need more power and faster insights.',
    features: ['All Analyst Features', 'Web Research Tools', 'AI-powered Reports', 'Priority Support'],
    cta: 'Go Pro',
    popular: true,
  },
  {
    name: 'Builder',
    price: 'Custom',
    priceFrequency: '',
    description: 'For teams and enterprises building custom crypto solutions.',
    features: ['All Pro Features', 'API Access', 'Dedicated Support', 'Custom Integrations'],
    cta: 'Contact Sales',
    popular: false,
  },
];

export function PricingSection() {
  return (
    <Section id="pricing" className="bg-secondary">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Pricing Plans</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Choose the plan that fits your needs. Whether you're an individual analyst, a professional trader, or a large team, Surf Insights has a pricing plan to help you succeed.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {pricingTiers.map((tier) => (
          <Card key={tier.name} className={`flex flex-col ${tier.popular ? 'border-primary shadow-primary/20 shadow-lg' : ''}`}>
            {tier.popular && (
              <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-semibold rounded-t-lg">Most Popular</div>
            )}
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-semibold">{tier.name}</CardTitle>
              <div className="mt-4">
                <span className="text-5xl font-extrabold">{tier.price}</span>
                <span className="text-lg font-medium text-muted-foreground">{tier.priceFrequency}</span>
              </div>
              <CardDescription className="mt-4">{tier.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-4">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-1" />
                    <span>{feature}</span>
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
