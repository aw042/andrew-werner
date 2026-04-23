import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ReflectionsSection } from '../../components/reflections';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <ReflectionsSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Personal Reflections - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Personal Reflections',
    },
  ],
};
