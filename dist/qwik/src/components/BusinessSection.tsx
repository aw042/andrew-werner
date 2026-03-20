import { Fragment, component$, h, useStore } from "@builder.io/qwik";

export const BusinessSection = component$((props: any) => {
  const state = useStore<any>({ title: "Strategy & Administration" });

  return (
    <section>
      <h2>{state.title}</h2>
      <p>
        We now live in a{" "}
        <a href="https://en.wikipedia.org/wiki/Creator_economy">
          creator economy
        </a>{" "}
        with{" "}
        <a href="https://www.aristotle.com/blog/2024/06/grassroots-vs-grasstops-advocacy-what-you-need-to-know/">
          grassroots and grasstops
        </a>{" "}
        political advocacy where{" "}
        <a href="https://cdn.ttc.io/s/tacticaltech.org/Personal-Data-Political-Persuasion-How-it-works.pdf">
          swing voters are influenced with AI
        </a>
        . For creator marketing, I prefer using{" "}
        <a href="https://pearpop.com">
          <code>Pearpop</code>
        </a>{" "}
        and{" "}
        <a href="https://breakr.app/">
          <code>Breakr</code>
        </a>
        . For musical artist management, my preferred stack includes{" "}
        <a href="https://sentricmusic.com/">
          <code>Sentric</code>
        </a>
        ,{" "}
        <a href="https://distrokid.com/">
          <code>Distrokid</code>
        </a>
        ,{" "}
        <a href="https://terrorbird.com/">
          <code>Terrorbird</code>
        </a>
        , and{" "}
        <a href="https://www.awal.com/">
          <code>AWAL</code>
        </a>
        .
      </p>
      <p>
        For the nuts and bolts of running thrifty companies on a budget, I
        recommend{" "}
        <a href="https://www.patriotsoftware.com/payroll/">
          <code>Patriot Payroll</code>
        </a>{" "}
        for payroll services and{" "}
        <a href="https://thatch.com">
          <code>Thatch</code>
        </a>{" "}
        for Individual Coverage Health Reimbursement Arrangement (ICHRA)
        benefits management. For human resources management (HRM), I like{" "}
        <a href="https://horilla.com">
          <code>Horilla</code>
        </a>{" "}
        because it supports{" "}
        <a href="https://en.wikipedia.org/wiki/Andrew_Grove">Andrew Grove</a>'s
        objectives and key results (OKRs).
      </p>
      <p>
        For professional collaboration and development, I utilize{" "}
        <a href="https://weblate.org">
          <code>Weblate</code>
        </a>{" "}
        for internationalization,{" "}
        <a href="https://taiga.io">
          <code>Taiga.io</code>
        </a>{" "}
        for project management, and{" "}
        <a href="https://penpot.io">
          <code>Penpot.io</code>
        </a>{" "}
        for designing application prototypes. I'm also exploring{" "}
        <a href="https://twenty.com">
          <code>Twenty</code>
        </a>{" "}
        as a modern CRM solution.
      </p>
      <p>
        Regarding physical archiving, traditional banker’s boxes are often
        unsuitable. I prefer using 100% cotton paper printed with a{" "}
        <a href="https://www.usa.canon.com/shop/p/maxify-gx4020">
          <code>Canon GX4020</code>
        </a>{" "}
        using pigment ink. refilling ink tank printers is significantly more
        affordable. These documents should be stored in acid and lignin-free
        boxes and folders. I find that{" "}
        <a href="https://www.uline.com/">
          <code>ULINE</code>
        </a>
        ,{" "}
        <a href="https://www.southworthpaper.com/">
          <code>Southworth</code>
        </a>
        , and{" "}
        <a href="https://www.bazicproducts.com/">
          <code>BAZIC Products</code>
        </a>{" "}
        provide excellent supplies. For offsite archiving, I trust{" "}
        <a href="https://ironmountain.com">
          <code>Iron Mountain</code>
        </a>
        .
      </p>
    </section>
  );
});

export default BusinessSection;
