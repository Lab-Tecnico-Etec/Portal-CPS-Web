import {Link} from "react-router-dom";

const featuredCourses=[
  ["Desenvolvimento de Sistemas","Técnico em Informática"],
  ["Administração","Técnico em Administração"],
  ["Eletrotécnica","Técnico em Eletrotécnica"],
  ["Logística","Técnico em Logística"],
  ["Mecânica","Técnico em Mecânica"],
];

export default function HomePage(){
  return <>
    <section className="hero cps-home-hero">
      <div className="hero-copy">
        <p className="eyebrow light">INSCRIÇÕES ABERTAS</p>
        <h1>Seu futuro técnico começa na Etec Itaquera</h1>
        <p className="hero-description">Cursos técnicos gratuitos para transformar seu caminho profissional.</p>
        <div className="hero-actions">
          <Link className="button button-light" to="/acesso-rapido">Inscrever-se</Link>
          <Link className="button button-outline" to="/cursos">Ver cursos</Link>
        </div>
      </div>
    </section>
    <section className="section-wrap cps-courses-preview">
      <div className="cps-section-heading"><div><p className="eyebrow">CURSOS</p><h2>Encontre o curso ideal para o seu futuro.</h2></div><Link to="/cursos">Ver todos →</Link></div>
      <div className="cps-featured-courses">
        {featuredCourses.map(([title,subtitle],index)=><article className="cps-featured-course" key={title}>
          <span className="course-index">{String(index+1).padStart(2,"0")}</span>
          <p>{subtitle}</p><h3>{title}</h3><Link to="/cursos">Saiba mais →</Link>
        </article>)}
      </div>
    </section>
    <section className="section-wrap cps-next-event">
      <div><p className="eyebrow">PRÓXIMO EVENTO</p><h2>Feira de Tecnologia e Carreiras</h2><p>Conheça iniciativas, projetos e oportunidades da comunidade escolar.</p><Link to="/eventos">Ver eventos →</Link></div>
      <div className="cps-event-date"><strong>12</strong><span>NOV</span></div>
    </section>
    <section className="quick-access section-wrap" id="acesso-rapido">
      <div><p className="eyebrow">ACESSO RÁPIDO</p><h2>Tudo o que você precisa, em um só clique.</h2></div>
      <div className="quick-links"><Link to="/acesso-rapido">Vestibulinho　→</Link><Link to="/cursos">Unidades e Cursos　→</Link><Link to="/eventos">Calendário　→</Link><Link to="/conta">Área da Conta　→</Link></div>
    </section>
  </>;
}
