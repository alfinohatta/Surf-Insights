import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Section } from './section';
import { Scene } from '../3d-scene';

const collections = [
    {
      "id": "collection-1",
      "title": "Network Health & Fee Forecaster",
      "description": "Visualize real-time Bitcoin and Ethereum network congestion, transaction fees (Gwei), and mempool status. Our models provide short-term fee predictions to optimize your transaction timing and cost."
    },
    {
      "id": "collection-2",
      "title": "Smart Money Flow & Profiler",
      "description": "Go beyond simple wallet tracking. We identify and profile whale wallets, seed investor clusters, and fund-level entities, tracking their movements and portfolio changes across CEXs and DEXs to reveal where conviction capital is moving."
    },
    {
      "id": "collection-3",
      "title": "Narrative Volatility Index",
      "description": "Our AI aggregates and scores social media sentiment, volume, and engagement from crypto-native X (Twitter) and Farcaster. We identify emerging narratives and quantify their market impact potential for the top 500 assets."
    },
    {
      "id": "collection-4",
      "title": "Derivatives & Liquidations Heatmap",
      "description": "Access a complete dataset of historical and real-time funding rates, open interest, and liquidation levels for perpetual futures across all major derivatives exchanges. Identify over-leveraged positions and potential volatility hotspots."
    },
    {
      "id": "collection-5",
      "title": "Stablecoin Economic Monitor",
      "description": "Analyze the full lifecycle of major stablecoins (USDT, USDC, DAI, etc.). Track mint/burn mechanics, on-chain velocity, exchange reserves, and de-pegging risk indicators to gauge overall market liquidity and systemic risk."
    },
    {
      "id": "collection-6",
      "title": "LST & Restaking Yield Intelligence",
      "description": "Monitor and compare staking yields, validator performance, and Liquid Staking Token (LST) de-peg risk across all leading PoS networks. Our models analyze the complex dynamics of restaking protocols like EigenLayer to identify sustainable yield opportunities."
    }
  ]

export function CollectionsSection() {
  return (
    <Section id="collections">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Institutional-Grade, Curated Data Collections</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            <p>Stop wasting time on data janitorial work. We perform the heavy lifting of data engineering, delivering cleaned, structured, and enriched datasets. Each collection is primed to fuel your proprietary research, quantitative models, and high-frequency trading strategies from day one.</p>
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
