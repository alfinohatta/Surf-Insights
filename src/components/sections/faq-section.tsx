import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Section } from './section';

const faqs = [
  {
    question: 'What makes Surf Insights different from other crypto data platforms?',
    answer: 'Surf is an AI-powered crypto command hub, not just a data provider. We transform fragmented data from on-chain sources, social media, and web research into actionable, structured insights. Our natural language query interface allows you to "talk" to the data, saving you hours of manual analysis.',
  },
  {
    question: 'Which specific blockchains and data sources do you support?',
    answer: 'We offer deep integration with major L1s and L2s including Ethereum, Solana, Avalanche, and Polygon. Our data sources include comprehensive on-chain data, curated crypto-focused X (Twitter) feeds for sentiment, real-time web research capabilities, and feeds from major exchanges.',
  },
  {
    question: 'Is the free trial limited in functionality?',
    answer: 'Our 14-day free trial for the Analyst and Pro plans gives you full, unrestricted access to all features within that plan. We want you to experience the full power of Surf Insights so you can make an informed decision.',
  },
  {
    question: 'How does the API access work on the Builder plan?',
    answer: 'The Builder plan includes REST API access to our entire suite of processed data and AI capabilities. This allows you to integrate Surf\'s insights directly into your own applications, trading bots, internal dashboards, and research models. Full documentation is provided.',
  },
  {
    question: 'What kind of support can I expect?',
    answer: 'All plans include email support. The Pro plan includes priority email support, and the Builder plan offers a dedicated support channel and a technical account manager to ensure your success.',
  },
];

export function FAQSection() {
  return (
    <Section id="faq" className="bg-secondary">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Clearing the FUD
          </h2>
          <div className="mt-4 text-lg text-muted-foreground">
            <p>Your questions, answered. Here are some of the most common inquiries we receive about Surf Insights. If you don’t see your question here, please don't hesitate to reach out to our support team.</p>
          </div>
        </div>
        <div className="lg:col-span-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Section>
  );
}
