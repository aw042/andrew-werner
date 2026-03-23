import { component$ } from '@builder.io/qwik';

export default component$(() => {
  return (
    <div class="grid">

        <div class="card">
            <div>
                <h3>Advocacy & Outlook</h3>
                <p>Perspectives on healthcare, free markets, cybersecurity, and governance.</p>
            </div>
            <a href="/advocacy">Read More →</a>
        </div>
      
        <div class="card">
            <div>
                <h3>Strategy & Administration</h3>
                <p>Modern business strategies, creator economy insights, and administrative tools.</p>
            </div>
            <a href="/business">Read More →</a>
        </div>

        <div class="card">
            <div>
                <h3>Infrastructure & Automation</h3>
                <p>Declarative cloud provisioning, private cloud architecture, and securing systems.</p>
            </div>
            <a href="/cloud">Read More →</a>
        </div>

        <div class="card">
            <div>
                <h3>Technical Expertise</h3>
                <p>Specialized proficiencies in Linux, Kubernetes, security and AI tools.</p>
            </div>
            <a href="/it-expertise">Read More →</a>
        </div>

        <div class="card">
            <div>
                <h3>Software Engineering</h3>
                <p>Polyglot programming philosophies, from Go and Python to Ada and Rust.</p>
            </div>
            <a href="/programming">Read More →</a>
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
                <h3>Personal Reflections</h3>
                <p>Philosophical notes on faith, collaboration, and our environment.</p>
            </div>
            <a href="/reflections">Read More →</a>
        </div>

        <div class="card">
            <div>
                <h3>Credentials</h3>
                <p>Professional certifications, honors, and a commitment to service.</p>
            </div>
            <a href="/credentials">Read More →</a>
        </div>
    </div>
  );
});
