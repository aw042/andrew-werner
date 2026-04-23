import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ImpactBankerReview } from '../../../components/book-reviews/impact-banker';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/book-reviews">← Back to Book Reviews</a>
      </nav>
      <ImpactBankerReview />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Book Review: Impact Banker - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Book Review of Impact Banker',
    },
  ],
};
