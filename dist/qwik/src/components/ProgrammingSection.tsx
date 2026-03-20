import { Fragment, component$, h, useStore } from "@builder.io/qwik";

export const ProgrammingSection = component$((props: any) => {
  const state = useStore<any>({ title: "Software Engineering" });

  return (
    <section>
      <h2>{state.title}</h2>
      <p>
        The{" "}
        <a href="https://en.wikipedia.org/wiki/Programming_language">
          programming language
        </a>{" "}
        I use varies depending on the software I develop, and I often write{" "}
        <a href="https://en.wikipedia.org/wiki/Polyglot_(computing)">
          polyglot
        </a>{" "}
        software. I utilize{" "}
        <a href="https://en.wikipedia.org/wiki/Go_(programming_language)">
          <code>Go</code>
        </a>{" "}
        for platform engineering,{" "}
        <a href="https://en.wikipedia.org/wiki/Python_(programming_language)">
          <code>Python</code>
        </a>{" "}
        for data science, and{" "}
        <a href="https://en.wikipedia.org/wiki/Elixir_(programming_language)">
          <code>Elixir</code>
        </a>{" "}
        for writing <a href="https://en.wikipedia.org/wiki/API">APIs</a>. For
        front-end development,{" "}
        <a href="https://en.wikipedia.org/wiki/TypeScript">
          <code>TypeScript</code>
        </a>{" "}
        is a must, especially when working with{" "}
        <a href="https://qwik.dev/">
          <code>Qwik</code>
        </a>
        .
      </p>
      <p>
        I am also fascinated by high-assurance and systems programming. I've
        explored designing{" "}
        <a href="https://en.wikipedia.org/wiki/Application-specific_integrated_circuit">
          ASICs
        </a>{" "}
        and writing memory-safe applications in{" "}
        <a href="https://en.wikipedia.org/wiki/Ada_(programming_language)">
          <code>Ada</code>
        </a>
        . While Ada is known for its safety,{" "}
        <a href="https://en.wikipedia.org/wiki/Rust_(programming_language)">
          <code>Rust</code>
        </a>{" "}
        offers a compelling alternative.
      </p>
      <p>
        I am a strong advocate for open-source software and hardware. I
        particularly admire the free and open-source nature of{" "}
        <a href="https://en.wikipedia.org/wiki/RISC-V">
          <code>RISC-V</code>
        </a>
        , which is backed by the{" "}
        <a href="https://en.wikipedia.org/wiki/Linux_Foundation">
          Linux Foundation
        </a>
        .
      </p>
    </section>
  );
});

export default ProgrammingSection;
