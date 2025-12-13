import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Section } from './section';

const collections = [
    {
      "id": "collection-1",
      "title": "Network Health & Fees",
      "description": "Real-time visualization of Bitcoin and Ethereum network congestion, transaction fees (Gwei), and mempool status to optimize your transaction timing."
    },
    {
      "id": "collection-2",
      "title": "Smart Money Flow",
      "description": "Track whale wallet movements, seed investor activity, and exchange inflows/outflows across top-tier CEXs and DEXs to follow the capital."
    },
    {
      "id": "collection-3",
      "title": "Social Dominance & Sentiment",
      "description": "Aggregate and score social media sentiment, volume, and engagement from crypto-native X (Twitter) and Farcaster for the top 250 assets."
    },
    {
      "id": "collection-4",
      "title": "Perpetual Futures & Funding",
      "description": "A comprehensive dataset of historical and real-time funding rates, open interest, and liquidations for perpetual futures across all major derivatives exchanges."
    },
    {
      "id": "collection-5",
      "title": "Stablecoin Dynamics",
      "description": "Analyze the minting, burning, distribution, and velocity of major stablecoins (USDT, USDC, DAI) to gauge market liquidity and risk appetite."
    },
    {
      "id": "collection-6",
      "title": "Liquid Staking & Yields",
      "description": "Monitor and compare staking yields, validator performance, and LSD (Liquid Staking Derivatives) adoption across leading Proof-of-Stake networks."
    }
  ]

export function CollectionsSection() {
  return (
    <Section id="collections">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Actionable, Curated Data Collections</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            <p>Dive into our institutional-grade data collections. We've done the heavy lifting of data engineering so you can focus on analysis. Each dataset is cleaned, structured, and primed to fuel your research, models, and trading strategies from day one.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((item) => (
          <Card key={item.id} className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-muted-foreground">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
