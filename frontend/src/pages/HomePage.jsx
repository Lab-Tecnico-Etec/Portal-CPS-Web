import {Link} from "react-router-dom";

export default function HomePage(){
  return <>
    <section className="hero cps-home-hero">
      <div className="hero-copy">
        <p className="eyebrow light">CENTRO PAULA SOUZA</p>
        <h1>Educação técnica que transforma possibilidades.</h1>
        <p className="hero-description">Conheça cursos, iniciativas e oportunidades da rede de educação profissional do Centro Paula Souza.</p>
        <div className="hero-actions">
          <Link className="button button-light" to="/acesso-rapido">Acesso rápido</Link>
          <Link className="button button-outline" to="/cursos">Ver cursos</Link>
        </div>
      </div>
    </section>
    <section className="section-wrap cps-courses-preview">
      <div className="cps-section-heading">
        <div><p className="eyebrow">FORMAÇÃO</p><h2>Encontre caminhos para o seu futuro.</h2></div>
        <Link to="/cursos">Consultar catálogo →</Link>
      </div>
      <p className="page-lead">Consulte o catálogo para conhecer as formações disponíveis. A oferta, a unidade e o período de inscrição devem ser confirmados nos canais oficiais.</p>
    </section>
    <section className="section-wrap cps-next-event">
      <div><p className="eyebrow">AGENDA</p><h2>Eventos e atividades da rede</h2><p>A agenda será atualizada com informações oficiais, datas confirmadas e links de inscrição.</p><Link to="/eventos">Consultar agenda →</Link></div>
    </section>
    <section className="quick-access section-wrap" id="acesso-rapido">
      <div><p className="eyebrow">ACESSO RÁPIDO</p><h2>Encontre os principais serviços do Portal CPS.</h2></div>
      <div className="quick-links"><Link to="/acesso-rapido">Vestibulinho　→</Link><Link to="/cursos">Cursos　→</Link><Link to="/eventos">Eventos　→</Link><Link to="/conta">Área da Conta　→</Link></div>
    </section>
  </>;
}
