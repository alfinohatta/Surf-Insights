import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { DynamicContent } from '../dynamic-content';
import { Section } from './section';

export function CollectionsSection() {
  return (
    <Section id="collections">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Data Collections</h2>
        <div className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          <DynamicContent sectionName="Collections" />
        </div>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PlaceHolderImages.slice(0,6).map((item) => (
          <Card key={item.id} className="overflow-hidden group">
            <CardContent className="p-0">
              <div className="aspect-w-3 aspect-h-2">
                <Image
                  src={item.imageUrl}
                  alt={item.description}
                  width={600}
                  height={400}
                  data-ai-hint={item.imageHint}
                  className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="font-medium">{item.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
