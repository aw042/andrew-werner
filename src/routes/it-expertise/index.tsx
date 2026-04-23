import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ExpertiseSection } from '../../components/expertise';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <ExpertiseSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Technical Expertise - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Technical Expertise',
    },
  ],
};
