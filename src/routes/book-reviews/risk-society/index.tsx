import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { RiskSocietyReview } from '../../../components/book-reviews/risk-society';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/book-reviews">← Back to Book Reviews</a>
      </nav>
      <RiskSocietyReview />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Book Review: Risk Society - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Book Review of Risk Society',
    },
  ],
};
