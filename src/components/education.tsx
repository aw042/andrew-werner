import { component$ } from '@builder.io/qwik';

export const EducationSection = component$(() => {
  return (
    <section>
      <h2>Academic Foundation</h2>
      <div class="education-block">
        <h3>Southern New Hampshire University (SNHU)</h3>
        <span class="meta-text">B.S. in Environmental Science (Data Analytics) | 2023 | GPA: 4.0</span>
        <p>
          SNHU is accredited by the New England Commission of Higher Education. My studies there focused on data analytics within the context of environmental science. I transferred from The University of Connecticut's Special Program in Pre-Pharmacy where grief and the <a href="https://en.wikipedia.org/wiki/COVID-19_pandemic">COVID-19 pandemic</a> made my studies difficult.
        </p>
        
        <p>
          For geospatial data processing, I love <a href="https://guide.cloudnativegeo.org/"><code>Cloud-Optimized Geospatial Formats</code></a> and I have found <a href="https://zines.developmentseed.org/zines/cloud-native/">Development Seed's zine</a> to be very educational. Concerning the environmental footprint of AI, I trust <a href="https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/">this article</a> funded by the <a href="https://www.tarbellcenter.org/">Tarbell Center for AI Journalism</a>.
        </p>
        
        <p>
          Most data centers are inefficient, consuming massive amounts of energy and <a href="https://www.youtube.com/watch?v=tJYSzc7YkY0">water for cooling</a>. To address this, I advocate for efficient processors like neuromorphic chips, EDSFF form factor SSDs for density, and <a href="https://en.wikipedia.org/wiki/Magnetic_tape">magnetic tape</a> for long-term cold data archiving (which can last decades if stored correctly).
        </p>

        <p>
          Regarding cooling, <a href="https://www.youtube.com/shorts/66mHqrh6OAA">two-phase immersion cooling</a> with non-conductive, sustainable refrigerants like hydrofluoroolefins (HFOs) is a fascinating path forward. For energy, I believe molten salt reactors (MSRs) and Thorium fuel offer safe, clean, and highly recyclable power for exascale data centers. Waste heat from these facilities can also be repurposed for <a href="https://en.wikipedia.org/wiki/District_heating">district heating</a> in nearby communities.
        </p>

        <p>
          I am also optimistic about <a href="https://en.wikipedia.org/wiki/Fusion_power">fusion power</a>, particularly <a href="https://tae.com/">TAE Technologies'</a> hydrogen-boron approach, which utilizes direct energy conversion to generate electricity directly from charged particles, bypassing traditional steam turbines.
        </p>
      </div>
    </section>
  );
});
