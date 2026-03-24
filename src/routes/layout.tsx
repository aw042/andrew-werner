import { component$, Slot } from '@builder.io/qwik';

export default component$(() => {
  return (
    <div class="container">
      <header>
        <div class="header-name">
          <a href="/" style="text-decoration: none; color: inherit;">Andrew Stephen Werner (He/Him)</a>
        </div>
        <div>
          <a href="https://en.wikipedia.org/wiki/Multiple_citizenship">Dual citizen</a> of <a href="https://en.wikipedia.org/wiki/Pledge_of_Allegiance">🇺🇸 USA</a> &amp; <a href="https://en.wikipedia.org/wiki/Croatia">Croatia 🇭🇷</a><br />
          Technologist &amp; Businessman · <a href="https://en.wikipedia.org/wiki/Independent_voter">Independent voter</a><br />
          Cutting expenses · For <a href="https://en.wikipedia.org/wiki/Equity_theory">equitable management</a><br />
          <a href="tel:+16157689920">+1 (615) 768-9920</a><br />
          <a href="mailto:andrew@andrewwerner.com">andrew@andrewwerner.com</a><br />
          <p style="font-size:1.5rem;"><a href="https://en.wikipedia.org/wiki/Fleuron_(typography)" style="text-decoration:none; color:var(--text-color);">❦</a></p>
        </div>
      </header>
      <main>
        <Slot />
      </main>
      <footer style="text-align: center; margin-top: 4rem; padding-bottom: 2rem;">
        <p style="font-size: 0.9rem; color: #64748b;">
          This work is marked <a href="https://creativecommons.org/publicdomain/zero/1.0/" style="color:#9E3A3A">CC0 1.0</a><img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;" /><img src="https://mirrors.creativecommons.org/presskit/icons/zero.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;" />
        </p>
      </footer>
    </div>
  );
});
