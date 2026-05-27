import { component$, Slot } from '@builder.io/qwik';
import { useLocation } from '@builder.io/qwik-city';

export default component$(() => {
  const loc = useLocation();
  const isHome = loc.url.pathname === '/';
  const isReflections = loc.url.pathname.startsWith('/reflections');

  return (
    <div class="container">
      <header>
        <div class="header-name">
          <a href="/" style="text-decoration: none; color: inherit;">Andrew Stephen Werner</a>
        </div>
        <div>
          He/Him · <a href="https://en.wikipedia.org/wiki/Multiple_citizenship">Dual citizen</a> of <a href="https://en.wikipedia.org/wiki/Pledge_of_Allegiance">🇺🇸 USA</a> &amp; <a href="https://en.wikipedia.org/wiki/Croatia">Croatia 🇭🇷</a><br />
          A man · <a href="https://en.wikipedia.org/wiki/Independent_voter">Independent voter</a><br />
          Cutting expenses · For <a href="https://en.wikipedia.org/wiki/Equity_theory">equitable management</a><br />
          <a href="tel:+16157689920">+1 (615) 768-9920</a><br />
          <a href="mailto:andrew@andrewwerner.com">andrew@andrewwerner.com</a><br />
          <p style="font-size:2rem; text-align: center;"><a href="https://en.wikipedia.org/wiki/Fleuron_(typography)" style="text-decoration:none; color:#9E3A3A;">❦</a></p>
          
          {isHome && (
            <>
              <p style="font-family: Georgia, serif; font-style: italic;">I grew up in a very secular household with a public school science teacher mother and an IT risk manager father. Someone has to care enough to connect the dots — between science and faith, between business and justice, between what is and what could be. I've spent years doing that work and I leave it here freely, for you. Not because I have all the answers, but because I believe the questions are worth your time. Whoever you are, you are more capable than you know. I hope to inspire you to share what only you can do with what you learn.</p>
              <p><a href="/book-reviews"><code>Book Reviews</code></a>&nbsp;&nbsp;&nbsp;<a href="/documents"><code>My Documents</code></a></p>
            </>
          )}
        </div>
      </header>
      <main>
        <Slot />
      </main>
      <footer style="text-align: center; margin-top: 4rem; padding-bottom: 2rem;">
        {isReflections && (
          <p style="font-family: Georgia, serif; font-style: italic;">Pray like it all depends on God and work like it all depends on us.</p>
        )}
        <p>#1259<br />1201 Kings Highway STE 2<br />Fairfield, CT 06824 United States</p>
        <p style="font-size: 1rem;">This work is marked <a href="https://creativecommons.org/publicdomain/zero/1.0/" style="color:#9E3A3A">CC0 1.0</a><img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;" /><img src="https://mirrors.creativecommons.org/presskit/icons/zero.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;" /></p>
        <p>If you want, you may support me on <a href="https://ko-fi.com/andrewstephenwerner">Ko-Fi☕️</a></p>
        <p>:)</p>
      </footer>
    </div>
  );
});
