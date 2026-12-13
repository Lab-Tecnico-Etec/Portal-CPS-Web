import {Link} from "react-router-dom";

const desktopServices=[
 ["Inscrições abertas","▤","/acesso-rapido"],
 ["Calendário do Vestibulinho","▦","/eventos"],
 ["Manual do candidato","▧","/acesso-rapido"],
 ["Provas e gabaritos","▤","/acesso-rapido"],
 ["Perguntas frequentes","?","/acesso-rapido"],
 ["Fale Conosco!","♧","#contato"],
 ["Sobre a ETEC Itaquera","▥","/acesso-rapido"],
 ["Unidades e Cursos","◇","/cursos"],
];
const mobileServices=[
 ["Iniciar Inscrição","✎","/acesso-rapido"],
 ["Área do Candidato","♟","/acesso-rapido"],
 ["Dúvidas Frequentes","▤","/acesso-rapido"],
 ["2ª Via do Boleto","▧","/acesso-rapido"],
 ["Programação e Calendário","▦","/eventos"],
 ["Provas e Gabaritos","▤","/acesso-rapido"],
 ["Unidades e Cursos","◇","/cursos"],
 ["Manual do Candidato","▣","/acesso-rapido"],
];
function ServiceCard({item}){const [title,icon,to]=item;return <Link to={to} onClick={to==="#contato"?undefined:undefined}><span>{icon}</span><strong>{title}</strong></Link>;}
export default function QuickAccessPage(){
 return <section className="cps-quick-page">
  <aside className="cps-quick-sidebar">
   <Link to="/">⌂　home</Link><Link className="active" to="/acesso-rapido">♧　VESTIBULINHO</Link><Link to="/eventos">▦　Calendário</Link>
  </aside>
  <div className="cps-quick-content">
   <h1>Acesso rápido</h1><p>Tudo o que você precisa, em um só clique.</p>
   <div className="cps-quick-grid">{desktopServices.map(item=><ServiceCard key={item[0]} item={item}/>)}</div>
  </div>
  <div className="cps-quick-mobile-intro"><h1>Acesso rápido</h1><i></i><p>Tudo o que você precisa, em um só clique.</p></div>
  <div className="cps-quick-mobile-banner"><div><strong>Inscrições abertas</strong><small>Garanta sua vaga.</small></div><Link to="/acesso-rapido">Inscrever-se</Link></div>
  <div className="cps-quick-mobile-grid">{mobileServices.map(item=><ServiceCard key={item[0]} item={item}/>)}</div>
 </section>;
}
