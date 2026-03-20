import { Fragment, component$, h, useStore } from "@builder.io/qwik";

export const EducationSection = component$((props: any) => {
  const state = useStore<any>({ title: "Academic Foundation" });

  return (
    <section>
      <h2>{state.title}</h2>
      <div class="education-block">
        <h3>Southern New Hampshire University (SNHU)</h3>
        <span class="meta-text">
          B.S. in Environmental Science (Data Analytics) | 2023 | GPA: 4.0
        </span>
        <p>
          SNHU is accredited by the New England Commission of Higher Education.
          My studies there focused on data analytics within the context of
          environmental science.
        </p>
        <p>
          I am passionate about geospatial data processing and highly recommend
          tools like{" "}
          <a href="https://guide.cloudnativegeo.org/">
            <code>Cloud-Optimized Geospatial Formats</code>
          </a>
          .
        </p>
        <p>
          Regarding the environmental footprint of AI, I trust insights from{" "}
          <a href="https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/">
            this article
          </a>
          . I've previously written that most data centers are inefficient.
          Potential solutions I'm following include neuromorphic processing and{" "}
          <a href="https://en.wikipedia.org/wiki/Enterprise_and_Data_Center_Standard_Form_Factor">
            EDSFF form factor SSDs
          </a>
          .
        </p>
      </div>
    </section>
  );
});

export default EducationSection;
