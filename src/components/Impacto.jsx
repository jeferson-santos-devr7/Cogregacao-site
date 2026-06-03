import { useEffect, useRef } from 'react';
import './Impacto.css';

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
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const stats = [
  { num: '100+', label: 'Anos de Missão', desc: 'Desde 1920, servindo a Deus e ao próximo com fé e dedicação.' },
  { num: '3', label: 'Países', desc: 'Presença no Brasil, Hungria e Moçambique — levando Cristo ao mundo.' },
  { num: '3', label: 'Estados', desc: 'Atuando no Paraná, Pará e São Paulo a serviço da vida.' },
];

export default function Impacto() {
  const r1 = useReveal(0);
  const r2 = useReveal(120);
  const r3 = useReveal(240);
  const r4 = useReveal(400);
  const hdr = useReveal(0);

  return (
    <section id="impacto" className="impacto">
      {/* Imagem de fundo alterada para a lâmpada puxando da pasta public */}
      <div className="imp-bg-img-wrap">
        <img src="/assets/lampada.jpeg" alt="" className="imp-bg-img" aria-hidden="true" />
        <div className="imp-bg-img-overlay" />
      </div>

      <div className="imp-bg" />
      <div className="imp-inner">
        <div className="imp-header animate" ref={hdr}>
          <span className="section-tag">Nossa Presença</span>
          <h2>Alcance da<br /><em>Congregação</em></h2>
          <div className="divider center" />
          <p className="imp-intro">
            Com fé, missão e serviço, as Irmãs Servas de Nossa Senhora da Anunciação
            estão presentes onde há necessidade de amor e esperança.
          </p>
        </div>

        <div className="imp-stats">
          {stats.map((s, i) => {
            const refs = [r1, r2, r3];
            return (
              <div className="imp-stat animate" ref={refs[i]} key={s.label}>
                <div className="imp-num">{s.num}</div>
                <div className="imp-label">{s.label}</div>
                <p>{s.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="imp-cta animate" ref={r4}>
          <p className="imp-cta-verse">
            "Aceita então que Jesus Ressuscitado entre na tua vida, acolha-O com confiança,
            como o fez Maria. Ele é a vida! Aceita arriscar!"
          </p>
          <p className="imp-cta-attr">— Papa Francisco</p>
          <a href="#contato" className="btn-primary">Conheça Nossa Missão</a>
        </div>
      </div>
    </section>
  );
}