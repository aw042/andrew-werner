import { useStore } from '@builder.io/mitosis';

export default function ReflectionsSection() {
  const state = useStore({
    title: 'Personal Reflections',
  });

  return (
    <section>
      <h2>{state.title}</h2>
      <div class="centered-wrapper">
        <p>
          I edited the <a href="https://en.wikipedia.org/wiki/Intelligence_cycle">intelligence cycle</a> graphic and generated a butterfly effect graphic with Google Gemini. I'm fascinated by weather science history.
        </p>
        
        <p>
          We all share the same environment, forming a mass <a href="https://en.wikipedia.org/wiki/Intelligentsia">intelligentsia</a>. I follow my curiosity to make sense of it all.
        </p>
        
        <img src="/images/butterfly-effect.png" alt="Butterfly effect" style={{ width: '100%', height: 'auto', borderRadius: '12px', margin: '1.5rem 0' }} />
        <img src="/images/intel-cycle.png" alt="Intelligence cycle" style={{ width: '100%', height: 'auto', borderRadius: '12px', margin: '1.5rem 0' }} />
      </div>
      
      <div class="centered-wrapper">
        <h3>A Prayer for Our Environment</h3>
        <p>
          All-powerful God, you are present in the whole universe and in the smallest of your creatures...
        </p>
      </div>
      
      <div class="centered-wrapper">
        <p>
          I believe in the <a href="https://en.wikipedia.org/wiki/Ubuntu_philosophy">Ubuntu</a> philosophy of "I am because we are" and the <a href="https://www.quantamagazine.org/why-the-key-to-a-mathematical-life-is-collaboration-20250728/">importance of collaboration</a>.
        </p>
        
        <p>
          My faith, hope, and charity emerge from the complexity of our relationships.
        </p>
        
        <img src="/images/IMG_6197.jpeg" alt="Possibility" style={{ width: '100%', height: 'auto', borderRadius: '12px', margin: '1.5rem 0' }} />
      </div>
    </section>
  );
}
