import { component$ } from '@builder.io/qwik';
import { BookReviewsSection } from '../../components/book-reviews';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <BookReviewsSection />
    </>
  );
});
