import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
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

export const head: DocumentHead = {
  title: 'Book Reviews - Andrew Stephen Werner',
  meta: [
    {
      name: 'description',
      content: 'A collection of book reviews by Andrew Stephen Werner.',
    },
    {
      property: 'og:title',
      content: 'Book Reviews',
    },
    {
      property: 'og:description',
      content: 'A collection of book reviews.',
    },
  ],
};
