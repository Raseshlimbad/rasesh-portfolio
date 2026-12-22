import { Placeholder } from '@/components/Placeholder';
import type { MDXComponents } from 'mdx/types';

/** Components that every case study can use without importing them. */
export function useMDXComponents(): MDXComponents {
  return { Placeholder };
}
