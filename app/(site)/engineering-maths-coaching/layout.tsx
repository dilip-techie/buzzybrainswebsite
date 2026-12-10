import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'Engineering Maths Coaching in Pune | BuzzyBrains Academy',
  description:
    'Engineering mathematics tuition for B.Tech and BE students: calculus, linear algebra, differential equations, transforms, probability and numerical methods, in small batches.',
  keywords:
    'engineering maths coaching, engineering mathematics tuition Pune, B.Tech maths classes, linear algebra, differential equations, Laplace transform',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/engineering-maths-coaching' },
  openGraph: {
    title: 'Engineering Maths Coaching — BuzzyBrains Academy',
    description: 'Engineering mathematics tuition for B.Tech and BE students, in small batches.',
    url: 'https://www.buzzybrainsacademy.com/engineering-maths-coaching',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'Engineering Maths Coaching — BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Maths Coaching — BuzzyBrains Academy',
    description: 'Engineering mathematics tuition for B.Tech and BE students, in small batches.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function EngineeringMathsPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="Engineering Maths Coaching"
        description="Engineering mathematics tuition covering calculus, linear algebra, differential equations, transforms, probability and numerical methods, in small batches."
        path="/engineering-maths-coaching"
      />
      {children}
    </>
  );
}
