import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { EducationSection } from '../../components/education';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <EducationSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Academic Foundation - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Academic Foundation',
    },
  ],
};
