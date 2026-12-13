import {Link} from "react-router-dom";

const desktopServices=[
 ["Inscrições abertas","▤","/acesso-rapido/inscricoes-abertas"],
 ["Calendário do Vestibulinho","▦","/eventos"],
 ["Manual do candidato","▧","/acesso-rapido/manual-do-candidato"],
 ["Provas e gabaritos","▤","/acesso-rapido/provas-e-gabaritos"],
 ["Perguntas frequentes","?","/acesso-rapido/perguntas-frequentes"],
 ["Fale Conosco!","♧","/acesso-rapido/fale-conosco"],
 ["Sobre a ETEC Itaquera","▥","/acesso-rapido/sobre-a-etec-itaquera"],
 ["Unidades e Cursos","◇","/cursos"],
];
const mobileServices=[
 ["Iniciar Inscrição","✎","/acesso-rapido/iniciar-inscricao"],
 ["Área do Candidato","♟","/acesso-rapido/area-do-candidato"],
 ["Dúvidas Frequentes","▤","/acesso-rapido/duvidas-frequentes"],
 ["2ª Via do Boleto","▧","/acesso-rapido/segunda-via-do-boleto"],
 ["Programação e Calendário","▦","/eventos"],
 ["Provas e Gabaritos","▤","/acesso-rapido/provas-e-gabaritos"],
 ["Unidades e Cursos","◇","/cursos"],
 ["Manual do Candidato","▣","/acesso-rapido/manual-do-candidato"],
];
function ServiceCard({item}){const [title,icon,to]=item;return <Link to={to}><span>{icon}</span><strong>{title}</strong></Link>;}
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
  <div className="cps-quick-mobile-banner"><div><strong>Inscrições abertas</strong><small>Garanta sua vaga.</small></div><Link to="/acesso-rapido/inscricoes-abertas">Inscrever-se</Link></div>
  <div className="cps-quick-mobile-grid">{mobileServices.map(item=><ServiceCard key={item[0]} item={item}/>)}</div>
 </section>;
}
