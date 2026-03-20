import { Fragment, component$, h, useStore } from "@builder.io/qwik";

export const ReflectionsSection = component$((props: any) => {
  const state = useStore<any>({ title: "Personal Reflections" });

  return (
    <section>
      <h2>{state.title}</h2>
      <div class="centered-wrapper">
        <p>
          I edited the{" "}
          <a href="https://en.wikipedia.org/wiki/Intelligence_cycle">
            intelligence cycle
          </a>{" "}
          graphic and generated a butterfly effect graphic with Google Gemini.
          I'm fascinated by weather science history.
        </p>
        <p>
          We all share the same environment, forming a mass{" "}
          <a href="https://en.wikipedia.org/wiki/Intelligentsia">
            intelligentsia
          </a>
          . I follow my curiosity to make sense of it all.
        </p>
      </div>
      <div class="centered-wrapper">
        <h3>A Prayer for Our Environment</h3>
        <p>
          All-powerful God, you are present in the whole universe and in the
          smallest of your creatures...
        </p>
      </div>
      <div class="centered-wrapper">
        <p>
          I believe in the{" "}
          <a href="https://en.wikipedia.org/wiki/Ubuntu_philosophy">Ubuntu</a>{" "}
          philosophy of "I am because we are" and the{" "}
          <a href="https://www.quantamagazine.org/why-the-key-to-a-mathematical-life-is-collaboration-20250728/">
            importance of collaboration
          </a>
          .
        </p>
        <p>
          My faith, hope, and charity emerge from the complexity of our
          relationships.
        </p>
      </div>
    </section>
  );
});

export default ReflectionsSection;
