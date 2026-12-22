import { component$ } from '@builder.io/qwik';

export const DocumentsSection = component$(() => {
  return (
    <section>
      <h2>My Documents</h2>
      <p>A collection of writings, notes, and resources meant to be shared.</p>
      <ul>
        <li><a href="/documents/Coalton_Structural_Language_Grammar.pdf">Coalton Structural Language Grammar</a></li>
        <li><a href="/documents/venture-ideas-compilation.pdf">Venture Ideas</a></li> 
        <li><a href="/documents/Submarines.html">Submarines</a></li>
        <li><a href="/documents/FoundryTS_Structural_API_Grammar.pdf">Ontology Syntax</a></li>
        <li><a href="/documents/anthropology-of-commerce.pdf">Anthropology of Commerce</a></li>
        <li><a href="/documents/microfarm.pdf">Microfarm</a></li>
      </ul>
      <h2>My Ideas</h2>
      <ul>
        <li>Wi-Fi Sensing for Vehicle Operator Assistance and Autonomous Transportation (5/28/2026)</li>
      </ul>
    </section>
  );
});
