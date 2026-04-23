import { component$ } from '@builder.io/qwik';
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
