import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="130"
      height="40"
      aria-label="Surf Insights Logo"
      {...props}
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="35"
        fontFamily="'Inter', sans-serif"
        fontSize="32"
        fontWeight="800"
        fill="url(#grad1)"
      >
        Surf
      </text>
      <text
        x="80"
        y="35"
        fontFamily="'Inter', sans-serif"
        fontSize="32"
        fontWeight="500"
        fill="hsl(var(--foreground))"
      >
        Insights
      </text>
    </svg>
  );
}
