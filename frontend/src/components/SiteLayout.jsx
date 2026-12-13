import {NavLink,Outlet,Link} from "react-router-dom";

const links=[["/","Home"],["/cursos","Cursos"],["/acesso-rapido","Vestibulinho"],["/eventos","Eventos"],["/servicos","Serviços"],["/conta","Conta"]];

export default function SiteLayout(){
  return <>
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Centro Paula Souza, início"><strong>CPS</strong></Link>
      <nav className="main-nav" aria-label="Navegação principal">
        {links.map(([to,label])=><NavLink key={to} to={to} end={to==="/"}>{label}</NavLink>)}
        <a href="#contato">Contato</a>
      </nav>
      <Link className="header-action" to="/acesso-rapido">Inscrever-se</Link>
    </header>
    <main><Outlet/></main>
    <footer className="site-footer" id="contato">
      <strong>Centro Paula Souza · Etec Itaquera</strong>
      <p>Educação, tecnologia e oportunidades.</p>
      <small>Portal em desenvolvimento.</small>
    </footer>
  </>;
}
