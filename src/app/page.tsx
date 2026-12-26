import { Contact } from '@/components/Contact';
import { Moves } from '@/components/Moves';
import { PriceBoard } from '@/components/PriceBoard';
import { Services } from '@/components/Services';
import { Shutters } from '@/components/Shutters';
import { Social } from '@/components/Social';
import { Stall } from '@/components/Stall';
import { VoiceNote } from '@/components/VoiceNote';
import { Workshop } from '@/components/Workshop';
import { structuredData } from '@/config/structured-data';

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escaped so that no text inside it can close the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replaceAll('<', '\\u003c') }}
      />
      <Stall />
      <PriceBoard />
      <VoiceNote />
      <Moves />
      <Shutters />
      <Social />
      <Services />
      <Workshop />
      <Contact />
    </>
  );
}
