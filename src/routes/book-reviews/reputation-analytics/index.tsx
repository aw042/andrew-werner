import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { ReputationAnalyticsReview } from '../../../components/book-reviews/reputation-analytics';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/book-reviews">← Back to Book Reviews</a>
      </nav>
      <ReputationAnalyticsReview />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Book Review: Reputation Analytics - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Book Review of Reputation Analytics',
    },
  ],
};
