import Script from 'next/script';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import ContactDock from '../components/ContactDock';
import JsonLd from '../components/JsonLd';
import RevealObserver from '../components/RevealObserver';

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('bb-theme');
    // The home page is dark only; other pages follow the visitor's choice.
    var theme = location.pathname === '/' ? 'dark'
      : (stored === 'light' || stored === 'dark')
      ? stored
      : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Script id="theme-init" strategy="beforeInteractive">
        {themeInitScript}
      </Script>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: 'BuzzyBrains Academy',
          description:
            'Premium coaching institute in Pune for IIT-JEE, NEET, Olympiads, NTSE and Foundation courses (Grades 6–10) with IITian faculty and AI-powered learning.',
          url: 'https://www.buzzybrainsacademy.com',
          logo: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
          telephone: '+91-98505-70525',
          email: 'hello@buzzybrainsacademy.com',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Pune',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
          },
          openingHours: 'Mo-Sa 09:00-20:00',
          // Live online coaching is open to students in these markets as well
          // as in-person in Pune.
          areaServed: [
            { '@type': 'Country', name: 'India' },
            { '@type': 'Country', name: 'United States' },
            { '@type': 'Country', name: 'Canada' },
            { '@type': 'Country', name: 'Singapore' },
            { '@type': 'Country', name: 'Australia' },
          ],
          availableLanguage: 'English',
          knowsAbout: [
            'SAT preparation',
            'AP exams',
            'AMC 8, AMC 10 and AMC 12',
            'IB Diploma Programme',
            'Cambridge IGCSE',
            'UKMT Mathematical Challenges',
            'Mathematics, Science, Computer Science and Economics',
            'Mathematics, science and computing olympiads',
            'IIT-JEE and NEET',
          ],
          sameAs: [
            'https://www.facebook.com/profile.php?id=61590943110329',
            'https://www.youtube.com/@BuzzyBrainsAcademy',
          ],
        }}
      />
      {/* .bb-site scopes the dark-theme colour remap (app/dark-theme.css) */}
      <div className="bb-site" style={{ display: 'contents' }}>
      <Navbar />
      {children}
      <Footer />
      <WhatsAppFloat />
      <ContactDock />
      <RevealObserver />
      </div>
    </>
  );
}
