import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { LiquidatedReview } from '../../../components/book-reviews/liquidated';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/book-reviews">← Back to Book Reviews</a>
      </nav>
      <LiquidatedReview />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Book Review: Liquidated: An Ethnography of Wall Street - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Book Review of Liquidated: An Ethnography of Wall Street',
    },
  ],
};
