import { useEffect, useRef, useState } from 'react';
import './Contato.css';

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

const unidades = [
  {
    estado: 'Paraná',
    icon: '🏛️',
    locais: [
      {
        nome: 'Convento da Anunciação',
        end: 'Rua João Henrique Van Wilpe, 570 — Jardim Carvalho, Ponta Grossa/PR — CEP 84016-689',
        tel: ['(42) 3238-8362', '(42) 99932-7181'],
        email: 'anunciacao@br10.com.br',
      },
      {
        nome: 'Escola Santa Teresinha',
        end: 'Rua Nilo Peçanha, 312 — Ponta Grossa/PR — CEP 84040-040',
        tel: ['(42) 3224-0928', '(42) 98427-0790'],
        email: 'est@onda.com.br',
      },
    ],
  },
  {
    estado: 'Pará',
    icon: '🌿',
    locais: [
      {
        nome: 'Colégio Nossa Senhora da Anunciação',
        end: 'BR-316, Km 08, nº 410 — Ananindeua/PA — CEP 67010-000',
        tel: ['(91) 3225-0470', '(91) 98368-3068'],
        email: null,
      },
      {
        nome: 'Servas da Anunciação — Peixe-Boi',
        end: 'Travessa Tiradentes, nº 04 — Peixe-Boi/PA — CEP 68734-000',
        tel: ['(91) 3821-1124', '(91) 98531-3244'],
        email: null,
      },
    ],
  },
  {
    estado: 'São Paulo',
    icon: '🏙️',
    locais: [
      {
        nome: 'Instituto da Anunciação',
        end: 'Rua Conselheiro Olegário, 54 — Vila Anastácio, São Paulo/SP — CEP 05023-040',
        tel: ['(11) 3647-8473', '(11) 99650-1552'],
        email: null,
      },
    ],
  },
];

export default function Contato() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '', tipo: 'conhecer' });
  const [tab, setTab] = useState(0);
  const r1 = useReveal(0);
  const r2 = useReveal(150);
  const r3 = useReveal(250);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); setSent(true); };

  return (
    <section id="contato" className="contato">
      <div className="contato-inner">

        {/* Coluna esquerda — info + unidades */}
        <div className="contato-left animate" ref={r1}>
          <span className="section-tag">Fale Conosco</span>
          <h2>Vamos<br /><em>Conversar?</em></h2>
          <div className="divider" />
          <p>
            Estamos presentes em três estados do Brasil e em outros dois países.
            Entre em contato com a unidade mais próxima ou use o formulário ao lado.
          </p>

          {/* Tabs de estados */}
          <div className="contato-tabs">
            {unidades.map((u, i) => (
              <button
                key={u.estado}
                className={`contato-tab ${tab === i ? 'active' : ''}`}
                onClick={() => setTab(i)}
              >
                {u.icon} {u.estado}
              </button>
            ))}
          </div>

          <div className="contato-unidades">
            {unidades[tab].locais.map((l) => (
              <div className="contato-unidade" key={l.nome}>
                <strong className="unidade-nome">{l.nome}</strong>
                <p className="unidade-end">📍 {l.end}</p>
                <p className="unidade-tel">📞 {l.tel.join(' · ')}</p>
                {l.email && <p className="unidade-email">✉️ {l.email}</p>}
              </div>
            ))}
          </div>

          <div className="contato-global animate" ref={r3}>
            <span className="contato-global-label">Presença Internacional</span>
            <div className="global-items">
              <span>🇭🇺 Hungria — Casa da Anunciação, Budapeste</span>
              <span>🇲🇿 Moçambique — Missão em Pemba</span>
            </div>
          </div>
        </div>

        {/* Formulário */}
        <div className="contato-form-wrap animate" ref={r2}>
          {sent ? (
            <div className="form-success">
              <div className="success-icon">✦</div>
              <h3>Mensagem Enviada!</h3>
              <p>Obrigado pelo contato. Retornaremos em breve com muito carinho.</p>
              <button onClick={() => setSent(false)} className="btn-outline-dark">Enviar outra</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contato-form">
              <div className="form-group">
                <label htmlFor="nome">Seu nome</label>
                <input id="nome" name="nome" type="text" placeholder="Como podemos te chamar?" required value={form.nome} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" placeholder="seu@email.com" required value={form.email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="tipo">Motivo do contato</label>
                <select id="tipo" name="tipo" value={form.tipo} onChange={handleChange}>
                  <option value="conhecer">Quero conhecer a congregação</option>
                  <option value="voluntariar">Tenho interesse em me voluntariar</option>
                  <option value="doacao">Gostaria de fazer uma doação</option>
                  <option value="vocacao">Estou discernindo uma vocação</option>
                  <option value="projeto">Falar sobre o projeto digital</option>
                  <option value="outro">Outro assunto</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="mensagem">Mensagem</label>
                <textarea id="mensagem" name="mensagem" rows={4} placeholder="Escreva sua mensagem..." required value={form.mensagem} onChange={handleChange} />
              </div>
              <button type="submit" className="form-submit">
                Enviar Mensagem <span>→</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
