import {useState} from "react";
import {Link} from "react-router-dom";

const featuredCourses=[
 {name:"Mecatrônica",description:"Tecnologia, automação e inovação para transformar o futuro.",image:"cps-photo-robot",label:"Projeto de robótica"},
 {name:"Informática",description:"Desenvolva soluções digitais e construa o amanhã.",image:"cps-photo-informatica",label:"Estudante em ambiente de informática"},
 {name:"Mecânica",description:"Precisão, tecnologia e prática para a indústria.",image:"cps-photo-mecanica",label:"Estudantes em laboratório técnico"},
 {name:"Desenvolvimento de Sistemas",description:"Criação de aplicações e soluções digitais.",image:"cps-photo-informatica",label:"Ambiente de informática"},
 {name:"Administração",description:"Planejamento, organização e gestão de negócios.",image:"cps-photo-admin",label:"Ambiente de administração"},
];
export default function HomePage(){
  const [courseStart,setCourseStart]=useState(0);
  const visibleCourses=[0,1,2].map(offset=>featuredCourses[(courseStart+offset)%featuredCourses.length]);
  return <section className="cps-home">
    <div className="cps-home-courses">
      <div className="cps-home-title"><h1>Cursos</h1><p>Encontre o curso ideal para o seu futuro.</p></div>
      <button className="cps-course-arrow cps-course-arrow-prev" type="button" onClick={()=>setCourseStart(index=>(index-1+featuredCourses.length)%featuredCourses.length)} aria-label="Cursos anteriores">←</button>
      <div className="cps-home-course-track" aria-live="polite">
        {visibleCourses.map(course=><article key={course.name}><div className={`cps-course-photo ${course.image}`} role="img" aria-label={course.label}></div><small>TÉCNICO EM</small><h2>{course.name}</h2><p>{course.description}</p></article>)}
      </div>
      <button className="cps-course-arrow cps-course-arrow-next" type="button" onClick={()=>setCourseStart(index=>(index+1)%featuredCourses.length)} aria-label="Próximos cursos">→</button>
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
        <article><div className="cps-course-photo cps-photo-informatica"></div><small>Técnico em</small><h3>Desenvolvimento de Sistemas</h3><Link to="/cursos">Saiba mais →</Link></article>
        <article><div className="cps-course-photo cps-photo-admin"></div><small>Técnico em</small><h3>Administração</h3><Link to="/cursos">Saiba mais →</Link></article>
      </div>
    </section>
    <Link className="cps-mobile-next-event" to="/eventos"><small>AGENDA · EVENTOS EM ATUALIZAÇÃO</small><strong>Feira de Tecnologia e Carreiras</strong><span>Ver agenda →</span></Link>
  </section>;
}
