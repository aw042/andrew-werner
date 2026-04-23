import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { AdvocacySection } from '../../components/advocacy';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <AdvocacySection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Advocacy & Outlook - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Advocacy & Outlook',
    },
  ],
};
