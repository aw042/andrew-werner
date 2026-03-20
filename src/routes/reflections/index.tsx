import { component$ } from '@builder.io/qwik';
import { ReflectionsSection } from '../../components/reflections';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <ReflectionsSection />
    </>
  );
});
