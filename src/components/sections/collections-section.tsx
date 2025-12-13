import { Card, CardContent } from '@/components/ui/card';
import { Section } from './section';

const collections = [
    {
      "id": "collection-1",
      "description": "Visualize real-time Bitcoin and Ethereum network congestion and fee markets."
    },
    {
      "id": "collection-2",
      "description": "Track whale wallet movements and exchange inflows/outflows across top-tier CEXs."
    },
    {
      "id": "collection-3",
      "description": "Aggregate and score social media sentiment for the top 100 crypto assets by market cap."
    },
    {
      "id": "collection-4",
      "description": "A comprehensive dataset of historical funding rates for perpetual futures contracts."
    },
    {
      "id": "collection-5",
      "description": "Analyze the distribution and activity of stablecoins (USDT, USDC, DAI) across all major blockchains."
    },
    {
      "id": "collection-6",
      "description": "Monitor and compare staking yields and validator performance for leading PoS networks."
    }
  ]

export function CollectionsSection() {
  return (
    <Section id="collections">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Curated Data Collections</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            <p>Explore our pre-built, institutional-grade data collections. Each dataset is cleaned, structured, and ready for analysis, providing the foundation for your research, models, and trading strategies without the hassle of data engineering.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((item) => (
          <Card key={item.id} className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
               <p className="font-medium text-lg">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
