import type { SchemaNode } from '@/config/structured-data';

export function JsonLd({ nodes }: { nodes: SchemaNode[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
  return (
    <script
      type="application/ld+json"
      // Escaped so that no text inside it can close the script element.
      dangerouslySetInnerHTML={{ __html: json.replaceAll('<', '\\u003c') }}
    />
  );
}
