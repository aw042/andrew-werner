import { component$ } from '@builder.io/qwik';
import { DocumentsSection } from '../../components/documents';

export default component$(() => {
  return (
    <>
      <nav class="nav-back">
        <a href="/">← Back to Home</a>
      </nav>
      <DocumentsSection />
    </>
  );
});
