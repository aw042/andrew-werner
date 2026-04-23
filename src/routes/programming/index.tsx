import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ProgrammingSection } from '../../components/programming';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <ProgrammingSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Software Engineering - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Software Engineering',
    },
  ],
};
