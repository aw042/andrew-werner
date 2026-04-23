import { component$ } from '@builder.io/qwik';
import { QwikCityProvider, RouterOutlet, ServiceWorkerRegister } from '@builder.io/qwik-city';
import './global.css';

export default component$(() => {
  return (
    <QwikCityProvider>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
        <title>Andrew Stephen Werner</title>
        <meta name="description" content="Andrew Stephen Werner - Technologist & Businessman" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Andrew Stephen Werner" />
        <meta property="og:description" content="Technologist & Businessman" />
        <meta property="og:image" content="/favicon.png" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Andrew Stephen Werner" />
        <meta name="twitter:description" content="Technologist & Businessman" />
        <meta name="twitter:image" content="/favicon.png" />
      </head>
      <body lang="en">
        <RouterOutlet />
        <ServiceWorkerRegister />
      </body>
    </QwikCityProvider>
  );
});
