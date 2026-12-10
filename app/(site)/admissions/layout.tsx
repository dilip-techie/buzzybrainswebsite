import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "../../components/JsonLd";

export const metadata: Metadata = {
  title: "Admissions & Merit Scholarships (Up to 90%) | BuzzyBrains Academy",
  description: "Apply for premium coaching programs with scholarships of up to 90% for JEE, NEET and all group batches and a transparent admission process.",
  alternates: { canonical: "https://www.buzzybrainsacademy.com/admissions" },
  openGraph: {
    title: "Admission Enquiry & Merit Scholarships (Up to 90%)",
    description: "IITian Mentorship. Apply for premium coaching programs with scholarships of up to 90% for JEE, NEET and all group batches and a transparent admission process.",
    url: "https://www.buzzybrainsacademy.com/admissions",
    siteName: "BuzzyBrains Academy",
    images: [
      {
        url: "https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg",
        width: 1200,
        height: 630,
        alt: "Admissions - BuzzyBrains Academy",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Admission Enquiry & Merit Scholarships (Up to 90%)",
    description: "IITian Mentorship. Apply for premium coaching programs with scholarships of up to 90% for JEE, NEET and all group batches and a transparent admission process.",
    images: ["https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg"],
  },
};

export default function AdmissionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd name="Admissions" path="/admissions" />
      {children}
    </>
  );
}
