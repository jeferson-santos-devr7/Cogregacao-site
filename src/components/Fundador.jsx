// Forçando atualização de cache do linter
import { useEffect, useRef } from 'react';
import './Fundador.css';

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

export default function Fundador() {
  const imgRef = useReveal(0);
  const textRef = useReveal(150);

  return (
    <section id="fundador" className="fundador">
      <div className="fundador-container">
        <div className="fundador-grid">
          
          <div className="fundador-img-col animate" ref={imgRef}>
            <div className="fundador-img-wrapper">
              {/* Caminho corrigido apontando para a foto do padre na pasta public */}
              <img 
                src="/assets/padre.jpeg" 
                alt="Venerável Padre João Boda" 
                className="fundador-img" 
              />
              <div className="fundador-img-card">
                <h4>Pe. João Boda</h4>
                <p>1920 — Fundador</p>
              </div>
            </div>
          </div>

          <div className="fundador-text-col animate" ref={textRef}>
            <span className="section-tag">Nossa História</span>
            <h2>O Fundador<br /><em>Pe. João Boda</em></h2>
            <div className="divider" />
            
            <div className="fundador-biografia">
              <p>
                O Padre João Boda foi um homem de fé inabalável e visão profética. 
                Movido pelo Espírito Santo e atento aos sinais dos tempos, compreendeu a 
                urgência de anunciar o Evangelho por meio do testemunho humilde e da caridade operante.
              </p>
              <p>
                Sua vida foi totalmente dedicada ao serviço de Deus e dos mais necessitados, 
                deixando como legado espiritual o carisma da Anunciação: um sim constante 
                aos planos do Senhor e uma prontidão incansável para servir onde a Igreja precisar.
              </p>
            </div>

            <div className="fundador-frase">
              <blockquote>
                "Disse então Maria: Eis aqui a serva do Senhor; faça-se em mim segundo a tua palavra."
              </blockquote>
              <cite>— Lucas 1,38</cite>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}