import { component$ } from '@builder.io/qwik';

export const EducationSection = component$(() => {
  return (
    <section>
      <h2>Academic Foundation</h2>
      <div class="education-block">
        <h3>Southern New Hampshire University (SNHU)</h3>
        <span class="meta-text">B.S. in Environmental Science (Data Analytics) | 2023 | GPA: 4.0</span>
        <p>SNHU is accredited by the New England Commission of Higher Education which is the same accreditation body that accredits Harvard University and The Massachussets Institute of Technology (MIT). I transferred from The Universty of Connecticut's Special Program in Pre-Pharmacy where grief from the passing of a close friend and the <a href="https://en.wikipedia.org/wiki/COVID-19_pandemic">COVID-19 pandemic</a> made my studies difficult.</p>
      </div>
    </section>
  );
});
