import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { InvestingInTheTripleBottomLineReview } from '../../../components/book-reviews/investing-in-the-triple-bottom-line';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/book-reviews">← Back to Book Reviews</a>
      </nav>
      <InvestingInTheTripleBottomLineReview />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Book Review: Triple Bottom Line - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Book Review of Triple Bottom Line',
    },
  ],
};
