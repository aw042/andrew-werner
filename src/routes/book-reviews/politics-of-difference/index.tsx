import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { PoliticsOfDifferenceReview } from '../../../components/book-reviews/politics-of-difference';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/book-reviews">← Back to Book Reviews</a>
      </nav>
      <PoliticsOfDifferenceReview />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Book Review: Politics of Difference - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Book Review of Politics of Difference',
    },
  ],
};
