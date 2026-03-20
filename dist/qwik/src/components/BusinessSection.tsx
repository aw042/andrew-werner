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
        . For creator marketing, I like{" "}
        <a href="https://pearpop.com">
          <code>Pearpop</code>
        </a>{" "}
        and{" "}
        <a href="https://breakr.app/">
          <code>Breakr</code>
        </a>
        . For musical artist management, I like{" "}
        <a href="https://sentricmusic.com/">
          <code>Sentric</code>
        </a>{" "}
        -&gt;{" "}
        <a href="https://distrokid.com/">
          <code>Distrokid</code>
        </a>{" "}
        -&gt;{" "}
        <a href="https://terrorbird.com/">
          <code>Terrorbird</code>
        </a>{" "}
        -&gt;{" "}
        <a href="https://www.awal.com/">
          <code>AWAL</code>
        </a>
        . For the nuts and bolts of running thrifty companies on a budget,{" "}
        <a href="https://www.patriotsoftware.com/payroll/">
          <code>Patriot Payroll</code>
        </a>
        ,{" "}
        <a href="https://thatch.com">
          <code>Thatch</code>
        </a>{" "}
        for Individual Coverage Health Reimbursement Arrangement (ICHRA)
        benefits management,{" "}
        <a href="https://horilla.com">
          <code>Horilla</code>
        </a>{" "}
        for human resources management (HRM) for it's support of{" "}
        <a href="https://en.wikipedia.org/wiki/Andrew_Grove">Andrew Grove</a>'s
        objectives and key results (OKRs) which{" "}
        <a href="https://en.wikipedia.org/wiki/John_Doerr">John Doerr</a>{" "}
        expands upon <a href="https://www.whatmatters.com/">here</a>,{" "}
        <a href="https://remofirst.com">
          <code>Remofirst</code>
        </a>{" "}
        for international HR{" "}
        <a href="https://en.wikipedia.org/wiki/Employer_of_Record">
          employer of record (EOR)
        </a>{" "}
        services,{" "}
        <a href="https://weblate.org">
          <code>Weblate</code>
        </a>{" "}
        for internationalization/language translation done by professionals,{" "}
        <a href="https://taiga.io">
          <code>Taiga.io</code>
        </a>{" "}
        for project management,{" "}
        <a href="https://penpot.io">
          <code>Penpot.io</code>
        </a>{" "}
        for designing application prototypes,{" "}
        <a href="https://twenty.com">
          <code>Twenty</code>
        </a>{" "}
        for customer relationship management (CRM),{" "}
        <a href="https://swetrix.com">
          <code>Swetrix</code>
        </a>{" "}
        for web analytics,{" "}
        <a href="https://tracardi.com">
          <code>Tracardi</code>
        </a>{" "}
        for customer segmentation,{" "}
        <a href="https://activepieces.com">
          <code>Activepieces</code>
        </a>{" "}
        for marketing automation (
        <a href="https://nodered.org">
          <code>Node-RED</code>
        </a>{" "}
        is truly{" "}
        <a href="https://www.gnu.org/philosophy/floss-and-foss.en.html">FOSS</a>{" "}
        [
        <a href="https://en.wikipedia.org/wiki/Richard_Stallman">
          Richard Stallman
        </a>{" "}
        is an extreme treasure], but Activepieces is more convenient),{" "}
        <a href="https://listmonk.app">
          <code>ListMonk</code>
        </a>{" "}
        for newsletters, transactional emails and{" "}
        <a href="https://fonoster.com">
          <code>Fonoster</code>
        </a>
        -based SMS,{" "}
        <a href="https://documenso.com">
          <code>Documenso</code>
        </a>{" "}
        for e-signatures,{" "}
        <a href="https://papermark.com">
          <code>Papermark</code>
        </a>{" "}
        for document sharing/data/deal rooms,{" "}
        <a href="https://docmost.com">
          <code>Docmost</code>
        </a>{" "}
        for team wikis with live collaboration,{" "}
        <a href="https://nextcloud.com">
          <code>NextCloud</code>
        </a>{" "}
        for team file storage and office software, and{" "}
        <a href="https://odoo.com">
          <code>Odoo</code>
        </a>{" "}
        for enterprise resource planning (ERP) back-office tasks like accounting
        and expense management that the other tools are not capable of.
      </p>
      <p>
        For archiving, traditional banker’s boxes are not suitable. I prefer
        100% cotton paper printed by the{" "}
        <a href="https://www.usa.canon.com/shop/p/maxify-gx4020">
          <code>Canon GX4020</code>
        </a>{" "}
        with pigment ink (refilling ink tank printers is more affordable than
        replacing ink cartridges), stored in acid and lignin-free boxes and
        folders. For sustainable copy paper I prefer sugarcane fiber.{" "}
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
        are great. I trust{" "}
        <a href="https://ironmountain.com">
          <code>Iron Mountain</code>
        </a>{" "}
        for offsite archiving.
      </p>
      <img
        src="/images/IMG_2636.png"
        alt="Corporate structure diagram"
        style={{
          width: "100%",
          height: "auto",
          borderRadius: "12px",
          margin: "1.5rem 0",
        }}
      />
    </section>
  );
});

export default BusinessSection;
