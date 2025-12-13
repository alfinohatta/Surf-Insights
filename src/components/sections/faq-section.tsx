import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Section } from './section';

const faqs = [
  {
    question: 'What is Surf Insights?',
    answer: 'Surf is an AI-powered crypto command hub that transforms fragmented data from on-chain sources, social media, and web research into actionable insights for traders, analysts, and builders.',
  },
  {
    question: 'What data sources do you support?',
    answer: 'We integrate with a wide variety of sources, including major blockchains for on-chain data, curated crypto-focused X (Twitter) feeds for sentiment, and real-time web research capabilities.',
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Yes, we offer a 14-day free trial for our Analyst and Pro plans. You can sign up and get started in minutes to see how Surf can benefit your workflow.',
  },
  {
    question: 'Can I integrate Surf with my own tools?',
    answer: 'Our Builder plan includes full API access, allowing you to integrate Surf\'s data and AI capabilities directly into your own applications, trading bots, and internal dashboards.',
  },
];

export function FAQSection() {
  return (
    <Section id="faq" className="bg-secondary">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Find answers to common questions about Surf Insights. If you don’t see your question here, feel free to reach out to our support team.</p>
          </div>
        </div>
        <div className="lg:col-span-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Section>
  );
}
