import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Section } from './section';

const faqs = [
  {
    question: 'How is Surf Insights different from a standard crypto data terminal or dashboard?',
    answer: 'While others provide raw data, we deliver synthesized intelligence. Surf Insights is an AI-native command hub designed to move beyond static dashboards. We transform fragmented data from on-chain, social, and web sources into structured, actionable insights. Our natural language query interface allows you to have a genuine conversation with the market, drastically reducing research time and uncovering non-obvious correlations that dashboards miss.',
  },
  {
    question: 'Which specific blockchains, L2s, and data sources are included?',
    answer: 'Our platform offers deep, granular integration with major L1s (Ethereum, Solana, Avalanche) and a rapidly expanding list of L2s (Arbitrum, Optimism, Base, Polygon). Our data sources are exhaustive, including full-archival on-chain data, a curated list of over 10,000 crypto-focused X (Twitter) accounts for sentiment analysis, real-time news APIs from global sources, and direct, low-latency feeds from all major CEX and DEX markets.',
  },
  {
    question: 'What are the limitations of the free trial?',
    answer: 'There are none. Our 14-day free trial for the Analyst and Pro plans provides truly unrestricted access to every feature and data source within that tier, including a generous allocation of AI research queries. We believe the only way to comprehend the value of Surf is to experience its full, uninhibited power. We hold nothing back.',
  },
  {
    question: 'Can my fund integrate its own proprietary data with the Builder plan?',
    answer: 'Yes, this is a core feature of the Builder plan. It is designed for this exact purpose. Our solutions engineering team works directly with you to create secure, custom data integrations. This allows you to overlay your internal research, proprietary wallet labels, or off-chain datasets onto our platform for a truly bespoke and defensible intelligence solution.',
  },
  {
    question: 'What level of support and onboarding can I expect?',
    answer: 'Every plan includes prompt, expert email support from our product specialists. The Pro plan adds priority email and access to a private community chat channel for faster response times. The Builder plan includes a dedicated technical account manager and a shared Slack channel to ensure your team\'s success and provide hands-on integration support.',
  },
    {
    question: 'How "real-time" is your data, and what is the latency?',
    answer: 'Our on-chain data is captured on a block-by-block basis, meaning it is as real-time as the underlying network consensus allows, typically within milliseconds of block confirmation. Social and news data streams are ingested and processed with latencies under 20 seconds, ensuring you are acting on information as it breaks, not minutes after it has been priced in.',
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
            <p>Key questions, answered with complete transparency. If your question is not addressed here, please do not hesitate to reach out to our team directly for a detailed conversation.</p>
          </div>
        </div>
        <div className="lg:col-span-2">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors py-6">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Section>
  );
}