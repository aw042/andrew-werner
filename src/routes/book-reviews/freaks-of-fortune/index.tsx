import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { FreaksOfFortuneReview } from '../../../components/book-reviews/freaks-of-fortune';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/book-reviews">← Back to Book Reviews</a>
      </nav>
      <FreaksOfFortuneReview />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Book Review: Freaks of Fortune - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Book Review of Freaks of Fortune',
    },
  ],
};
