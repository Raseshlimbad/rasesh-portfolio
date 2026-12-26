import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Moves } from '@/components/Moves';
import { Pages } from '@/components/Pages';
import { Proof } from '@/components/Proof';
import { Services } from '@/components/Services';
import { Social } from '@/components/Social';
import { Stack } from '@/components/Stack';
import { Tune } from '@/components/Tune';
import { structuredData } from '@/config/structured-data';

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escaped so that no text inside it can close the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replaceAll('<', '\\u003c') }}
      />
      <Hero />
      <Proof />
      <Services />
      <Tune />
      <Moves />
      <Pages />
      <Social />
      <Stack />
      <Contact />
    </>
  );
}
