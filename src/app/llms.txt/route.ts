import { absolute, site } from '@/config/site';
import { questions } from '@/data/questions';
import { services } from '@/data/services';

export const dynamic = 'force-static';

/** The page as plain text, for tools that would rather not read HTML. Built from the same data. */
export function GET() {
  const text = `# ${site.name}

> ${site.description}

- [Website](${absolute('/')})
- [${site.email}](mailto:${site.email})
- [LinkedIn](${site.linkedin})
- Based in: ${site.city}, India. Works online.

## Services

${services.map(({ name, detail }) => `- ${name}: ${detail}`).join('\n')}

## Questions

${questions.map(({ question, short, more }) => `### ${question}\n\n${short} ${more}`).join('\n\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
