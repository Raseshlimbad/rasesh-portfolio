import { Story } from './Story';

/**
 * One set of numbers, told in one of two ways: a shopping street, or bars that
 * play as a tune. TRAFFIC_SECTION picks which, and only that one is built.
 */
export async function Traffic() {
  const Version =
    process.env.TRAFFIC_SECTION === 'tune' ? (await import('../Tune')).Tune : (await import('./Street')).Street;
  return (
    <Version>
      <Story />
    </Version>
  );
}
