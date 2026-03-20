import { component$ } from '@builder.io/qwik';
import { ExpertiseSection } from '../../components/expertise';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <ExpertiseSection />
    </>
  );
});
