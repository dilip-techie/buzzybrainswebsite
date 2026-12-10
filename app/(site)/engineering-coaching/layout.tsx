import type { Metadata } from 'next';
import { geistMono } from '@/app/fonts';
import { ProgramJsonLd, FaqJsonLd } from '../../components/JsonLd';
import { engineeringFaqs } from './_data';

const title = 'Engineering Coaching: Maths, Mechanics, Python & AI | BuzzyBrains';
const description =
  'Online and Pune coaching for engineering students: engineering maths, statics, thermodynamics, fluid mechanics, Python and AI. Matched to your university syllabus, with a free diagnostic.';
const url = 'https://buzzybrainsacademy.com/engineering-coaching';
const image = 'https://buzzybrainsacademy.com/images/buzzybrains_social.jpg';

export const metadata: Metadata = {
  title,
  description,
  keywords:
    'engineering coaching, online engineering tutor, engineering maths tuition, statics tutor, thermodynamics tutor, fluid mechanics help, mechanics of materials, python for engineers, engineering physics coaching',
  alternates: { canonical: url },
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
    <div className={geistMono.variable}>
      <ProgramJsonLd
        type="Course"
        name="Engineering Coaching (Maths, Mechanical Subjects, Python & AI, Physics)"
        description={description}
        path="/engineering-coaching"
      />
      <FaqJsonLd items={engineeringFaqs.map((f) => ({ question: f.q, answer: f.a }))} />
      {children}
    </div>
  );
}
