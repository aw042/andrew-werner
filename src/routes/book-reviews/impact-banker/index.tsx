import { component$ } from '@builder.io/qwik';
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
