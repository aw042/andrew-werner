import { component$ } from '@builder.io/qwik';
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
