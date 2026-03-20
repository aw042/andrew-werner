import { component$ } from '@builder.io/qwik';
import { AdvocacySection } from '../../components/advocacy';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <AdvocacySection />
    </>
  );
});
