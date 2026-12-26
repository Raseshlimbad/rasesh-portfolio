import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="lost wrap">
      <h1>This page ranks nowhere.</h1>
      <p className="lede">There is nothing at this address. No redirect either, which I would normally fix.</p>
      <p>
        <a className="button" href="/">
          Back to the homepage
        </a>
      </p>
    </section>
  );
}
