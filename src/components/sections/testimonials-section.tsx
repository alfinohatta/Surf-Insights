import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Section } from './section';

const testimonials = [
  {
    name: 'Alex Johnson',
    title: 'Lead Trader, CryptoFun',
    quote: 'Surf Insights has revolutionized how we approach market analysis. The speed and depth of the AI-powered reports are unmatched. We identify narratives weeks before they hit the mainstream.',
    avatar: 'AJ',
  },
  {
    name: 'Samantha Lee',
    title: 'DeFi Protocol Founder',
    quote: 'The natural language queries save my research team hundreds of hours every month. It’s like having a crypto-native data scientist on staff, 24/7. An absolute game-changer for product strategy.',
    avatar: 'SL',
  },
  {
    name: 'Mike Chen',
    title: 'Independent Crypto Analyst',
    quote: 'From sentiment analysis to deep on-chain trends, Surf gives me the confidence to make informed decisions quickly. It’s the highest ROI tool in my entire analytics stack. A must-have.',
    avatar: 'MC',
  },
  {
    name: 'Emily Rose',
    title: 'Partner, Web3 Ventures',
    quote: 'We use Surf for due diligence on every new project we evaluate. The ability to pull structured, unbiased reports from fragmented sources is invaluable and has saved us from several bad investments.',
    avatar: 'ER',
  },
];

export function TestimonialsSection() {
  return (
    <Section id="testimonials">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Loved by the Best in Crypto</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Hear from our users—from solo analysts to top trading firms—about how Surf Insights has transformed their crypto analysis and trading workflows. Their success is our success.</p>
        </div>
      </div>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full mt-12"
      >
        <CarouselContent>
          {testimonials.map((testimonial, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <div className="p-1 h-full">
                <Card className="h-full flex flex-col">
                  <CardContent className="flex flex-col justify-between flex-1 p-6">
                    <blockquote className="text-lg italic leading-relaxed">"{testimonial.quote}"</blockquote>
                    <div className="mt-6 flex items-center gap-4 pt-4 border-t">
                      <Avatar>
                        <AvatarFallback className='font-bold bg-secondary'>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </Section>
  );
}
