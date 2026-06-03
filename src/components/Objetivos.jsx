import { useEffect, useRef } from 'react';
import './Objetivos.css';

function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => el.classList.add('visible'), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

export default function Objetivos() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r3 = useReveal(200);
  const r4 = useReveal(300);

  return (
    <section id="objetivos" className="objetivos">
      <div className="obj-bg-shape" />
      <div className="objetivos-inner">

        <div className="obj-header animate" ref={r1}>
          <span className="section-tag">Vida Consagrada</span>
          <h2>O que é a<br /><em>Vida Consagrada?</em></h2>
          <div className="divider" />
          <p className="obj-intro">
            A Vida Consagrada surge na Igreja para atualizar a vida e a missão de Jesus.
          </p>
        </div>

        {/* Três conselhos evangélicos */}
        <div className="obj-votos animate" ref={r2}>
          <div className="obj-voto">
            <div className="obj-voto-num">I</div>
            <h4>Castidade</h4>
            <p>O amor absoluto ao Pai</p>
          </div>
          <div className="obj-voto-sep">✦</div>
          <div className="obj-voto">
            <div className="obj-voto-num">II</div>
            <h4>Pobreza</h4>
            <p>O desapego dos bens materiais</p>
          </div>
          <div className="obj-voto-sep">✦</div>
          <div className="obj-voto">
            <div className="obj-voto-num">III</div>
            <h4>Obediência</h4>
            <p>A busca constante da vontade do Pai</p>
          </div>
        </div>

        <div className="obj-cards">
          <div className="obj-card animate" ref={r3}>
            <div className="obj-num">01</div>
            <div className="obj-icon">🌍</div>
            <h3>Nossa Atuação</h3>
            <p>
              Atualmente nossa missão se dá a serviço da vida em três estados do Brasil —
              com escolas, catequese, pastorais, formação de lideranças e projetos sociais
              com crianças, adolescentes e Clube de Mães.
            </p>
          </div>

          <div className="obj-card featured animate" ref={r4}>
            <div className="obj-num">02</div>
            <div className="obj-icon">🕊️</div>
            <h3>Presença Global</h3>
            <p>
              Além do Brasil, as Irmãs Servas estão presentes na Hungria — terra de origem —
              e em Moçambique, na missão de Pemba iniciada em 2015, levando o amor de Maria
              e de Jesus Cristo ao mundo.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
