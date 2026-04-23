import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { DocumentsSection } from '../../components/documents';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <DocumentsSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'My Documents - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'My Documents',
    },
  ],
};
