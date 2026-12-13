import {NavLink,Outlet,Link} from "react-router-dom";

const links=[["/","Home"],["/cursos","Cursos"],["/eventos","Eventos"],["/servicos","Serviços"],["/conta","Conta"]];

export default function SiteLayout(){
  return <>
    <header className="site-header">
      <Link className="brand" to="/" aria-label="CPS, início"><strong>CPS</strong></Link>
      <nav className="main-nav" aria-label="Navegação principal">
        {links.map(([to,label])=><NavLink key={to} to={to} end={to==="/"}>{label}</NavLink>)}
      </nav>
      <Link className="header-action" to="/conta">Entrar / Cadastrar</Link>
    </header>
    <main><Outlet/></main>
    <footer className="site-footer">
      <strong>CENTRO PAULA SOUZA · ETEC ITAQUERA</strong>
      <p>Educação, tecnologia e oportunidades.</p>
    </footer>
  </>;
}
