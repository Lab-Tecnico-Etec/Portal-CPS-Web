import {useState} from "react";\nimport {Link} from "react-router-dom";

const events=[
 ["24 MAI","Mostra de Robótica","Tecnologia e inovação em ação.","robot"],
 ["31 MAI","Feira de Profissões","Explore possibilidades de futuro.","fair"],
 ["07 JUN","Palestra: Carreiras Tech","Tendências e oportunidades no setor.","talk"],
 ["14 JUN","Workshop de Programação","Mão na massa com projetos reais.","code"],
 ["21 JUN","Sustentabilidade na Prática","Ideias que transformam o amanhã.","sustain"],
 ["28 JUN","Encontro com Egressos","Histórias que inspiram trajetórias.","alumni"],
 ["05 JUL","Semana de Tecnologia","Palestras, oficinas e desafios.","week"],
 ["12 JUL","Maratona de Inovação","Crie soluções para o mundo real.","innovation"],
];
export default function EventsPage(){
 return <section className="cps-events-page">
  <div className="cps-events-heading"><h1>Próximos eventos</h1><p>Participe, aprenda e conecte-se com o que acontece na ETEC Itaquera.</p></div>
  <div className="cps-events-grid">{events.map(([date,title,description,image])=><article key={title}>
   <div className={`cps-event-image cps-event-${image}`}></div><div className="cps-event-copy"><span>{date}</span><h2>{title}</h2><p>{description}</p><Link to="/eventos">Saiba mais</Link></div>
  </article>)}</div>
  <div className="cps-events-mobile-list">{events.slice(0,showAll?events.length:4).map(([date,title,description,image])=><article key={title}><div className={`cps-event-image cps-event-${image}`}></div><div><span>{date}</span><h2>{title}</h2><p>{description}</p><Link to="/eventos">Saiba mais →</Link></div></article>)}</div>
  <p className="cps-demo-note">As datas e atividades exibidas são conteúdo demonstrativo do protótipo, não uma agenda oficial confirmada.</p>
  <button className="cps-events-all" type="button" aria-expanded={showAll} onClick={()=>setShowAll(value=>!value)}>{showAll?"Ver menos":"Ver todos os eventos"}</button>
 </section>;
}
