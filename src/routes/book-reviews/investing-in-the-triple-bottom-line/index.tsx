import { component$ } from '@builder.io/qwik';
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
