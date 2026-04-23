import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ITExpertiseSection } from '../../components/it-expertise';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <ITExpertiseSection />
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
