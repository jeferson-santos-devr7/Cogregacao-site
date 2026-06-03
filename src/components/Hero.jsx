import "./Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      {/* Container da imagem de fundo integrado corretamente */}
      <div className="hero-bg-wrap">
        <img src="/assets/ceia.jpeg" alt="" className="hero-bg-img" aria-hidden="true" />
        <div className="hero-bg-overlay" />
      </div>

      {/* Conteúdo centralizado e protegido por cima da imagem */}
      <div className="hero-content">
        <span className="section-tag-hero">Congregação Religiosa</span>
        <h1 className="hero-title">
          Irmãs Servas de<br />
          <span className="hero-title-italic">Nossa Senhora</span><br />
          da Anunciação
        </h1>
        <div className="divider center" />
        <p className="hero-quote">
          "Eis aqui a Serva do Senhor,<br />
          faça-se em mim segundo a Vossa Palavra."
        </p>
        <span className="hero-reference">LUCAS 1,38</span>

        <div className="hero-buttons">
          <a href="#sobre" className="btn-primary">Conheça Nossa Missão</a>
          <a href="#contato" className="btn-secondary">Entre em Contato</a>
        </div>
      </div>
      
      {/* Selo flutuante ajustado */}
      <div className="hero-badge">
        <span className="badge-star">✦</span>
        <span className="badge-text">DESDE</span>
        <span className="badge-year">1920</span>
      </div>
    </section>
  );
}