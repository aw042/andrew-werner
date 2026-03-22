import { component$ } from '@builder.io/qwik';

export const ProgrammingSection = component$(() => {
  return (
    <section>
      <h2>Software Engineering</h2>
      <p>
        The <a href="https://en.wikipedia.org/wiki/Programming_language">programming language</a> I use varies depending on the software I develop, I write <a href="https://en.wikipedia.org/wiki/Polyglot_(computing)">polyglot</a> software. It's a lot easier now with AI. I use <a href="https://en.wikipedia.org/wiki/Go_(programming_language)"><code>Go</code></a> for platform engineering, <a href="https://en.wikipedia.org/wiki/Python_(programming_language)"><code>Python</code></a> for data science (I prefer <a href="https://en.wikipedia.org/wiki/Julia_(programming_language)"><code>Julia</code></a>, but it is limited to <a href="https://en.wikipedia.org/wiki/CUDA">CUDA</a>), I prefer <a href="https://en.wikipedia.org/wiki/Elixir_(programming_language)"><code>Elixir</code></a> for writing <a href="https://en.wikipedia.org/wiki/API">APIs</a>, and <a href="https://en.wikipedia.org/wiki/TypeScript"><code>TypeScript</code></a> a must for <a href="https://qwik.dev/"><code>Qwik</code></a>.
      </p>
      <p>
        Sometimes I think too hard and believe I need to design <a href="https://en.wikipedia.org/wiki/Application-specific_integrated_circuit">application specific integrated circuits</a> (ASICs) and write memory safe applications in <a href="https://en.wikipedia.org/wiki/Ada_(programming_language)"><code>Ada</code></a>. Ada’s a little slow but it’s safe. <a href="https://en.wikipedia.org/wiki/Rust_(programming_language)"><code>Rust</code></a> isn’t as safe, but it’s faster. <a href="https://en.wikipedia.org/wiki/Bjarne_Stroustrup">Bjarne Stroustrup</a>’s introduction of <a href="https://www.stroustrup.com/Concept-based-GP.pdf">concepts</a> to <a href="https://en.wikipedia.org/wiki/C%2B%2B"><code>C++</code></a> is cool, but C++ is like bowling with the gutters down.
      </p>
      <p>
        3D integrated circuits are the future, AI is needed to design them. Proprietary software is too expensive for me. The closest open source equivalents are not as good, but China is closing the gap in both design and fabrication tooling. ASML lithography machines are still the best, and there’s only a couple fabs in the world that can afford them. The licenses for proprietary instruction set architectures (ISA) are also too expensive for me. I love <a href="https://en.wikipedia.org/wiki/RISC-V"><code>RISC-V</code></a>’s free and open source nature. It’s backed by the <a href="https://en.wikipedia.org/wiki/Linux_Foundation">Linux Foundation</a>. It recently got mainline GPU support, but it’s not as featureful as x86-64/ARM. I wish for <a href="https://dl.acm.org/doi/10.1145/3456669.3456683"><code>Sylkan</code></a> to remove the Rusticl-on-Zink translation and go straight to <a href="https://en.wikipedia.org/wiki/Vulkan">Vulkan</a>.
      </p>
      <p>
        NVIDIA’s CUDA programming language is more featureful than AMD’s <a href="https://en.wikipedia.org/wiki/ROCm"><code>ROCm</code></a> and <a href="https://en.wikipedia.org/wiki/OneAPI_(compute_acceleration)"><code>OneAPI</code></a> (CUDA had accelerated vector search when I needed it whereas AMD and Intel did not). I personally prefer <a href="https://github.com/AdaptiveCpp/AdaptiveCpp"><code>AdaptiveCpp</code></a> for its heterogenous hardware support, though it still has work to do in order to catch up to CUDA. I switch hardware around and I don’t like to rewrite code. I like what I see out of the <a href="https://bar.eecs.berkeley.edu/">Berkeley Architecture Research Lab</a> — specifically <a href="https://github.com/chipsalliance/chisel"><code>Chisel</code></a> (based on <a href="https://www.scala-lang.org/"><code>Scala</code></a> which I prefer for <a href="https://en.wikipedia.org/wiki/Data_engineering">data engineering</a>). <a href="https://en.wikipedia.org/wiki/VHDL"><code>VHDL</code></a> is a little outdated. Chisel compiles down to <a href="https://en.wikipedia.org/wiki/Verilog"><code>Verilog</code></a>.
      </p>
      <p>
        <a href="https://youtu.be/Mbeku_nj0Nk">DJ Dave</a> showcases the power of <a href="https://strudel.cc/"><code>strudel</code></a>.
      </p>
    </section>
  );
});
