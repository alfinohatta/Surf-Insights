import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Section } from './section';

const testimonials = [
  {
    name: 'Alex Johnson',
    title: 'Lead Trader, CryptoFun',
    quote: 'Surf Insights has fundamentally re-architected our market analysis workflow. The AI-powered narrative reports are not just fast, they\'re prescient. We consistently identify and position for new themes weeks before they hit the mainstream crypto chatter. It is, without exaggeration, our single biggest source of alpha.',
    avatar: 'AJ',
  },
  {
    name: 'Samantha Lee',
    title: 'Founder, Nova Protocol',
    quote: 'The natural language query feature saves our research team hundreds of hours each month. What used to be a manual, multi-source data pull is now a simple question that gets a structured, verifiable answer instantly. It’s like having a crypto-native data scientist on staff 24/7. An absolute game-changer for productivity.',
    avatar: 'SL',
  },
  {
    name: 'Mike Chen',
    title: 'Independent Analyst & Publisher',
    quote: 'As a solo analyst, my time is my most valuable asset. Surf gives me the analytical leverage of a full institutional research team, allowing me to dig into sentiment, on-chain forensics, and exchange flows with deep confidence. It is unequivocally the highest ROI tool in my entire analytics stack.',
    avatar: 'MC',
  },
  {
    name: 'Emily Rose',
    title: 'Partner, Web3 Ventures',
    quote: 'We use Surf Insights for deep, data-driven due diligence on every potential investment and for continuous monitoring of our portfolio. The platform\'s ability to pull structured, unbiased reports from fragmented sources is invaluable. It has not only highlighted strong opportunities but has also saved us from several potentially poor investment decisions.',
    avatar: 'ER',
  },
];

export function TestimonialsSection() {
  return (
    <Section id="testimonials">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Endorsed by the Sharpest Minds in Crypto</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <p>Hear directly from our users—from solo analysts to top-tier trading firms and venture funds—about how Surf Insights has permanently elevated their crypto analysis and decision-making workflows. Their success is our ultimate metric.</p>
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
