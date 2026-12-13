import {Link} from "react-router-dom";

const services=[
 ["Inscrições abertas","Inscrição no Vestibulinho","▤"],
 ["Calendário do Vestibulinho","Programação e calendário","▦"],
 ["Manual do candidato","Manual do candidato","▧"],
 ["Provas e gabaritos","Provas e gabaritos","▤"],
 ["Perguntas frequentes","Dúvidas frequentes","?"],
 ["Fale Conosco!","Fale Conosco","♧"],
 ["Sobre a ETEC Itaquera","Sobre a unidade","▥"],
 ["Unidades e Cursos","Unidades e cursos","◇"],
];
export default function QuickAccessPage(){
 return <section className="cps-quick-page">
  <aside className="cps-quick-sidebar">
   <Link to="/">⌂　home</Link><Link className="active" to="/acesso-rapido">♧　VESTIBULINHO</Link><Link to="/eventos">▦　Calendário</Link>
  </aside>
  <div className="cps-quick-content">
   <h1>Acesso rápido</h1><p>Tudo o que você precisa, em um só clique.</p>
   <div className="cps-quick-grid">{services.map(([title,alt,icon],i)=><Link to={i===1?"/eventos":i===7?"/cursos":"/acesso-rapido"} key={title}><span>{icon}</span><strong>{title}</strong></Link>)}</div>
  </div>
  <div className="cps-quick-mobile-intro"><h1>Acesso rápido</h1><i></i><p>Tudo o que você precisa, em um só clique.</p></div>
  <div className="cps-quick-mobile-banner"><div><strong>Inscrições abertas</strong><small>Garanta sua vaga.</small></div><Link to="/acesso-rapido">Inscrever-se</Link></div>
  <div className="cps-quick-mobile-grid">{services.map(([title,alt,icon],i)=><Link to={i===1?"/eventos":i===7?"/cursos":"/acesso-rapido"} key={title}><span>{icon}</span><strong>{alt}</strong></Link>)}</div>
 </section>;
}
