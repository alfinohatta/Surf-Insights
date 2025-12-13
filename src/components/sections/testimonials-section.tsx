import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DynamicContent } from '../dynamic-content';
import { Section } from './section';

const testimonials = [
  {
    name: 'Alex Johnson',
    title: 'Lead Trader, CryptoFun',
    quote: 'Surf Insights has revolutionized how we approach market analysis. The speed and depth of the AI-powered reports are unmatched.',
    avatar: 'AJ',
  },
  {
    name: 'Samantha Lee',
    title: 'DeFi Builder',
    quote: 'The natural language queries save me hours of work every day. It’s like having a crypto-native data scientist on my team.',
    avatar: 'SL',
  },
  {
    name: 'Mike Chen',
    title: 'Crypto Analyst',
    quote: 'From sentiment analysis to on-chain trends, Surf gives me the confidence to make informed decisions quickly. A must-have tool.',
    avatar: 'MC',
  },
  {
    name: 'Emily Rose',
    title: 'Venture Capitalist',
    quote: 'We use Surf for due diligence on new projects. The ability to pull structured reports from fragmented sources is a game-changer.',
    avatar: 'ER',
  },
];

export function TestimonialsSection() {
  return (
    <Section id="testimonials">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">What Our Users Say</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <DynamicContent sectionName="Testimonials" />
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
              <div className="p-1">
                <Card className="h-full">
                  <CardContent className="flex flex-col justify-between h-full p-6">
                    <blockquote className="text-lg italic">"{testimonial.quote}"</blockquote>
                    <div className="mt-6 flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={`https://picsum.photos/seed/avatar${index}/40/40`} data-ai-hint="person" />
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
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
