import { useEffect, useRef } from 'react';
import './Sobre.css';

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
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

export default function Sobre() {
  const r1 = useReveal(0);
  const r2 = useReveal(100);
  const r3 = useReveal(200);
  const r4 = useReveal(300);

  return (
    <section id="sobre" className="sobre">
      <div className="sobre-inner">

        <div className="sobre-header animate" ref={r1}>
          <span className="section-tag">Quem Somos</span>
          <h2>As Irmãs Servas de<br /><em>Nossa Senhora da Anunciação</em></h2>
          <div className="divider" />
        </div>

        <div className="sobre-grid">
          <div className="sobre-card animate" ref={r2}>
            <div className="card-icon">◈</div>
            <h3>Nossa Origem</h3>
            <p>
              Em 1920, na Hungria, um grupo de jovens chamado "Filhas de Maria" sentiu
              a necessidade de tornar a presença de Maria mais viva no mundo, ajudando
              os mais necessitados. Sob a orientação do Padre João Boda, esse grupo tornou-se
              a Congregação das Irmãs Servas de Nossa Senhora da Anunciação.
            </p>
          </div>

          <div className="sobre-card animate" ref={r3}>
            <div className="card-icon">◇</div>
            <h3>Nossa Missão</h3>
            <p>
              As Irmãs Servas procuram, à semelhança da Virgem Maria, levar Jesus Cristo
              ao mundo. Seguimos Jesus Cristo vivendo no meio do povo, inspiradas na
              Virgem da Anunciação — em pequenas comunidades, em três estados do Brasil
              e em outros países: Hungria e Moçambique.
            </p>
          </div>
        </div>

        <div className="sobre-timeline animate" ref={r4}>
          <div className="timeline-item">
            <div className="timeline-year">1920</div>
            <div className="timeline-dot" />
            <div className="timeline-text">
              <strong>Fundação na Hungria</strong>
              <p>Grupo "Filhas de Maria" e Pe. João Boda fundam a congregação</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-year">1937</div>
            <div className="timeline-dot" />
            <div className="timeline-text">
              <strong>Chegada ao Brasil</strong>
              <p>As Irmãs iniciam sua missão em solo brasileiro</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-year">2015</div>
            <div className="timeline-dot" />
            <div className="timeline-text">
              <strong>Missão em África</strong>
              <p>Início da missão em Pemba, Moçambique</p>
            </div>
          </div>
        </div>

        <div className="sobre-quote animate">
          <blockquote>
            "Uma presença digital construída com propósito — para que a missão das Irmãs
            alcance quem precisa encontrá-las."
          </blockquote>
        </div>

      </div>
    </section>
  );
}
