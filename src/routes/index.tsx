import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';

export default component$(() => {
  return (
    <div class="grid">

        <div class="card">
            <div>
                <h3>Advocacy & Outlook</h3>
                <p>Perspectives on healthcare, society, free markets, and taxes.</p>
            </div>
            <a href="/advocacy">Read More →</a>
        </div>
      
        <div class="card">
            <div>
                <h3>Strategy & Administration</h3>
                <p>Business strategies, creator economy insights, and administrative tools.</p>
            </div>
            <a href="/business">Read More →</a>
        </div>
      
        <div class="card">
            <div>
                <h3>Software Engineering</h3>
                <p>Polyglot programming thoughts — Elixir, Haskell, Python, Fortran, Coalton, Go, high assurance Rust, SYCL, and Chisel.</p>
            </div>
            <a href="/programming">Read More →</a>
        </div>
      
        <div class="card">
            <div>
                <h3>Infrastructure & Automation</h3>
                <p>Notes on private cloud design.</p>
            </div>
            <a href="/cloud">Read More →</a>
        </div>
      
        <div class="card">
            <div>
                <h3>Technical Expertise</h3>
                <p>Linux, Kubernetes, security and AI tools.</p>
            </div>
            <a href="/it-expertise">Read More →</a>
        </div>

        <div class="card">
            <div>
                <h3>Academic Foundation</h3>
                <p>Foundation in Environmental Science, Data Analytics, and geospatial data.</p>
            </div>
            <a href="/education">Read More →</a>
        </div>

        <div class="card">
            <div>
                <h3>Credentials</h3>
            </div>
            <a href="/credentials">Read More →</a>
        </div>

        <div class="card">
            <div>
                <h3>Personal Reflections</h3>
                <p>Philosophical notes on faith, collaboration, and our environment.</p>
            </div>
            <a href="/reflections">Read More →</a>
        </div>
    </div>
  );
});

export const head: DocumentHead = {
  title: 'Andrew Stephen Werner',
  meta: [
    {
      name: 'description',
      content: 'Andrew Stephen Werner - Technologist & Businessman',
    },
    {
      property: 'og:title',
      content: 'Andrew Stephen Werner',
    },
    {
      property: 'og:description',
      content: 'Technologist & Businessman',
    },
  ],
};
