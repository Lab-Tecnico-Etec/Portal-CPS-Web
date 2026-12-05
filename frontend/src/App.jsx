const highlights = [
  { number: "01", title: "Projetos", description: "Conheça criações, pesquisas e soluções desenvolvidas no ensino técnico." },
  { number: "02", title: "Pessoas", description: "Descubra trajetórias e competências por meio de trabalhos autorizados." },
  { number: "03", title: "Iniciativas", description: "Acompanhe ideias, eventos e experiências de inovação." },
];

export default function App() {
  return (
    <main className="page-shell">
      <nav className="topbar" aria-label="Navegação principal">
        <a className="brand" href="/" aria-label="Portal CPS início">
          <span className="brand-mark">P</span>
          <span>PORTAL<span className="brand-muted"> CPS</span></span>
        </a>
        <span className="prototype-label">Protótipo acadêmico independente</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">CONHECIMENTO • CRIAÇÃO • CONEXÃO</p>
        <h1>Ideias que saem da sala de aula e ganham o mundo.</h1>
        <p className="hero-copy">
          Uma vitrine experimental para descobrir projetos, portfólios e iniciativas
          criadas no universo do ensino técnico.
        </p>
        <a className="primary-link" href="#destaques">Explorar a proposta <span aria-hidden="true">↗</span></a>
      </section>

      <section className="highlights" id="destaques" aria-labelledby="highlights-title">
        <div className="section-heading">
          <p className="eyebrow">UM ECOSSISTEMA DE POSSIBILIDADES</p>
          <h2 id="highlights-title">O que você pode encontrar</h2>
        </div>
        <div className="card-grid">
          {highlights.map((item) => (
            <article className="feature-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <footer>Projeto acadêmico independente. Não é um serviço oficial do Centro Paula Souza.</footer>
    </main>
  );
}
