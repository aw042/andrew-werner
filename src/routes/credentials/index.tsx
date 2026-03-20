import { component$ } from '@builder.io/qwik';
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
