import { Fragment, component$, h, useStore } from "@builder.io/qwik";

export const ReflectionsSection = component$((props: any) => {
  const state = useStore<any>({ title: "Personal Reflections" });

  return (
    <section>
      <h2>{state.title}</h2>
      <div class="centered-wrapper">
        <p>
          I edited the{" "}
          <a href="https://en.wikipedia.org/wiki/Intelligence_cycle">
            intelligence cycle
          </a>{" "}
          graphic from Wikipedia and generated this{" "}
          <a href="https://en.wikipedia.org/wiki/Butterfly_effect">
            butterfly effect
          </a>{" "}
          graphic with Google Gemini (I'm shocked at the throughline of weather
          science between{" "}
          <a href="https://en.wikipedia.org/wiki/Lewis_Fry_Richardson">
            Lewis Fry Richardson
          </a>
          ,{" "}
          <a href="https://en.wikipedia.org/wiki/John_von_Neumann">
            John von Neumann
          </a>
          , and{" "}
          <a href="https://en.wikipedia.org/wiki/Edward_Norton_Lorenz">
            Edward Lorenz
          </a>
          ). We share the same environment and{" "}
          <a href="https://youtu.be/X5G9tIe84lE">people talk</a>: criminals and
          attorneys, everyday people on the ground, content creators,
          journalists, teachers, faith leaders, professionals, clubs and
          associations, researchers, neighbors. It's the mass{" "}
          <a href="https://en.wikipedia.org/wiki/Intelligentsia">
            intelligentsia
          </a>
          . We do some work and talk about it, sometimes publish it. It stays
          disparate until someone or some algorithms string it together. I
          follow my curiosity trying to make sense of it all as I live my life
          and surf the web. I try to avoid secrets, but sometimes they matter.
          Attempting to dispel some of the{" "}
          <a href="https://en.wikipedia.org/wiki/Apophenia">apophenia</a> and{" "}
          <a href="https://www.technologyreview.com/supertopic/the-new-conspiracy-age/">
            theories
          </a>{" "}
          I confess I have been wound up in (I'm confused why the{" "}
          <a href="https://youtu.be/QXBTtDjbW3c">
            U.S. military is disclosing Chinese flying saucers
          </a>
          ? Is it true 🤔?), I think The{" "}
          <a href="https://en.wikipedia.org/wiki/Bilderberg_Meeting">
            Bilderberg Conference
          </a>{" "}
          is nothing more than a selective group of western leaders that talk
          about{" "}
          <a href="https://en.wikipedia.org/wiki/Macroeconomics">
            macroeconomics
          </a>{" "}
          and the{" "}
          <a href="https://en.wikipedia.org/wiki/Transatlantic_relations">
            transatlantic
          </a>
          <a href="https://en.wikipedia.org/wiki/Western_world">West</a> under
          the{" "}
          <a href="https://en.wikipedia.org/wiki/Chatham_House_Rule">
            Chatham House Rule
          </a>{" "}
          which means what is talked about can be shared, but who said it must
          be kept secret (
          <a href="https://en.wikipedia.org/wiki/Chatham_House">
            Chatham House
          </a>{" "}
          is a British invention that is open to membership applications from
          the public, and the{" "}
          <a href="https://en.wikipedia.org/wiki/Council_on_Foreign_Relations">
            Council of Foreign Relations
          </a>{" "}
          is American and invite only. I haven't been invited. I read{" "}
          <a href="https://foreignaffairs.com">Foreign Affairs magazine</a> and
          think the{" "}
          <a href="https://www.chathamhouse.org/about-us/our-departments-and-programmes/library">
            Chatham House eLibrary
          </a>{" "}
          is better. I think the{" "}
          <a href="https://en.wikipedia.org/wiki/Atlantic_Council">
            Atlantic Council
          </a>{" "}
          tries to bridge the{" "}
          <a href="https://en.wikipedia.org/wiki/International_relations">
            international relations
          </a>{" "}
          community across the{" "}
          <a href="https://en.wikipedia.org/wiki/Atlantic_Ocean">
            Atlatic Ocean
          </a>
          . Humanity is still growing into the shoes of a globalized internet).
          The differences between the{" "}
          <a href="https://en.wikipedia.org/wiki/Basel_Accords">
            Basel Accords
          </a>{" "}
          and BRICS is{" "}
          <a href="https://plato.stanford.edu/entries/grounding/">
            metaphysical grounding
          </a>{" "}
          for timely dialogue. I am personally concerned about the{" "}
          <a href="https://en.wikipedia.org/wiki/Dual-use_technology">
            weaponization of academic research
          </a>
          . Cure cancer? Duh, go for it! Precision oncology research and cancer
          vaccines could help us all. At the same time,{" "}
          <a href="https://ibbis.bio/">I have concerns</a>. I condemn complete
          freedom and anarchy. For some industries, there should only be a front
          door.
        </p>
        <p>
          Innovation is{" "}
          <a href="https://en.wikipedia.org/wiki/Creative_destruction">
            creatively destructive
          </a>
          . Small businesses can disrupt monopolies with intelligence. I have
          been educated by the stories of{" "}
          <a href="https://en.wikipedia.org/wiki/Fran%C3%A7ois_Xavier_d'Entrecolles">
            François Xavier d'Entrecolles
          </a>
          ’s{" "}
          <a href="https://youtu.be/C7wr-wBW7NI">
            exposing of the secret of fine china (porcelain)
          </a>{" "}
          and{" "}
          <a href="https://en.wikipedia.org/wiki/Pierre_Poivre">
            Pierre Poivre
          </a>
          ’s ending of the{" "}
          <a href="https://en.wikipedia.org/wiki/Dutch_East_India_Company">
            Dutch East India Company
          </a>{" "}
          (the world’s first corporation and inventor of the{" "}
          <a href="https://en.wikipedia.org/wiki/Euronext_Amsterdam">
            stock exchange
          </a>
          )’s{" "}
          <a href="https://youtu.be/2IHSRjEOnoI">
            monopolistic exploitation of the people and resources
          </a>{" "}
          of the{" "}
          <a href="https://en.wikipedia.org/wiki/Banda_Islands">
            Banda Islands
          </a>
          . The{" "}
          <a href="https://en.wikipedia.org/wiki/Economic_Warfare_School">
            French School of Economic Warfare
          </a>{" "}
          and this article on the{" "}
          <a href="https://observatoire-janus.com/en/the-jeune-ecole-and-economic-warfare">
            Jeune École
          </a>{" "}
          is interesting.{" "}
          <a href="https://en.wikipedia.org/wiki/Competitive_intelligence">
            Competitive intelligence
          </a>{" "}
          and{" "}
          <a href="https://en.wikipedia.org/wiki/Michael_Porter">
            Michael Porter
          </a>
          's teachings on strategy seem particularly useful for{" "}
          <a href="https://youtu.be/F8PZ5NxOzpI">setting prices</a> (
          <a href="https://en.wikipedia.org/wiki/Quanta_Magazine">
            Quanta Magazine
          </a>{" "}
          explains the{" "}
          <a href="https://www.quantamagazine.org/the-game-theory-of-how-algorithms-can-drive-up-prices-20251022/">
            game theory of algorithmic collusion
          </a>{" "}
          well). Having read about{" "}
          <a href="https://en.wikipedia.org/wiki/Strategic_lawsuit_against_public_participation">
            strategic lawsuits against public participation lawsuits
          </a>
          , I am concerned about the{" "}
          <a href="https://en.wikipedia.org/wiki/American_rule_(attorney's_fees)">
            American Rule of legal fee shifting
          </a>
          . It's unfair what people with lots of resources can do to people on
          the come up. It’s{" "}
          <a href="https://en.wikipedia.org/wiki/Asymmetric_warfare">
            asymmetrical
          </a>
          <a href="https://en.wikipedia.org/wiki/Lawfare">lawfare</a>. The{" "}
          <a href="https://tlblog.org/">Transnational Litigation Blog</a> has me
          wary of{" "}
          <a href="https://en.wikipedia.org/wiki/Forum_selection_clause">
            forum selection
          </a>{" "}
          and international{" "}
          <a href="https://en.wikipedia.org/wiki/Arbitration_clause">
            arbitration clauses
          </a>
          . My porcupine defense strategy is to move to foreign courts that lack
          the American Rule. I'm sharpening my quills: maybe the attorneys and I
          can ride the{" "}
          <a href="https://en.wikipedia.org/wiki/Zagreb_Electric_Tram">
            tramvaj
          </a>{" "}
          together to the courtroom in{" "}
          <a href="https://en.wikipedia.org/wiki/Zagreb">Zagreb</a>. The
          Bentleys I see from{" "}
          <a href="https://en.wikipedia.org/wiki/Pantov%C4%8Dak">Pantovčak</a>{" "}
          at{" "}
          <a href="https://en.wikipedia.org/wiki/British_Square_(Zagreb)">
            Britanski Trg
          </a>{" "}
          don't scare me. They are poor taste.{" "}
          <a href="https://en.wikipedia.org/wiki/Rimac_Automobili">
            Rimac is much better
          </a>
          . Those cars are too expensive, though. I wonder about the French
          school's{" "}
          <a href="https://en.wikipedia.org/wiki/Elicitation_technique">
            elicitation techniques
          </a>
          . I know they won't bring me to a{" "}
          <a href="https://en.wikipedia.org/wiki/Enhanced_interrogation_techniques">
            blacksite and torture me
          </a>
          , the French signed the{" "}
          <a href="https://en.wikipedia.org/wiki/Treaty_of_Rome">
            Treaty of Rome
          </a>
          . I wish to visit the{" "}
          <a href="https://en.wikipedia.org/wiki/Relics_of_Mary_Magdalene">
            Skull of Mary Magdalene
          </a>
          .
        </p>
      </div>
      <div class="centered-wrapper">
        <img
          src="/images/butterfly-effect.png"
          alt="Butterfly effect"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            margin: "1.5rem 0",
          }}
        />
        <img
          src="/images/intel-cycle.png"
          alt="Intelligence cycle"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            margin: "1.5rem 0",
          }}
        />
      </div>
      <div class="centered-wrapper">
        <h3>
          <a href="https://franciscanaction.org/wp-content/uploads/2020/05/A-Prayer-for-Our-Environment-from-Pope-Francis.pdf">
            A Prayer for Our Environment from Pope Francis’ Laudato Si’
          </a>
        </h3>
        <p>
          All-powerful God, you are present in the whole universe and in the
          smallest of your creatures.
          <br />
          You embrace with your tenderness all that exists.
          <br />
          Pour out upon us the power of your love,
          <br />
          that we may protect life and beauty.
          <br />
          Fill us with peace, that we may live
          <br />
          as brothers and sisters, harming no one.
          <br />O God of the poor,
          <br />
          help us to rescue the abandoned and forgotten of this earth, so
          precious in your eyes.
          <br />
          Bring healing to our lives,
          <br />
          that we may protect the world and not prey on it,
          <br />
          that we may sow beauty, not pollution and destruction.
          <br />
          Touch the hearts of those who look only for gain
          <br />
          at the expense of the poor and the earth.
          <br />
          Teach us to discover the worth of each thing,
          <br />
          to be filled with awe and contemplation,
          <br />
          to recognize that we are profoundly united
          <br />
          with every creature as we journey towards your infinite light.
          <br />
          We thank you for being with us each day.
          <br />
          Encourage us, we pray, in our struggle
          <br />
          for justice, love and peace.
        </p>
      </div>
      <div class="centered-wrapper">
        <p>
          We are all connected in this environment.{" "}
          <a href="https://en.wikipedia.org/wiki/Butterfly_effect">
            Butterfly effects
          </a>{" "}
          emerge from our{" "}
          <a href="https://www.etymonline.com/word/anthropo-">anthropogenic</a>{" "}
          activities. I think about{" "}
          <a href="https://en.wikipedia.org/wiki/Ubuntu_philosophy">Ubuntu</a>'s
          "I am because we are" and the{" "}
          <a href="https://www.quantamagazine.org/why-the-key-to-a-mathematical-life-is-collaboration-20250728/">
            importance of collaboration
          </a>{" "}
          moreso than{" "}
          <a href="https://en.wikipedia.org/wiki/Great_man_theory">
            great people
          </a>
          . Lone geniuses look mad. In the complexity of our relations is where
          my faith, hope, love, and charity emerges.
        </p>
        <p>
          The history of the{" "}
          <a href="https://en.wikipedia.org/wiki/Aramaic">Aramaic</a> word
          "Ephphatha" ("be opened") spoken by Jesus to a deaf man (Mark 7:34),
          His{" "}
          <a href="https://en.wikipedia.org/wiki/The_Grain_of_Wheat">
            parable of the Grain of Wheat
          </a>
          ,{" "}
          <a href="https://en.wikipedia.org/wiki/Bible_moralis%C3%A9e">
            The Bible moralisée
          </a>
          , and{" "}
          <a href="https://www.loc.gov/item/2021668244/">
            The Book of Divine Works
          </a>{" "}
          are powerful. I read about{" "}
          <a href="https://en.wikipedia.org/wiki/Liberation_theology">
            liberation theology
          </a>{" "}
          and believe in the{" "}
          <a href="https://en.wikipedia.org/wiki/Immaculate_Heart_of_Mary">
            Immaculate Heart
          </a>{" "}
          and{" "}
          <a href="https://en.wikipedia.org/wiki/Immaculate_Conception">
            Immaculate Conception
          </a>{" "}
          of{" "}
          <a href="https://en.wikipedia.org/wiki/Our_Lady_of_Guadalupe">
            Our Lady of Guadalupe
          </a>{" "}
          (Mary, mother of Jesus —{" "}
          <a href="https://en.wikipedia.org/wiki/Basilica_of_Our_Lady_of_Guadalupe">
            her Basilica in Mexico
          </a>{" "}
          is glorious). I am interested in{" "}
          <a href="https://en.wikipedia.org/wiki/Justin_Martyr">
            Justin Martyr
          </a>
          ’s{" "}
          <a href="https://en.wikipedia.org/wiki/Logos_(Christianity)">Logos</a>{" "}
          Spermatikos. I believe that only God knows everything (omniscience).
          Disagreeing with{" "}
          <a href="https://en.wikipedia.org/wiki/Pelagius">Pelagius</a>, I
          believe in the{" "}
          <a href="https://en.wikipedia.org/wiki/Original_sin">original sin</a>{" "}
          and <a href="https://en.wikipedia.org/wiki/Fall_of_man">the Fall</a>{" "}
          (what do you think the{" "}
          <a href="https://en.wikipedia.org/wiki/Apple_Inc.">Apple</a> logo
          means? I think the world is loading like that pinwheel). Inspired by{" "}
          <a href="https://en.wikipedia.org/wiki/Pope_John_Paul_II">
            Pope John Paul II
          </a>
          ’s call to{" "}
          <a href="https://cnewa.org/cnewa-connections-when-the-two-lungs-breathe-together-54569/">
            breathe both the Western and Eastern churches as one set of lungs
          </a>
          , and{" "}
          <a href="https://en.wikipedia.org/wiki/Pope_Leo_XIV">Pope Leo XIV</a>
          's{" "}
          <a href="https://youtu.be/3rxSNcFK52Y">
            call for full communion with the Orthodox Church
          </a>{" "}
          (<a href="https://en.wikipedia.org/wiki/Pontiff">Pontifex</a> means
          "bridge-builder" in Latin). In{" "}
          <a href="https://en.wikipedia.org/wiki/Aramaic">Aramaic</a>, Kepha
          [כיפא] means "rock" or "stone." I personally believe in the{" "}
          <a href="https://en.wikipedia.org/wiki/Apostolic_succession">
            Apostolic Succession
          </a>{" "}
          of the Bishop of Rome, the pope, despite{" "}
          <a href="https://en.wikipedia.org/wiki/Saeculum_obscurum">
            the pornocracy
          </a>
          . Even the pope experiences{" "}
          <a href="https://en.wikipedia.org/wiki/Concupiscence">
            concupiscence
          </a>
          , even he <a href="https://en.wikipedia.org/wiki/Sin">sins</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/Papal_infallibility">
            papal infallibility
          </a>{" "}
          is conditional. Only what is said{" "}
          <a href="https://www.etymonline.com/word/ex%20cathedra">
            ex cathedra
          </a>{" "}
          is infallible. There have been genuine{" "}
          <a href="https://en.wikipedia.org/wiki/Antipope">antipopes</a>, and I
          affirm{" "}
          <a href="https://en.wikipedia.org/wiki/Second_Vatican_Council">
            Vatican II
          </a>{" "}
          and believe that the{" "}
          <a href="https://en.wikipedia.org/wiki/Chair_of_Saint_Peter">
            Chair of Saint Peter
          </a>{" "}
          is not vacant. I love my{" "}
          <a href="https://en.wikipedia.org/wiki/Sedevacantism">
            sedevacantist
          </a>{" "}
          neighbors.{" "}
          <a href="https://www.e-ir.info/2018/08/28/peace-in-difference-a-phenomenological-approach/">
            Peace in difference
          </a>
          , but with bridges. I am reading Anna M. Silvas’s translation of{" "}
          <a href="https://bookshop.org/p/books/the-rule-of-st-basil-in-latin-and-english-a-revised-critical-edition-australian-research-council-fellow-department-of-classics-history-and-religion-a/d1061b10ceb65bc3?ean=9780814682128&next=t">
            The Rule of St. Basil in Latin and English
          </a>
          . I affirm the{" "}
          <a href="https://en.wikipedia.org/wiki/Trinity">Holy Trinity</a>, the{" "}
          <a href="https://www.usccb.org/prayers/act-contrition">
            Act of Contrition
          </a>
          ,{" "}
          <a href="https://www.usccb.org/prayers/apostles-creed">
            Apostles’ Creed
          </a>
          , and the{" "}
          <a href="https://www.usccb.org/prayers/nicene-creed">Nicene Creed</a>{" "}
          believing that the{" "}
          <a href="https://en.wikipedia.org/wiki/Holy_Spirit">Holy Spirit</a>{" "}
          proceeds from both{" "}
          <a href="https://en.wikipedia.org/wiki/God_the_Father">The Father</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/Filioque">and from the Son</a>.
        </p>
        <p>
          The closest Jesus came to violence was furnishing a whip that He did
          not use on a person (John 2:15). For that, I disagree with{" "}
          <a href="https://en.wikipedia.org/wiki/John_Brown_(abolitionist)">
            John Brown
          </a>
          's violence even though his fight against slavery was very honorable.
          We are humans, not property. We were told by Jesus to love ourselves
          and our neighbors. Love should never feel like slavery. I get wary of{" "}
          <a href="https://en.wikipedia.org/wiki/Mass_surveillance">
            mass surveillance
          </a>
          , but I think of the{" "}
          <a href="https://en.wikipedia.org/wiki/Heuristic">heuristic</a> that
          God is always recording. The{" "}
          <a href="https://en.wikipedia.org/wiki/Holy_See">Holy See</a> sees
          some things, but not everything. Only He has total information
          awareness. I smile and wave. To paint a picture, 🎭👨‍🎨🖼️, in this
          world, His perfectly{" "}
          <a href="https://en.wikipedia.org/wiki/Symmetry">symmetrical</a>{" "}
          divine light, the Logos, refracts through a{" "}
          <a href="https://en.wikipedia.org/wiki/Dispersive_prism">prism</a> (I
          think the prism is{" "}
          <a href="https://en.wikipedia.org/wiki/Fall_of_man">the Fall</a>) like{" "}
          <a href="https://en.wikipedia.org/wiki/Opticks">
            Isaac Newton's Opticks
          </a>{" "}
          that creates a rainbow of{" "}
          <a href="https://en.wikipedia.org/wiki/Asymmetry">asymmetrical</a>
          <a href="https://en.wikipedia.org/wiki/Quantum_information">
            quantum information
          </a>{" "}
          that is our world. I sense a parallel in the symmetry and subsequent
          asymmetry of{" "}
          <a href="https://en.wikipedia.org/wiki/Baryogenesis">baryogengesis</a>
          . The phrase creation "unfolding" and the unfurling of a flower's
          petals comes to mind, with our love emerging in the complexity of it
          all. We navigate the rainbow of information with limited
          perspective/aspect (e.g.{" "}
          <a href="https://en.wikipedia.org/wiki/Double-aspect_theory">
            mind-body dual aspect
          </a>{" "}
          or mind-body-soul triple aspect). Jesus came with infinity aspect and
          gave us the gospel and we are trying to interpret His teachings as He
          intended.
        </p>
        <p>
          For 2 Maccabees I call what my friends call the{" "}
          <a href="https://en.wikipedia.org/wiki/Apocrypha">Apocrypha</a> the{" "}
          <a href="https://en.wikipedia.org/wiki/Deuterocanonical_books">
            Deuterocanonical books
          </a>
          . I{" "}
          <a href="https://www.usccb.org/prayers/prayers-death-and-dying">
            pray for the dead
          </a>
          . On the Sunday of March 15th, 2026 I listened to the sermon of a
          Jesuit priest at Fairfield University who explained that the world is
          very hard, and that when we look in the newspapers at criminals and
          scandalous celebrities, we may jump to judgement without having the
          experience of what drove them to sin.{" "}
          <a href="https://en.wikipedia.org/wiki/Augustine_of_Hippo">
            Augustine of Hippo
          </a>{" "}
          was restless as a young man but became a{" "}
          <a href="https://en.wikipedia.org/wiki/Doctor_of_the_Church">
            Doctor of the Church
          </a>
          . I am particularly inspired by his teachings on God's{" "}
          <a href="https://en.wikipedia.org/wiki/Divine_illumination">
            divine illumination
          </a>{" "}
          that lights the lamps of our hearts ❤️‍🔥. His teachings for sinners and
          saints to share the same church is resonated by{" "}
          <a href="https://jwa.org/encyclopedia/article/van-buren-abigail">
            Abigail von Buren
          </a>
          's, "A church is a hospital for sinners, not a museum for saints."
          Through all the politics, I pray. I pray to{" "}
          <a href="https://en.wikipedia.org/wiki/Basil_of_Caesarea">
            Basil of Caesarea
          </a>{" "}
          for peaceful diplomacy between{" "}
          <a href="https://en.wikipedia.org/wiki/Croatia%E2%80%93Serbia_relations">
            Croatia and Serbia
          </a>
          . I condemn the{" "}
          <a href="https://en.wikipedia.org/wiki/Usta%C5%A1e">Ustaše</a>.
        </p>
        <p>
          Examining the{" "}
          <a href="https://en.wikipedia.org/wiki/Etymology">etymology</a> of the
          words Roman Catholic, I am part of the{" "}
          <a href="https://en.wikipedia.org/wiki/Laity">laity</a> of the{" "}
          <a href="https://en.wikipedia.org/wiki/Roman_Rite">Roman rite</a> of
          the Universal Church —{" "}
          <a href="https://en.wikipedia.org/wiki/Catholic_(term)">
            The word “catholic” is Latin for “universal”
          </a>
          , and we all share one Christ who really did exist and work{" "}
          <a href="https://en.wikipedia.org/wiki/Miracle">miracles</a>. With
          personal <a href="https://en.wikipedia.org/wiki/Piety">piety</a>, in
          the{" "}
          <a href="https://en.wikipedia.org/wiki/Religious_pluralism">
            pluralism
          </a>{" "}
          of the United States'{" "}
          <a href="https://en.wikipedia.org/wiki/First_Amendment_to_the_United_States_Constitution">
            first amendment
          </a>{" "}
          to the{" "}
          <a href="https://en.wikipedia.org/wiki/Constitution_of_the_United_States">
            constitution
          </a>
          , I <a href="https://www.etymonline.com/word/affirm">affirm</a>{" "}
          Eun-Sil Son’s work{" "}
          <a href="https://shs.cairn.info/journal-revue-des-sciences-philosophiques-et-theologiques-2019-1-page-93?lang=en">
            Sola fide or fide caritate formata: Two incompatible principles?
            From Martin Luther to Thomas Aquinas
          </a>{" "}
          as a{" "}
          <a href="https://en.wikipedia.org/wiki/Metaphysics">metaphysical</a>{" "}
          bridge between my Lutheran ❀ friends'{" "}
          <a href="https://en.wikipedia.org/wiki/Sola_fide">sola fide</a> (
          <a href="https://en.wikipedia.org/wiki/Justification_(theology)">
            justification
          </a>{" "}
          through “faith alone”) and the Roman Catholic “fide caritate formata”
          (
          <a href="https://en.wikipedia.org/wiki/Justification_(theology)">
            justification
          </a>{" "}
          through faith formed by love), as through faith alone (the faith of
          those who nurture us), we receive the{" "}
          <a href="https://en.wikipedia.org/wiki/Baptism">
            sacrament of baptism
          </a>{" "}
          (I was baptized in the suburbs of Houston, Texas) and through our
          grafted branches onto Jesus’ vine (Romans 11:17), love flows from His{" "}
          <a href="https://en.wikipedia.org/wiki/Sacred_Heart">Sacred Heart</a>{" "}
          and shapes us to be virtuous.
        </p>
        <p>
          I pray for the protection of holy sites. I pray for the{" "}
          <a href="https://en.wikipedia.org/wiki/Temple_Mount">Temple Mount</a>,
          the{" "}
          <a href="https://en.wikipedia.org/wiki/Church_of_the_Holy_Sepulchre">
            Church of the Holy Sepulchre
          </a>
          , <a href="https://en.wikipedia.org/wiki/Calvary">Calvary</a>, the{" "}
          <a href="https://en.wikipedia.org/wiki/Stations_of_the_Cross">
            Stations of the Cross
          </a>
          . I pray for the safety of people in the Middle East and the
          protection of the{" "}
          <a href="https://en.wikipedia.org/wiki/Holy_Land">Holy Land</a>. I
          pray for the{" "}
          <a href="https://en.wikipedia.org/wiki/Order_of_the_Holy_Sepulchre_(Catholic)">
            Order of the Holy Sepulchre
          </a>
          .{" "}
          <a href="https://en.wikipedia.org/wiki/Carlo_Acutis">Carlo Acutis</a>’
          website{" "}
          <a href="https://www.miracolieucaristici.org/en/liste/list.html">
            miracolieucaristici.org
          </a>{" "}
          made me believe in miracles, and his naming of the{" "}
          <a href="https://en.wikipedia.org/wiki/Eucharist">Eucharist</a> the{" "}
          <a href="https://www.carloacutis.com/en/association/preghiera-ufficiale">
            “Highway to Heaven”
          </a>{" "}
          makes me smile. I think about Michael Slote’s{" "}
          <a href="https://bookshop.org/p/books/from-enlightenment-to-receptivity-rethinking-our-values-professor-of-ethics-michael-slote/0aa1edc130489181?ean=9780190649647&next=t">
            From Enlightenment to Receptivity
          </a>{" "}
          when I receive communion. I know the{" "}
          <a href="https://en.wikipedia.org/wiki/Anointing_of_the_sick_in_the_Catholic_Church">
            anointing of the sick
          </a>{" "}
          to be respected and the history of{" "}
          <a href="https://en.wikipedia.org/wiki/Anthony_of_Kiev">
            Anthony of Kiev
          </a>{" "}
          to be real (I think God wills us to see [and hear] demons as signs to
          get our lives in order), and I am amazed that{" "}
          <a href="https://en.wikipedia.org/wiki/Joseph_of_Cupertino">
            Joseph of Cupertino
          </a>{" "}
          really flew.
        </p>
      </div>
      <div class="centered-wrapper">
        <img
          src="/images/IMG_6197.jpeg"
          alt="possibility"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "12px",
            margin: "1.5rem 0",
          }}
        />
      </div>
      <div class="centered-wrapper">
        <p>
          Every possibility is only a series of events away and time is simply a
          measurement. I am thankful that I am fortunate to have (and have had)
          intelligent and loving friends, family, and a home. Growing up in the{" "}
          <a href="https://en.wikipedia.org/wiki/Fairfield,_Connecticut">
            Town of Fairfield, Connecticut
          </a>{" "}
          with a well-connected community has been tremendously helpful. Living
          between{" "}
          <a href="https://en.wikipedia.org/wiki/Bridgeport,_Connecticut">
            Bridgeport
          </a>{" "}
          and{" "}
          <a href="https://en.wikipedia.org/wiki/Westport,_Connecticut">
            Westport
          </a>{" "}
          has opened my eyes to the consequences of{" "}
          <a href="https://en.wikipedia.org/wiki/Wealth_inequality_in_the_United_States">
            wealth inequality
          </a>
          . I attended public schools and went to Warde High School with my Mom
          who teaches a variety of science classes there. I am thankful for the
          passionate teachers that have educated me, our emergency responders,
          Bridgeport Hospital (the closing of rural hospitals due to rising
          costs is concerning — I'm excited to see what comes out of{" "}
          <a href="https://arpa-h.gov/explore-funding/programs/paradigm">
            ARPA-H's PARADIGM program
          </a>
          ), the healthcare workers that have saved my life, the soldiers that
          risk themselves for our safety, our veterans who have sacrificed their
          health and lives through their honorable service. I am also thankful
          for the Diocese of Bridgeport. I strive to be charitable. I confess I
          operate on limited wisdom and perspective, and think the scientific
          method is incapable of proving some of the theories I've read. I
          simply have faith in my beliefs. Wisdom is more than retrieving facts
          from a lake. Creation is ephermeral like a streaming river (thank you{" "}
          <a href="https://www.linkedin.com/posts/markus-j-buehler-2245682_colm-activity-7382720804750512129-N4uW?utm_medium=ios_app&rcm=ACoAAGTO8X4BGWItSm2dJFlPDUKvN6gaYy3eU6Q&utm_source=social_share_video_v2&utm_campaign=copy_link">
            Markus J. Buehler for that metaphor
          </a>
          ). I look at the world like that spinning pinwheel on Macs. It's
          loading. I'm a proponent of research and modern medicine knowing the
          achievements of scientists that fish for Heaven.
        </p>
      </div>
      <div class="centered-wrapper">
        <p>
          I'm impressed by{" "}
          <a href="https://bigelowchemists.com/">C. O. Bigelow's apothecary</a>{" "}
          — the oldest in America — in Manhattan (
          <a href="https://www.atlasobscura.com/articles/island-traded-for-manhattan">
            New York was traded by the Dutch to the English for the Bandas
          </a>
          . The French disrupted the Dutch, and We The People, us immigrants on
          Native American soil, disrupted the English). My parents love to
          garden. Tomato vines smell nice. I'm planning a{" "}
          <a href="https://youtu.be/02xxndCTy6c">microfarm</a> like by my Boy
          Scout troop's square foot gardens. How did{" "}
          <a href="https://en.wikipedia.org/wiki/Vannevar_Bush">
            Vannevar Bush
          </a>{" "}
          get so smart?{" "}
          <a href="https://en.wikipedia.org/wiki/Maslow's_hierarchy_of_needs">
            Mazlow's hierarchy of needs
          </a>{" "}
          (food, shelter, nurturement). He must have had passionate teachers and
          the ambition to rise to the challenges of the world in the complexity
          of it all. I encourage everyone to read the{" "}
          <a href="https://www.scouting.org/about/faq/question10/">
            Scout Oath and the Scout Law
          </a>
          . Reverence, a deep respect for others, is the teaching that has stuck
          with me the most. Remy is an English standard beagle with doghood. I
          am his co-inhabitant, not his owner or master. The abuse of drugs and
          alcohol ruins souls.{" "}
          <a href="https://en.wikipedia.org/wiki/Andrew_the_Apostle">
            Andrew the Apostle
          </a>{" "}
          perished on an{" "}
          <a href="https://en.wikipedia.org/wiki/Saltire">
            interesting shaped cross
          </a>
          . I pray to{" "}
          <a href="https://en.wikipedia.org/wiki/Michael_(archangel)">
            Michael the Archangel
          </a>
          . Sometimes I feel like this world is starting to look like{" "}
          <a href="https://en.wikipedia.org/wiki/WALL-E">WALL·E</a> (I've just
          learned of the{" "}
          <a href="https://en.wikipedia.org/wiki/Interpunct">interpunct</a>)
          with space cruises and robots taking control, just in WALL·E money was
          a relic of the past.
        </p>
        <p>
          I think our closest emotional connections, our{" "}
          <a href="https://nonprofitquarterly.org/how-to-build-solidarity-infrastructure-for-the-long-haul/">
            solidarity
          </a>
          ,{" "}
          <a href="https://www.nature.com/articles/s41598-025-24119-z">
            comes from vulnerability
          </a>
          . I used to wear{" "}
          <a href="https://christianlouboutin.com/">red bottoms</a>, and I was
          very out of touch, cold, and distant. Now I am ready to retire my{" "}
          <a href="https://www.hoka.com/en/us/bondi/">Bondis</a>.{" "}
          <a href="https://en.wikipedia.org/wiki/Travis_Scott">Travis</a> put{" "}
          <a href="https://en.wikipedia.org/wiki/Cyrillic_alphabets">
            Cyrillic
          </a>{" "}
          on my Nikes which could be a bridge. I got{" "}
          <a href="https://ozarktrailco.com/ozark-trail-boots/">Ozarks</a> for
          hiking to avoid the tactical look. They should have been Merrell Moabs
          from <a href="https://www.rei.com/impact">REI</a> but I was in the
          back seat being coerced. I repent conceding. I'm ready to stand up for
          what is right. I'm donating them and I'll order online. I love my{" "}
          <a href="https://en.wikipedia.org/wiki/Orthotics">orthotic</a>{" "}
          insoles, they're like walking on clouds. I've started talking to
          strangers in the grocery store.{" "}
          <a href="https://www.wsj.com/style/fashion/trump-florsheim-shoes-tucker-carlson-jd-vance-bessent-448567ab?st=H6vZN9">
            President Trump's American-made, affordable, Florsheims
          </a>{" "}
          help to build a strong narrative that boosts his (and his family's)
          reputation. It all matters. Audacious luxury is a collateral sin of
          pride and greed. The problem with{" "}
          <a href="https://en.wikipedia.org/wiki/Fast_fashion">fast fashion</a>{" "}
          is{" "}
          <a href="https://en.wikipedia.org/wiki/Environmental_pollution">
            environmental pollution
          </a>
          , and the problem with cheap clothes is the{" "}
          <a href="https://www.law.georgetown.edu/gender-journal/online/volume-xxv-online/it-takes-exploitation-to-look-this-good-garment-workers-modern-fashion-and-the-oppression-of-women/">
            exploitation and cruel working conditions of the garment workers who
            manufacture them
          </a>
          .{" "}
          <a href="https://btlj.org/2024/03/when-less-is-more-the-curious-case-of-quiet-luxury/">
            Less is more
          </a>
          . I'm saving up for a quiet, ethical, wardrobe. I should have
          remembered to tell her about{" "}
          <a href="https://www.truconnect.com/">TruConnect</a> and the Federal{" "}
          <a href="https://www.usa.gov/help-with-phone-internet-bills">
            Lifeline
          </a>{" "}
          program. This world is hard and through all the politics, with 2
          Maccabees and my Catholic faith, I{" "}
          <a href="https://www.usccb.org/prayers/prayers-death-and-dying">
            pray for
          </a>
          <a href="https://en.wikipedia.org/wiki/Jesse_Jackson">
            Jesse Jackson
          </a>
          . I know the U.S. government and{" "}
          <a href="https://youtu.be/A6B1q22R438">corporate executives</a> cannot
          always be trusted given the alleged scandals (e.g.{" "}
          <a href="https://en.wikipedia.org/wiki/Iran%E2%80%93Contra_affair">
            the Iran-Contra affair
          </a>
          ,{" "}
          <a href="https://youtu.be/56gqCXlUCoE">
            cruel experiments on the Tuskegee Airmen
          </a>
          ,{" "}
          <a href="https://en.wikipedia.org/wiki/Environmental_racism">
            environmental racism
          </a>
          , etc.), but I think{" "}
          <a href="https://en.wikipedia.org/wiki/Stingray_phone_tracker">
            all of our phones are surveilled
          </a>
          .{" "}
          <a href="https://techcrunch.com/2025/07/18/a-surveillance-vendor-was-caught-exploiting-a-new-ss7-attack-to-track-peoples-phone-locations/">
            Our nation's infrastructure is exploited to spy on us
          </a>{" "}
          and{" "}
          <a href="https://cltc.berkeley.edu/publication/managing-commercial-spyware-through-export-controls/">
            the spyware is sold commercially to foreign nations and private
            companies
          </a>
          .
        </p>
      </div>
      <div>
        <h3>Notes</h3>
        <p>
          I learn best through peer-to-peer{" "}
          <a href="https://en.wikipedia.org/wiki/Hermeneutics">hermeneutical</a>{" "}
          dialogue and staying skeptical,{" "}
          <a href="https://en.wikipedia.org/wiki/Critical_thinking">
            critically
          </a>{" "}
          examining <a href="https://gemini.google.com/">Google Gemini</a>'s
          responses (
          <a href="https://en.wikipedia.org/wiki/Socratic_method">
            Socratic method
          </a>
          ) and prompts. Using{" "}
          <a href="https://en.wikipedia.org/wiki/Ontology">ontology</a> and{" "}
          <a href="https://en.wikipedia.org/wiki/Epistemology">epistemology</a>,
          I{" "}
          <a href="https://en.wikipedia.org/wiki/Autodidacticism">self-study</a>{" "}
          and, through{" "}
          <a href="https://en.wikipedia.org/wiki/Post-structuralism">
            post-structuralist
          </a>{" "}
          perspectives, I piece together information as fragments of the truth.
          I am curious about both the humanities and the sciences. I study math
          best by learning about the history of the people behind it (I
          recommend{" "}
          <a href="https://bookshop.org/a/118739/9780470630563">
            A History of Mathematics
          </a>{" "}
          by Carl B. Boyer & Uta C. Merzbach). I believe in{" "}
          <a href="https://en.wikipedia.org/wiki/Creationism">creationism</a>,
          that we are{" "}
          <a href="https://en.wikipedia.org/wiki/Anthropic_principle">
            anthropic observers
          </a>{" "}
          living in a{" "}
          <a href="https://en.wikipedia.org/wiki/Fine-tuned_universe">
            fine-tuned universe
          </a>
          , the symmetry and subsequent asymmetry of{" "}
          <a href="https://en.wikipedia.org/wiki/Baryogenesis">baryogengesis</a>
          , <a href="https://arxiv.org/abs/2506.04335v1">emergent gravity</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/Abiogenesis">abiogenesis</a>{" "}
          (from dust to dust [Genesis 3:19]), the{" "}
          <a href="https://en.wikipedia.org/wiki/Hologenome_theory_of_evolution">
            hologenome theory of evolution
          </a>
          , and the{" "}
          <a href="https://www.quantamagazine.org/why-everything-in-the-universe-turns-more-complex-20250402/">
            law of increasing complexity
          </a>
          . I love reading research from the{" "}
          <a href="https://en.wikipedia.org/wiki/Santa_Fe_Institute">
            Santa Fe Institute
          </a>{" "}
          and I wish to see the bison on the prairie at{" "}
          <a href="https://en.wikipedia.org/wiki/Fermilab">Fermilab</a> someday.
          Jennet Conant’s book{" "}
          <a href="https://bookshop.org/a/118739/9780684872889">Tuxedo Park</a>{" "}
          and Ananyo Bhattacharya’s{" "}
          <a href="https://bookshop.org/a/118739/9781324003991">
            The Man from the Future
          </a>{" "}
          are great.{" "}
          <a href="https://en.wikipedia.org/wiki/John_von_Neumann">
            John von Neumann
          </a>{" "}
          was a mad genius. I condemn his pursuit to weaponize the weather.
          Weather modification{" "}
          <a href="https://journals.ametsoc.org/view/journals/apme/62/3/JAMC-D-22-0077.1.xml">
            can be used virtuously
          </a>
          . I worry about the technology being used sinfully. Environmental
          conservation is important. I wish for our reservoirs to be surveilled
          by{" "}
          <a href="https://sel4.systems/">
            <code>seL4</code>
          </a>{" "}
          &{" "}
          <a href="https://riscv.org/">
            <code>RISC-V</code>
          </a>{" "}
          equipment. I am worried about our biological{" "}
          <a href="https://en.wikipedia.org/wiki/Exposome">exposomes</a> and the
          psychological and social effects of media. Having heard{" "}
          <a href="https://en.wikipedia.org/wiki/Sarah_Wynn-Williams">
            Sarah Wynn-Williams
          </a>{" "}
          critique of{" "}
          <a href="https://en.wikipedia.org/wiki/John_Stuart_Mill">
            John Stuart Mill
          </a>{" "}
          in her book{" "}
          <a href="https://bookshop.org/p/books/careless-people-a-cautionary-tale-of-power-greed-and-lost-idealism-sarah-wynn-williams/804251bb5d4b06b3?ean=9781250391247&digital=t">
            Careless People
          </a>
          , I agree that publishing should not be a utility and that curation is
          necessary. This world is hard and through all the politics, with 2
          Maccabees and my Catholic faith, I{" "}
          <a href="https://www.usccb.org/prayers/prayers-death-and-dying">
            pray for
          </a>
          <a href="https://en.wikipedia.org/wiki/Charlie_Kirk">Charlie Kirk</a>{" "}
          and support{" "}
          <a href="https://www.christchurchcall.org/">The Christchurch Call</a>,{" "}
          <a href="https://techagainstterrorism.org/home">
            Tech Against Terrorism
          </a>
          , and I am thankful for <a href="https://roost.tools/">ROOST.tools</a>
          .{" "}
          <a href="https://www.congress.gov/bill/119th-congress/house-bill/7757/text">
            H.R. 7757, the Kids Internet and Digital Safety (KIDS) Act
          </a>{" "}
          has been introduced. I am a proponent of universal human dignity. I
          see the colors of our skin as melanin and I pray for more equitable
          economics. I think{" "}
          <a href="https://en.wikipedia.org/wiki/Ren%C3%A9_Girard">
            René Girard
          </a>
          's theory of{" "}
          <a href="https://en.wikipedia.org/wiki/Mimetic_theory">
            mimetic violence
          </a>{" "}
          is true and I examine genocides and war through the perspective of
          recursive trauma. I strongly believe that virtue can spread
          recursively as well. I only like to talk about{" "}
          <a href="https://en.wikipedia.org/wiki/Genealogy">genealogy</a> when
          it's for{" "}
          <a href="https://en.wikipedia.org/wiki/Heritage_studies">
            heritage studies
          </a>{" "}
          (my granddad, Roger's sister was married to Richard Keller who helped
          build <a href="https://youtu.be/5PFEnzhP9Y4">The Blue Flame</a>).
          Hartmut Behr's proposition of "
          <a href="https://www.e-ir.info/2018/08/28/peace-in-difference-a-phenomenological-approach/">
            Peace in difference
          </a>
          " resonates with me. Dispelling the{" "}
          <a href="https://en.wikipedia.org/wiki/Thule_Society">
            Thule Society
          </a>
          , I know{" "}
          <a href="https://en.wikipedia.org/wiki/Vril">Vril: The Coming Race</a>{" "}
          to be a work of fiction that was misunderstood and weaponized. The
          history of <a href="https://en.wikipedia.org/wiki/Zionism">Zionism</a>{" "}
          is complicated and controversial. I condemn genocide. I condemn the{" "}
          <a href="https://en.wikipedia.org/wiki/Usta%C5%A1e">Ustaše</a>. I was
          surprised to find Mary and Joseph in the Quran. I pray for Palestine
          and Israel. The destruction of Gaza is genocide even though that may
          be hard for Jewish victims of{" "}
          <a href="https://en.wikipedia.org/wiki/The_Holocaust">
            the holocaust
          </a>{" "}
          to admit. I trust the{" "}
          <a href="https://www.ohchr.org/en/press-releases/2025/09/israel-has-committed-genocide-gaza-strip-un-commission-finds">
            United Nations Commission's findings
          </a>
          . Salam. Shalom. Love thy Neighbor. I apologize if you are confused by
          the{" "}
          <a href="https://en.wikipedia.org/wiki/Religious_pluralism">
            pluralism
          </a>{" "}
          of the United States'{" "}
          <a href="https://en.wikipedia.org/wiki/First_Amendment_to_the_United_States_Constitution">
            first amendment
          </a>
          .{" "}
          <a href="https://cirsd.org/horizon-article/pluralism-and-polarization-the-quest-for-a-more-perfect-union/">
            Pluralism And Polarization
          </a>{" "}
          aligns with the practice of{" "}
          <a href="https://en.wikipedia.org/wiki/Ubuntu_philosophy">Ubuntu</a>{" "}
          (I am because we are). Peace be with you. Access to holy sites is
          important for everybody. The protection of the{" "}
          <a href="https://en.wikipedia.org/wiki/Temple_Mount">Temple Mount</a>,
          the{" "}
          <a href="https://en.wikipedia.org/wiki/Church_of_the_Holy_Sepulchre">
            Church of the Holy Sepulchre
          </a>
          , the{" "}
          <a href="https://en.wikipedia.org/wiki/Stations_of_the_Cross">
            Stations of the Cross
          </a>
          , and <a href="https://en.wikipedia.org/wiki/Calvary">Calvary</a> is
          important to me. I am curious about the{" "}
          <a href="https://youtu.be/aA0wB3d7MgE">
            historical prevalance of Buddhist ideas
          </a>{" "}
          around the region of the{" "}
          <a href="https://en.wikipedia.org/wiki/Holy_Land">Holy Land</a>.{" "}
          <a href="https://bookshop.org/a/118739/9781138119376">
            Religion and the Subtle Body
          </a>{" "}
          looks interesting.
        </p>
        <p>
          Retail investors don’t have the resources of institutional investors
          and often fail in{" "}
          <a href="https://en.wikipedia.org/wiki/Due_diligence">
            due diligence
          </a>
          . I am thankful for the freedom of{" "}
          <a href="https://corpgov.law.harvard.edu/2024/04/17/pass-through-voting-giving-individual-investors-a-voice-in-corporate-governance/">
            pass-through shareholder voting
          </a>
          , though boardroom decisions require careful consideration. Nowadays,
          AI is going to be the one casting votes. I’m learning that just as{" "}
          <a href="https://worksinprogress.co/issue/biases-the-wrong-model/">
            we are irrational actors
          </a>
          ,{" "}
          <a href="https://thedecisionlab.com/insights/innovation/ai-indeterminism-and-good-storytelling">
            so are our machines
          </a>
          . I wish for more registered investment advisory firms to be
          incorporated as public benefit companies. I disagree with the
          wealthiest people that{" "}
          <a href="https://budgetlab.yale.edu/research/buy-borrow-die-options-reforming-tax-treatment-borrowing-against-appreciated-assets">
            buy, borrow, die
          </a>{" "}
          their way to{" "}
          <a href="https://en.wikipedia.org/wiki/Intellectual_property">
            intellectual property
          </a>{" "}
          owned by holding companies in{" "}
          <a href="https://en.wikipedia.org/wiki/Mauritius">Mauritius</a>,{" "}
          <a href="https://en.wikipedia.org/wiki/Liechtenstein">
            Liechtenstein
          </a>
          , <a href="https://en.wikipedia.org/wiki/Singapore">Singapore</a>,
          UAE, <a href="https://en.wikipedia.org/wiki/Uruguay">Uruguay</a>, and{" "}
          <a href="https://en.wikipedia.org/wiki/South_Dakota">South Dakota</a>
          <a href="https://en.wikipedia.org/wiki/Dynasty_trust">
            dynasty trusts
          </a>
          . Opposed to{" "}
          <a href="https://en.wikipedia.org/wiki/Effective_altruism">
            effective altruism
          </a>
          , I strive to be charitable as I earn.{" "}
          <a href="https://youtu.be/5ozTmxlpj8U">
            I’m but a very small cog in a very large system
          </a>
          , but I play my part like an actor in{" "}
          <a href="https://en.wikipedia.org/wiki/The_Tempest">The Tempest</a>.
        </p>
        <p>
          Evaluating the{" "}
          <a href="https://en.wikipedia.org/wiki/Base_erosion_and_profit_shifting">
            tax base erosion, profit shifting
          </a>
          , and{" "}
          <a href="https://en.wikipedia.org/wiki/Legal_liability">
            liabilities
          </a>{" "}
          of the{" "}
          <a href="https://en.wikipedia.org/wiki/City_of_London">
            City of London
          </a>
          's favorite offshore financial centers (
          <a href="https://en.wikipedia.org/wiki/Bermuda">Bermuda</a>’s{" "}
          <a href="https://en.wikipedia.org/wiki/Reinsurance">reinsurance</a>,
          the <a href="https://en.wikipedia.org/wiki/Cayman_Islands">Caymans</a>
          ’{" "}
          <a href="https://en.wikipedia.org/wiki/Open-end_fund">
            open-end funds
          </a>
          , <a href="https://en.wikipedia.org/wiki/Jersey">Jersey’s</a>
          <a href="https://en.wikipedia.org/wiki/Closed-end_fund">
            closed-end
          </a>{" "}
          funds,{" "}
          <a href="https://en.wikipedia.org/wiki/Cook_Islands">Cook Islands</a>’{" "}
          <a href="https://en.wikipedia.org/wiki/Asset-protection_trust">
            asset protection trusts
          </a>
          , the{" "}
          <a href="https://en.wikipedia.org/wiki/Magic_Circle_(law_firms)">
            Magic Circle
          </a>
          ). They can be useful to defend against oppressive regimes but can be
          abused. I am particularly impressed with The Bermuda Monetary
          Authority’s innovation in{" "}
          <a href="https://www.bloomberg.com/features/2024-home-insurance-real-estate-crisis/">
            insurance-linked securities and catastrophe bonds
          </a>
          . In liberal democracies, a free press plays a role in reporting on
          alleged corruption. The{" "}
          <a href="https://ipi.media/switzerland-police-raid-journalists-home-under-draconian-banking-secrecy-law/">
            police raid on Swiss journalist Lukas Hässig
          </a>{" "}
          illustrates tensions between confidentiality and investigative press.
          I support clear public interest protections for journalists.
        </p>
        <p>
          I’m interested in responsible financing and support the adoption of
          the{" "}
          <a href="https://en.wikipedia.org/wiki/Santiago_Principles">
            Santiago Principles
          </a>
          . I have purchased{" "}
          <a href="https://bookshop.org/a/118739/9781009159401">
            The Logic of Governance in China
          </a>{" "}
          by Xueguang Zhou. The{" "}
          <a href="https://youtube.com/@dongfanghour">
            Chinese private space industry has been taking off
          </a>
          , and I thought about investing, but Chinese exchanges are not
          designed for free market capitalism. Venture capital firms like{" "}
          <a href="https://en.wikipedia.org/wiki/HongShan">HongShan</a> seem
          phenomenally successful but have had to navigate complex international
          relations. I purchased{" "}
          <a href="https://bookshop.org/p/books/sovereign-funds-how-the-communist-party-of-china-finances-its-global-ambitions-zongyuan-zoe-liu/49aa9b138dbcd34b?ean=9780674299368&next=t">
            Sovereign Funds
          </a>{" "}
          by Zongyuan Zoe Liu.
        </p>
        <p>
          <a href="https://en.wikipedia.org/wiki/Pardon">Clemency</a> is
          important. It’s business leaders that reject people who have been
          convicted of crime. I argue it’s virtuous to assist in rehabilitation.
          Daniel Diermeier’s book{" "}
          <a href="https://bookshop.org/p/books/reputation-analytics-public-opinion-for-companies-daniel-diermeier/d14d7e6da60ea9fc?ean=9780226029627&next=t">
            Reputation Analytics
          </a>{" "}
          highlights the importance of strategic{" "}
          <a href="https://en.wikipedia.org/wiki/Activism">activism</a>. I wish
          that the price of next-generation anti-psychotics comes down. I hope
          for more{" "}
          <a href="https://en.wikipedia.org/wiki/Neurology">neurology</a>{" "}
          researchers. I view{" "}
          <a href="https://en.wikipedia.org/wiki/Neuron">neurons</a> as like
          copper cables conducting signal through{" "}
          <a href="https://en.wikipedia.org/wiki/Biochemical_cascade">
            biochemical cascades
          </a>
          . I've read about the importance of{" "}
          <a href="https://en.wikipedia.org/wiki/Gut%E2%80%93brain_axis">
            gut-brain axis
          </a>{" "}
          and{" "}
          <a href="https://en.wikipedia.org/wiki/Neuroplasticity">
            neuroplasticity
          </a>
          . Extra-cellular vesicles are important in the maintenance of neuronal
          circuitry. I'm happy to see{" "}
          <a href="https://www.icthealth.org/news/early-detection-of-brain-damage-with-new-technique">
            progress
          </a>
          . The intersection between neurology, psychology, philosophy, and
          religion is not written about enough. I think facts are like nodes and
          beliefs are like edges. Scientists don't always have a firm stance on
          morality. My therapist underscored the importance of medical ethics.
          I've found myself in a much better place with religion and science
          together. Trust is important.
        </p>
        <p>
          I've registered{" "}
          <a href="https://andrewwerner.com">andrewwerner.com</a> for 9 years.
          This site should stay up for as long as{" "}
          <a href="https://cloudflare.com/">
            <code>Cloudflare</code>
          </a>{" "}
          is in business and the{" "}
          <a href="https://www.archives.gov/founding-docs/constitution-transcript">
            First Amendment
          </a>{" "}
          and the{" "}
          <a href="https://en.wikipedia.org/wiki/Rule_of_law">Rule of Law</a>{" "}
          are protected.
        </p>
        <p>
          I've been searching for ways to bring personalized medicine to cancer
          patients. Researcher discovers drug target from patient genomic
          sequencing → Uses in silico democratized computer assisted drug
          discovery tools +{" "}
          <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8953941/">
            microgravity organoid cultivation
          </a>{" "}
          (<a href="https://youtu.be/MrpQ7kR7MB8">thank you José</a>) +{" "}
          <a href="https://en.wikipedia.org/wiki/Microfluidics">
            microfluidic devices
          </a>{" "}
          + laboratory robotics experimental loop → in vitro to in vivo
          translation modeling (e.g.{" "}
          <a href="https://github.com/Novartis/MOBER">MOBER</a>) → Accelerated
          approval for targeted therapy. AMT + Platform Technology Designation
          can make personalized medicine manufacturing affordable, creating a
          “biologics foundry” model for shared manufacturing with regulatory
          efficiency for mass customization. The same methods can be applied to
          neuropsychopharmacology. Advocacy is important.
        </p>
        <p>
          I thought about building a lab, but I think I can serve the world best
          by moving to Croatia, forming a simple j.d.o.o., and writing software
          licensed under{" "}
          <a href="https://opensource.org/license/Apache-2.0">Apache 2.0</a> for
          public health. I am particularly concerned with the security of the
          environment and natural resources.{" "}
          <a href="https://en.wikipedia.org/wiki/Environmental_warfare">
            Environmental warfare
          </a>{" "}
          and{" "}
          <a href="https://en.wikipedia.org/wiki/Biological_warfare">
            bioweapons
          </a>{" "}
          terrify me. I pray for responsible militaries. The{" "}
          <a href="https://en.wikipedia.org/wiki/Operation_Labrador">
            1991 bombing of Mirogoj
          </a>{" "}
          is disturbing. I pray for ethics. We must be prepared with{" "}
          <a href="https://shield.centerforhealthsecurity.org/shield-repository">
            the infrastructure to respond to threats
          </a>
          . <a href="https://youtu.be/-JRURYTfBXQ">Differential privacy</a> and
          sequence data governance are particularly important to me.
        </p>
      </div>
      <div class="centered-wrapper">
        <p>
          This site is published under the Creative Commons Non-Attributable
          (CC0) License.
          <br />
          Feel free to copy me. My writing is free because of the poor. I've
          been <a href="https://youtu.be/WGJGK8_xch0">stealing sauce</a>. I'll
          see you at <a href="Schönbrunn Palace">Schönbrunn</a>. You may{" "}
          <a href="https://ko-fi.com/andrewstephenwerner">
            support my Ko-fi☕️
          </a>{" "}
          to chip in for my economy seat. Thank you for reading. I wish you
          well.
        </p>
        <div
          style={{
            fontSize: "1.5rem",
          }}
        >
          ✞
        </div>
      </div>
    </section>
  );
});

export default ReflectionsSection;
