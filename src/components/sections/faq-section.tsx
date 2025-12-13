import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Section } from './section';

const faqs = [
  {
    question: 'What truly differentiates Surf Insights from other crypto data platforms?',
    answer: 'While others provide data, we deliver intelligence. Surf Insights is an AI-native command hub that moves beyond dashboards. We synthesize fragmented data from on-chain, social, and web sources into structured, actionable insights. Our natural language query interface allows you to have a conversation with the market, drastically reducing research time and uncovering non-obvious connections.',
  },
  {
    question: 'Which specific blockchains and data sources are included?',
    answer: 'Our platform offers deep integration with major L1s (Ethereum, Solana, Avalanche) and a growing list of L2s (Arbitrum, Optimism, Base). Our data sources are comprehensive, including full-archival on-chain data, a curated list of over 5,000 crypto-focused X (Twitter) accounts for sentiment, real-time news APIs, and direct feeds from major CEX and DEX markets.',
  },
  {
    question: 'How "unlimited" is the free trial?',
    answer: 'Our 14-day free trial for the Analyst and Pro plans provides truly unrestricted access to every feature within that tier, including a generous number of AI queries. We believe the only way to understand the value of Surf is to experience its full power, so we hold nothing back.',
  },
  {
    question: 'Can I integrate my firm\'s proprietary data with the Builder plan?',
    answer: 'Absolutely. The Builder plan is designed for this purpose. Our team works with you to create custom data integrations, allowing you to overlay your internal research, wallet labels, or other proprietary datasets onto our platform for a truly bespoke intelligence solution.',
  },
  {
    question: 'What level of support can I expect?',
    answer: 'All plans include prompt email support from our knowledgeable team. The Pro plan adds priority email and a private chat channel for faster response times. The Builder plan includes a dedicated technical account manager and a shared Slack channel to ensure your team\'s success and seamless integration.',
  },
    {
    question: 'How fresh is the "real-time" data?',
    answer: 'Our on-chain data is captured on a block-by-block basis, meaning it\'s as real-time as the underlying network allows. Social and web data streams are ingested and processed with latencies typically under 30 seconds, ensuring you\'re reacting to information as it breaks, not minutes later.',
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
            <p>Your most pressing questions, answered with clarity. If you don’t find what you’re looking for here, please don't hesitate to reach out to our team directly.</p>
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
