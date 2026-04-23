import { component$ } from '@builder.io/qwik';

export const bookReviews = [
  {
    slug: 'risk-society',
    title: 'Risk Society',
    author: 'Ulrich Beck',
  },
  {
    slug: 'freaks-of-fortune',
    title: 'Freaks of Fortune: The Emerging World of Capitalism and Risk in America',
    author: 'Jonathan Levy',
  },
];

export const BookReviewsSection = component$(() => {
  return (
    <section>
      <h2>Book Reviews</h2>
      <p>A collection of book reviews.</p>
      <ul>
        {bookReviews.map((book) => (
          <li key={book.slug}>
            <a href={`/book-reviews/${book.slug}`}>{book.title}</a>
            {book.author && <span> — {book.author}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
});
