import type { Metadata } from 'next';
import { Header, Footer, Hero, Section, HotTubGuide, YouTubeEmbed } from '@/components';

export const metadata: Metadata = {
  title: 'Hot Tub / Spa Instructions | Sunrise Summit',
  description: 'Complete guide to using the hot tub at Sunrise Summit. Safety guidelines, controls, temperature settings, and troubleshooting.',
  openGraph: {
    title: 'Hot Tub / Spa Instructions | Sunrise Summit',
    description: 'Complete guide to using the hot tub at Sunrise Summit cabin rental.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Sunrise Summit',
  },
};

export default function SpaPage() {
  return (
    <>
      <Header />
      <main className="animate-fade-in">
        <Hero
          title="Hot Tub / Spa"
          subtitle="Everything you need for a relaxing soak"
          imageSrc="/images/hot-tub-deck-dusk-blue-lights.jpeg"
        />

        <Section variant="cream">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <p className="text-navy font-semibold mb-3">
                Watch the video below to learn how to use the spa.
              </p>
              <YouTubeEmbed videoId="AWQwkN7sxYE" title="Hot Tub / Spa instructions" />
            </div>
            <HotTubGuide />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
