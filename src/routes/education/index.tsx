import { component$ } from '@builder.io/qwik';
import { EducationSection } from '../../components/education';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <EducationSection />
    </>
  );
});
