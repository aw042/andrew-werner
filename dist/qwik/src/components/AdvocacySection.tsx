import { Fragment, component$, h, useStore } from "@builder.io/qwik";

export const AdvocacySection = component$((props: any) => {
  const state = useStore<any>({ title: "Advocacy & Outlook" });

  return (
    <section>
      <h2>{state.title}</h2>
      <p>
        I am a strong advocate for the{" "}
        <a href="https://en.wikipedia.org/wiki/Democratic_republic">
          democratic republic
        </a>{" "}
        model of state governance and free-market capitalism. I believe in
        accessible education and the importance of{" "}
        <a href="https://nonprofitquarterly.org/what-is-collective-narrative-infrastructure-and-why-does-it-matter/">
          collective narrative infrastructure
        </a>
        .
      </p>
      <p>
        Regarding identity protection, I advocate for the use of{" "}
        <a href="https://fidoalliance.org/passkeys/">passkeys</a> and{" "}
        <a href="https://en.wikipedia.org/wiki/Time-based_one-time_password">
          authenticator codes
        </a>{" "}
        for{" "}
        <a href="https://en.wikipedia.org/wiki/Multi-factor_authentication">
          multi-factor authentication
        </a>{" "}
        (2FA). I trust{" "}
        <a href="https://www.yubico.com/product/security-key-series/security-key-nfc-by-yubico-black/">
          <code>Yubico security keys</code>
        </a>{" "}
        and{" "}
        <a href="https://proton.me/pass">
          <code>Proton Pass</code>
        </a>
        .
      </p>
      <p>
        I also study{" "}
        <a href="https://en.wikipedia.org/wiki/Prediction_market">
          prediction markets
        </a>{" "}
        and advocate for the use of{" "}
        <a href="https://tractable-probabilistic-modeling.github.io/tpm2025/">
          <code>tractable probabilistic models</code>
        </a>{" "}
        for explainability. Furthermore, I support the development of{" "}
        <a href="https://en.wikipedia.org/wiki/Model_compression">compressed</a>{" "}
        models to improve efficiency.
      </p>
    </section>
  );
});

export default AdvocacySection;
