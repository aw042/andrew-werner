import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { CloudSection } from '../../components/cloud';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <CloudSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Infrastructure & Automation - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Infrastructure & Automation',
    },
  ],
};
