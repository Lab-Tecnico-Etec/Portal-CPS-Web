import { useState } from "react";

const courses = [
  ["01","Desenvolvimento de Sistemas","Ensino Médio com Habilitação Profissional de Técnico em Informática","Informática","https://images.unsplash.com/photo-1518770660439-4636190af475?w=900"],
  ["02","Mecânica","Ensino Médio com Habilitação Profissional de Técnico em Mecânica","Indústria","https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900"],
  ["03","Eletrotécnica","Ensino Médio com Habilitação Profissional de Técnico em Eletrotécnica","Indústria","https://images.unsplash.com/photo-1473341304170-9718692c9a7e?w=900"],
  ["04","Logística","Ensino Médio com Habilitação Profissional de Técnico em Logística","Gestão","https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900"],
  ["05","Administração","Ensino Médio com Habilitação Profissional de Técnico em Administração","Gestão","https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"],
];
const events = [
  ["24 MAI","Mostra de Robótica","Tecnologia e inovação em ação.","https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900"],
  ["31 MAI","Feira de Profissões","Explore possibilidades de futuro.","https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900"],
  ["07 JUN","Palestra: Carreiras Tech","Tendências e oportunidades no setor.","https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900"],
  ["14 JUN","Workshop de Programação","Mão na massa com projetos reais.","https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"],
  ["21 JUN","Sustentabilidade na Prática","Ideias que transformam o amanhã.","https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900"],
  ["28 JUN","Semana de Tecnologia","Palestras, oficinas e desafios.","https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"],
  ["05 JUL","Semana de Tecnologia","Palestras, oficinas e desafios.","https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"],
  ["12 JUL","Maratona de Inovação","Crie soluções para o mundo real.","https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900"]
];
const quick = [
  ["▤","Inscrições abertas","Garanta sua vaga no processo seletivo."],["▦","Calendário do Vestibulinho","Consulte datas e etapas."],["▱","Manual do candidato","Confira as orientações."],["▧","Provas e gabaritos","Prepare-se para o processo seletivo."],["?","Perguntas frequentes","Encontre respostas rápidas."],["♙","Fale Conosco","Entre em contato com a unidade."],["♧","Sobre a ETEC Itaquera","Conheça a unidade."],["◇","Unidades e Cursos","Explore as opções de formação."]
];
const nav = ["Home","Cursos","Vestibulinho","Eventos","Serviços","Contato"];
function Header({page,setPage,compact=false}) { return <header className="topbar"><button className="logo" onClick={()=>setPage("home")}><b className="cps-mark">CPS</b>{!compact&&<span>ETEC <small>ITAQUERA</small></span>}</button>{compact?<><strong className="mobile-brand">CPS</strong><button className="hamb" onClick={()=>setPage("quick")}>☰</button></>:<><nav>{nav.map(n=><button key={n} className={page===n.toLowerCase()?"active":""} onClick={()=>setPage(n.toLowerCase())}>{n}</button>)}</nav></>}</header> }
function BottomNav({page,setPage}) {return <nav className="bottom-nav">{[["home","⌂","Home"],["cursos","▤","Cursos"],["eventos","▦","Eventos"],["conta","◉","Conta"]].map(([p,i,l])=><button key={p} className={page===p?"active":""} onClick={()=>setPage(p)}><b>{i}</b><small>{l}</small></button>)}</nav>}
function App(){
 const [page,setPage]=useState("home"),[search,setSearch]=useState(""),[showPass,setShowPass]=useState(false),[menu,setMenu]=useState(false);
 const [area,setArea]=useState("Todos");
 const filtered=courses.filter(c=>(c[1]+" "+c[3]).toLowerCase().includes(search.toLowerCase())&&(area==="Todos"||c[3]===area));
 const go=p=>{setPage(p);setMenu(false);window.scrollTo(0,0)};
 return <div className="app"><div className="desktop-only"><Header page={page} setPage={go}/></div><div className="mobile-only"><Header page={page} setPage={go} compact/></div>
 {page==="home"&&<main className="home-layout">
  <section className="home-courses"><div className="section-title"><div><h1>Cursos</h1><p>Encontre o curso ideal para o seu futuro.</p></div></div><div className="course-carousel"><button className="carousel-arrow" onClick={()=>document.querySelector(".home-course-track")?.scrollBy({left:-250,behavior:"smooth"})}>‹</button><div className="home-course-track">{courses.slice(1,3).concat(courses.slice(0,1)).map(c=><button className="home-course" key={c[0]} onClick={()=>go("cursos")}><img src={c[4]} alt=""/><small>TÉCNICO EM</small><b>{c[1]}</b><p>{c[2]}</p></button>)}</div><button className="carousel-arrow" onClick={()=>document.querySelector(".home-course-track")?.scrollBy({left:250,behavior:"smooth"})}>›</button></div><button className="red-button home-enroll" onClick={()=>go("vestibulinho")}>INSCREVER-SE</button></section>
  <aside className="event-highlight"><img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000" alt="Estudantes em evento de inovação"/><span className="event-date-label">24/06 · Terça-feira</span><h2>Conheça o desafio<br/>de Inovação Global</h2><small>EVENTO</small><h3>INOVA ETEC 2026</h3><p>Inovação que conecta ideias e futuro.</p><button onClick={()=>go("eventos")}>ACESSAR</button></aside>
 </main>}
 {page==="conta"&&<main className="login-layout"><div className="login-panel"><form onSubmit={e=>{e.preventDefault();alert("Demonstração: autenticação ainda não conectada.");}}><h1>Entre na sua conta</h1><p>Informe seus dados para continuar.</p><label>Usuário<input placeholder="Digite seu usuário" required/></label><label>Senha<div className="password"><input type={showPass?"text":"password"} placeholder="Digite sua senha" required/><button type="button" onClick={()=>setShowPass(!showPass)}>{showPass?"Ocultar":"Mostrar"}</button></div></label><button className="forgot" type="button">Esqueceu a senha?</button><button className="red-button login-submit">LOGAR</button><div className="register">Ainda não tem uma conta? <button type="button">Cadastre-se</button></div></form></div><div className="login-photo" role="img" aria-label="Auditório com estudantes"/></main>}
 {page==="quick"&&<main className="quick-page"><aside className="side-menu"><b>⌂　home</b><b className="selected">▣　VESTIBULINHO</b><b>▦　Calendário</b></aside><section className="quick-content"><h1>Acesso rápido</h1><p>Tudo o que você precisa, em um só clique.</p><div className="quick-grid">{quick.map(([i,t,d])=><button key={t} className="quick-tile" onClick={()=>go("vestibulinho")}><b>{i}</b><strong>{t}</strong></button>)}</div></section></main>}
 {page==="cursos"&&<main className="courses-page"><h1>Buscar cursos</h1><p>Encontre o curso técnico ideal para o seu futuro.</p><div className="search-row"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="⌕　Digite o nome do curso ou área"/><button onClick={()=>setSearch(search)}>Buscar</button></div><div className="filters">{["Todos","Administração","Informática","Indústria","Gestão"].map(a=><button className={area===a?"chosen":""} key={a} onClick={()=>setArea(a)}>{a}</button>)}</div><div className="course-list">{filtered.map(c=><button key={c[0]} className="course-line"><b className={c[0]==="01"?"featured":""}>{c[0]}</b><span><strong>{c[1]}</strong><small>{c[2]}</small></span><i>›</i></button>)}</div></main>}
 {page==="eventos"&&<main className="events-page"><h1>Próximos eventos</h1><p>Participe, aprenda e conecte-se com o que acontece na ETEC Itaquera.</p><div className="event-grid">{events.map(e=><article className="event-card" key={e[1]}><img src={e[3]} alt=""/><span>{e[0]}</span><div><h2>{e[1]}</h2><p>{e[2]}</p><button>Saiba mais →</button></div></article>)}</div></main>}
 {["vestibulinho","servicos","contato"].includes(page)&&<main className="courses-page"><h1>{page==="vestibulinho"?"Vestibulinho":page==="servicos"?"Serviços":"Contato"}</h1><p>Informações e orientações para a comunidade escolar.</p><div className="quick-grid">{quick.map(([i,t,d])=><button className="quick-tile" key={t} onClick={()=>go("quick")}><b>{i}</b><strong>{t}</strong></button>)}</div><p className="notice">Protótipo acadêmico independente. Conteúdo demonstrativo.</p></main>}
 <div className="mobile-only"><BottomNav page={page} setPage={go}/></div>
 </div>
}
export default App;
