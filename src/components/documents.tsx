import { component$ } from '@builder.io/qwik';

export const DocumentsSection = component$(() => {
  return (
    <section>
      <h2>My Documents</h2>
      <p>A collection of writings, notes, and resources I've made freely available.</p>
      <ul>
        <li><a href="/documents/anthropology-of-commerce.pdf">Anthropology of Commerce</a></li>
        <li><a href="/documents/microfarm.pdf">Microfarm</a></li>
      </ul>
    </section>
  );
});
