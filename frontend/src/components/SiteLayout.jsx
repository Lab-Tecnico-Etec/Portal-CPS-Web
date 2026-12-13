import {useEffect,useState} from "react";
import {NavLink,Outlet,Link,useLocation} from "react-router-dom";

const links=[["/","Home"],["/cursos","Cursos"],["/acesso-rapido","Vestibulinho"],["/eventos","Eventos"],["/servicos","Serviços"]];
const mobileLinks=[["/","Home","⌂"],["/cursos","Cursos","▦"],["/eventos","Eventos","▣"],["/conta","Conta","●"]];

export default function SiteLayout(){
  const location=useLocation();
  const [menuOpen,setMenuOpen]=useState(false);
  useEffect(()=>{setMenuOpen(false);},[location.pathname]);
  useEffect(()=>{
    if(!menuOpen)return undefined;
    const closeOnEscape=event=>{if(event.key==="Escape")setMenuOpen(false);};
    document.addEventListener("keydown",closeOnEscape);
    return ()=>document.removeEventListener("keydown",closeOnEscape);
  },[menuOpen]);
  const quick=location.pathname==="/acesso-rapido"||location.pathname==="/servicos";
  const auth=location.pathname==="/conta";
  return <>
{!auth&&<header className={`site-header cps-header ${quick?"cps-header-quick":""}`}>
      <Link className="cps-brand" to="/" aria-label="Centro Paula Souza">
        <img src="https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2022/09/logo-cps-2022.svg" alt="Centro Paula Souza"/>
        {quick&&<span><strong>ETEC</strong><small>ITAQUERA</small></span>}
      </Link>
      {quick&&<strong className="quick-header-title">Acesso rápido</strong>}
      <nav className="main-nav cps-desktop-nav" aria-label="Navegação principal">
        {links.map(([to,label])=><NavLink key={to} to={to} end={to==="/"}>{label}</NavLink>)}
        <a href="#contato">Contato</a>
      </nav>
      <button className="cps-menu-button" type="button" aria-label={menuOpen?"Fechar menu":"Abrir menu"} aria-expanded={menuOpen} aria-controls="cps-mobile-menu" onClick={()=>setMenuOpen(open=>!open)}><span></span><span></span><span></span></button>
    </header>}
    {!auth&&menuOpen&&<nav id="cps-mobile-menu" className="cps-mobile-menu" aria-label="Menu principal">{[["/","Home"],["/cursos","Cursos"],["/acesso-rapido","Vestibulinho"],["/eventos","Eventos"],["/servicos","Serviços"],["/conta","Conta"]].map(([to,label])=><Link key={to} to={to} onClick={()=>setMenuOpen(false)}>{label}</Link>)}</nav>}
    <main className={quick?"cps-main-quick":""}><Outlet/></main>
    {!auth&&<nav className="cps-mobile-nav" aria-label="Navegação inferior">
      {mobileLinks.map(([to,label,icon])=><NavLink key={to} to={to} end={to==="/"}><span aria-hidden="true">{icon}</span><small>{label}</small></NavLink>)}
    </nav>}
    {!auth&&<footer className="site-footer cps-footer" id="contato">
      <strong>Centro Paula Souza · Etec Itaquera</strong>
      <p>Centro Paula Souza</p>
    </footer>}
  </>;
}
