import {Link} from "react-router-dom";

const courses=[
  {name:"Mecatrônica",type:"TÉCNICO EM",description:"Tecnologia, automação e inovação para transformar o futuro.",image:""},
  {name:"Informática",type:"TÉCNICO EM",description:"Desenvolva soluções digitais e construa o amanhã.",image:""},
  {name:"Mecânica",type:"TÉCNICO EM",description:"Precisão, tecnologia e prática para a indústria.",image:""},
];
export default function HomePage(){
  return <section className="cps-home">
    <div className="cps-home-courses">
      <div className="cps-home-title"><h1>Cursos</h1><p>Encontre o curso ideal para o seu futuro.</p></div>
      <Link className="cps-course-arrow cps-course-arrow-prev" to="/cursos" aria-label="Ver cursos anteriores">←</Link>
      <div className="cps-home-course-track">
        <article><div className="cps-course-photo cps-photo-robot" aria-label="Projeto de robótica"></div><small>TÉCNICO EM</small><h2>Mecatrônica</h2><p>Tecnologia, automação e inovação para transformar o futuro.</p></article>
        <article><div className="cps-course-photo cps-photo-informatica" aria-label="Estudante em ambiente de informática"></div><small>TÉCNICO EM</small><h2>Informática</h2><p>Desenvolva soluções digitais e construa o amanhã.</p></article>
        <article><div className="cps-course-photo cps-photo-mecanica" aria-label="Estudantes em laboratório técnico"></div><small>TÉCNICO EM</small><h2>Mecânica</h2><p>Precisão, tecnologia e prática para a indústria.</p></article>
      </div>
      <Link className="cps-course-arrow cps-course-arrow-next" to="/cursos" aria-label="Ver mais cursos">→</Link>
      <Link className="cps-home-enroll" to="/acesso-rapido">INSCREVER-SE</Link>
    </div>
    <aside className="cps-home-feature">
      <div className="cps-feature-banner"><span>24/06　Terça-feira</span><strong>Conheça o desafio<br/>de Inovação Global</strong></div>
      <small>EVENTO · DESTAQUE DO PROTÓTIPO</small>
      <h2>INOVA ETEC 2026</h2>
      <p>Inovação que conecta ideias, tecnologia e futuro.</p>
      <Link to="/eventos">ACESSAR</Link>
      <p className="cps-demo-note">Conteúdo demonstrativo do protótipo; consulte a agenda oficial.</p>
    </aside>
    <div className="cps-mobile-home-intro">
      <span className="cps-open-label">Inscrições abertas</span>
      <h1>Seu futuro técnico começa na Etec Itaquera</h1>
      <p>Cursos técnicos gratuitos para transformar seu caminho profissional.</p>
      <div><Link to="/acesso-rapido">Inscrever-se</Link><Link to="/cursos">Ver cursos</Link></div><small className="cps-mobile-demo-note">Chamada reproduzida do protótipo; confirme o período de inscrição nos canais oficiais.</small>
    </div>
    <section className="cps-mobile-course-section">
      <div className="cps-mobile-section-title"><h2>Cursos</h2><Link to="/cursos">Ver todos →</Link></div>
      <div className="cps-mobile-course-grid">
        <article><div className="cps-course-photo cps-photo-mecanica"></div><small>Técnico em</small><h3>Desenvolvimento de Sistemas</h3><Link to="/cursos">Saiba mais →</Link></article>
        <article><div className="cps-course-photo cps-photo-admin"></div><small>Técnico em</small><h3>Administração</h3><Link to="/cursos">Saiba mais →</Link></article>
      </div>
    </section>
    <Link className="cps-mobile-next-event" to="/eventos"><small>AGENDA · EVENTOS EM ATUALIZAÇÃO</small><strong>Feira de Tecnologia e Carreiras</strong><span>Ver agenda →</span></Link>
  </section>;
}
