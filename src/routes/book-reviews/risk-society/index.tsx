import { component$ } from '@builder.io/qwik';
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
