import type { Metadata } from 'next';
import { geistMono } from '@/app/fonts';
import { engineeringHreflang } from '@/lib/engineering/countries';

const title = 'Engineering Coaching: Maths, Mechanics, Python & AI';
const description =
  'Engineering coaching online and in Pune: maths, physics, chemistry, Python, AI and mechanical subjects, matched to your syllabus. Free diagnostic.';
const url = 'https://www.buzzybrainsacademy.com/engineering-coaching';
const image = 'https://www.buzzybrainsacademy.com/images/og/engineering-coaching.png';

export const metadata: Metadata = {
  title,
  description,
  keywords:
    'engineering coaching, online engineering tutor, engineering maths tuition, statics tutor, thermodynamics tutor, fluid mechanics help, mechanics of materials, python for engineers, engineering physics coaching, engineering chemistry coaching',
  alternates: { canonical: url, languages: engineeringHreflang() },
  openGraph: {
    title,
    description,
    url,
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [{ url: image, width: 1200, height: 630, alt: 'Engineering Coaching - BuzzyBrains Academy' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function EngineeringCoachingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={geistMono.variable}>{children}</div>
  );
}
