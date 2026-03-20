import { component$, Slot } from '@builder.io/qwik';
import { type RequestHandler } from '@builder.io/qwik-city';

export const onGet: RequestHandler = async ({ cacheControl }) => {
  // Control caching for this request for best performance and No-JS/SSR friendliness
  cacheControl({
    staleWhileRevalidate: 60 * 60 * 24 * 7,
    maxAge: 5,
  });
};

export default component$(() => {
  return (
    <div class="container">
      <header>
        <div style="font-size: 1.1rem; font-weight: bold; color: black">
            <a href="/" style="text-decoration: none; color: inherit;">Andrew Stephen Werner (He/Him)</a>
        </div>
        <div>
            <a href="https://en.wikipedia.org/wiki/Multiple_citizenship">Dual citizen</a> of <a href="https://en.wikipedia.org/wiki/Pledge_of_Allegiance">🇺🇸 USA</a> & <a href="https://en.wikipedia.org/wiki/Croatia">Croatia 🇭🇷</a><br/>
            Technologist & Businessman · <a href="https://en.wikipedia.org/wiki/Independent_voter">Independent voter</a><br/>
            Cutting expenses · For equitable management<br/>
            <a href="mailto:andrew@andrewwerner.com">andrew@andrewwerner.com</a>
        </div>
      </header>
      <main>
        <Slot />
      </main>
      <footer style="text-align: center; margin-top: 4rem; padding-bottom: 2rem;">
        <p style="font-size: 0.9rem; color: #64748b;">
            This site is CC0.<br/>
            I wish you well.
        </p>
      </footer>
    </div>
  );
});
