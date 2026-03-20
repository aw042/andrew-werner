import { component$ } from '@builder.io/qwik';
import { BusinessSection } from '../../components/business';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <BusinessSection />
    </>
  );
});
