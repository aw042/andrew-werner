import { component$ } from '@builder.io/qwik';

export const ProgrammingSection = component$(() => {
  return (
    <section>
      <h2>Software Engineering</h2>
      <p>
        <a href="https://youtu.be/Mbeku_nj0Nk">DJ Dave</a> showcases the power of <a href="https://strudel.cc/"><code>strudel</code></a>. The <a href="https://en.wikipedia.org/wiki/Programming_language">programming language</a> I use varies depending on the software I develop, and I often write <a href="https://en.wikipedia.org/wiki/Polyglot_(computing)">polyglot</a> software. I utilize <a href="https://en.wikipedia.org/wiki/Go_(programming_language)"><code>Go</code></a> for platform engineering, <a href="https://en.wikipedia.org/wiki/Python_(programming_language)"><code>Python</code></a> for data science (though I prefer <a href="https://en.wikipedia.org/wiki/Julia_(programming_language)"><code>Julia</code></a> for its mathematical elegance), and <a href="https://en.wikipedia.org/wiki/Elixir_(programming_language)"><code>Elixir</code></a> for writing <a href="https://en.wikipedia.org/wiki/API">APIs</a>. For front-end development, <a href="https://en.wikipedia.org/wiki/TypeScript"><code>TypeScript</code></a> is a must, especially when working with <a href="https://qwik.dev/"><code>Qwik</code></a>.
      </p>
      
      <p>
        I am also fascinated by high-assurance and systems programming. I've explored designing <a href="https://en.wikipedia.org/wiki/Application-specific_integrated_circuit">ASICs</a> and writing memory-safe applications in <a href="https://en.wikipedia.org/wiki/Ada_(programming_language)"><code>Ada</code></a>. While Ada is known for its safety, <a href="https://en.wikipedia.org/wiki/Rust_(programming_language)"><code>Rust</code></a> offers a compelling alternative with its focus on performance. I also follow developments in <a href="https://en.wikipedia.org/wiki/C%2B%2B"><code>C++</code></a>, such as <a href"https://en.wikipedia.org/wiki/Bjarne_Stroustrup">Bjarne Stroustrup</a>’s introduction of <a href="https://www.stroustrup.com/Concept-based-GP.pdf">concepts</a>.
      </p>
      
      <p>
        I believe that 3D integrated circuits are the future, and AI will be essential for their design. I am a strong advocate for open-source hardware, particularly <a href="https://en.wikipedia.org/wiki/RISC-V"><code>RISC-V</code></a>. I also look forward to improvements in GPU support for open-source platforms, such as the <a href="https://dl.acm.org/doi/10.1145/3456669.3456683"><code>Sylkan</code></a> project's move towards native <a href="https://en.wikipedia.org/wiki/Vulkan">Vulkan</a>. Currently, NVIDIA’s CUDA remains more feature-rich than alternatives like AMD’s <a href="https://en.wikipedia.org/wiki/ROCm"><code>ROCm</code></a> or Intel's <a href="https://en.wikipedia.org/wiki/OneAPI_(compute_acceleration)"><code>OneAPI</code></a>, though I prefer <a href="https://github.com/AdaptiveCpp/AdaptiveCpp"><code>AdaptiveCpp</code></a> for its heterogeneous hardware support.
      </p>

      <p>
        I also admire work from the <a href="https://bar.eecs.berkeley.edu/">Berkeley Architecture Research Lab</a>, specifically <a href="https://github.com/chipsalliance/chisel"><code>Chisel</code></a> (based on <a href="https://www.scala-lang.org/"><code>Scala</code></a>, which I prefer for data engineering) as a modern alternative to <a href="https://en.wikipedia.org/wiki/VHDL"><code>VHDL</code></a>.
      </p>
    </section>
  );
});
