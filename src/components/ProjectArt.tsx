import type { CaseStudy } from '@/content/work';
import { ViewTransition } from 'react';
import { PlaceholderArt } from './PlaceholderArt';

/** A project's picture. The shared name lets it travel between the list and the case study. */
export function ProjectArt({ study }: { study: CaseStudy }) {
  return (
    <ViewTransition name={`art-${study.slug}`} share="morph" default="none">
      <PlaceholderArt art={study.art} note={study.artNote} />
    </ViewTransition>
  );
}
