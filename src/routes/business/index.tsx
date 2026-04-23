import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { BusinessSection } from '../../components/business';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <BusinessSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Strategy & Administration - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Strategy & Administration',
    },
  ],
};
