import { component$ } from '@builder.io/qwik';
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
