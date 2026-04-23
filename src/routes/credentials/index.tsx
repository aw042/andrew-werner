import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';
import { CredentialsSection } from '../../components/credentials';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <CredentialsSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'Credentials - Andrew Stephen Werner',
  meta: [
    {
      property: 'og:title',
      content: 'Credentials',
    },
  ],
};
