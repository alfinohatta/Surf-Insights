import { Card, CardContent } from '@/components/ui/card';
import { Section } from './section';

const collections = [
    {
      "id": "collection-1",
      "description": "Abstract data visualization of crypto trends."
    },
    {
      "id": "collection-2",
      "description": "On-chain analytics dashboard concept."
    },
    {
      "id": "collection-3",
      "description": "Sentiment analysis graph for social media feeds."
    },
    {
      "id": "collection-4",
      "description": "User interface for a crypto trading bot."
    },
    {
      "id": "collection-5",
      "description": "Network graph of blockchain transactions."
    },
    {
      "id": "collection-6",
      "description": "Financial chart showing market volatility."
    }
  ]

export function CollectionsSection() {
  return (
    <Section id="collections">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Data Collections</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            <p>Explore our curated data collections, offering deep insights into the crypto market. From on-chain analytics to social sentiment, our datasets provide the foundation for your research and trading strategies.</p>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((item) => (
          <Card key={item.id} className="overflow-hidden group">
            <CardContent className="p-4">
               <p className="font-medium">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
