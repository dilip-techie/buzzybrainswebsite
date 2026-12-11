import type { Metadata } from 'next';

// Preview of a redesigned home page hero. Kept out of search results so it
// doesn't compete with the real home page.
export const metadata: Metadata = {
  title: 'BuzzyBrains Academy — Home (beta)',
  robots: { index: false, follow: false },
};

export default function BetaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
