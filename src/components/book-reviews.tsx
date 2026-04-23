import { component$ } from '@builder.io/qwik';

export const bookReviews = [
  {
    slug: 'freaks-of-fortune',
    title: 'Freaks of Fortune: The Emerging World of Capitalism and Risk in America',
    author: 'Jonathan Levy',
  },
  {
    slug: 'risk-society',
    title: 'Risk Society',
    author: 'Ulrich Beck',
  },
  {
    slug: 'investing-in-the-triple-bottom-line',
    title: 'Research Handbook of Investing in the Triple Bottom Line',
    author: 'Sabri Boubaker, Douglas Cumming, and Duc Khuong Nguyen',
  },
  {
    slug: 'politics-of-difference',
    title: 'Politics of Difference: Epistemologies of peace',
    author: 'Hartmut Behr',
  },
  {
    slug: 'reputation-analytics',
    title: 'Reputation Analytics: Public Opinion for Companies',
    author: 'Daniel Diermeir',
  },
  {
    slug: 'impact-banker',
    title: "Impact Banker: An eleventh generation view from the partners' room",
    author: 'Alexander Hoare',
  },
  {
    slug: 'liquidated',
    title: 'Liquidated: An Ethnography of Wall Street',
    author: 'Karen Ho',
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
            <br />{book.author && <span>{book.author}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
});
