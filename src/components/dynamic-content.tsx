import 'server-only';
import { generateSectionContent } from '@/ai/flows/generate-dynamic-content';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';
import { Suspense } from 'react';

type DynamicContentProps = {
  sectionName: string;
  className?: string;
  component?: 'h1' | 'h2' | 'h3' | 'p';
};

async function Content({ sectionName, className, component: Component = 'p' }: DynamicContentProps) {
  const { content } = await generateSectionContent({ sectionName });
  return <Component className={className}>{content}</Component>;
}

export function DynamicContent(props: DynamicContentProps) {
  const { component = 'p' } = props;
  const skeletonHeight = component === 'h1' ? 'h-12' : component === 'h2' ? 'h-10' : 'h-6';
  return (
    <Suspense fallback={<Skeleton className={cn('w-full max-w-lg', skeletonHeight, props.className)} />}>
      <Content {...props} />
    </Suspense>
  );
}
