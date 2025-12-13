'use client';

import { generateSectionContent } from '@/ai/flows/generate-dynamic-content';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';
import { useEffect, useState } from 'react';

type DynamicContentProps = {
  sectionName: string;
  className?: string;
  component?: 'h1' | 'h2' | 'h3' | 'p';
};

export function DynamicContentClient({
  sectionName,
  className,
  component: Component = 'p',
}: DynamicContentProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generateSectionContent({ sectionName })
      .then((response) => {
        setContent(response.content);
      })
      .catch((err) => {
        console.error(`Failed to generate content for ${sectionName}`, err);
        // Fallback content
        setContent(`Content for ${sectionName} could not be loaded.`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [sectionName]);

  if (loading) {
    const skeletonHeight =
      Component === 'h1'
        ? 'h-12'
        : Component === 'h2'
        ? 'h-10'
        : 'h-6';
    return (
      <Skeleton className={cn('w-full max-w-lg', skeletonHeight, className)} />
    );
  }

  return <Component className={className}>{content}</Component>;
}