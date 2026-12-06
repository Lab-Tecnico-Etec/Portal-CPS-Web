import { useMemo, useState } from "react";

const courses = [
  { id: "ds", n: "01", area: "Informática", title: "Desenvolvimento de Sistemas", desc: "Desenvolva soluções digitais e construa o amanhã.", tone: "blue", symbol: "</>" },
  { id: "adm", n: "02", area: "Gestão", title: "Administração", desc: "Organize ideias, pessoas e negócios.", tone: "gold", symbol: "↗" },
  { id: "eletro", n: "03", area: "Indústria", title: "Eletrotécnica", desc: "Tecnologia, energia e automação.", tone: "steel", symbol: "ϟ" },
  { id: "log", n: "04", area: "Gestão", title: "Logística", desc: "Conecte processos, pessoas e resultados.", tone: "green", symbol: "⇄" },
  { id: "mec", n: "05", area: "Indústria", title: "Mecânica", desc: "Precisão, tecnologia e prática para a indústria.", tone: "slate", symbol: "⚙" },
];

const events = [
  ["24", "MAI", "Mostra de Robótica", "Tecnologia e inovação em ação.", "Mostra"],
  ["31", "MAI", "Feira de Profissões", "Explore possibilidades de futuro.", "Feira"],
  ["07", "JUN", "Palestra: Carreiras Tech", "Tendências e oportunidades no setor.", "Palestra"],
  ["14", "JUN", "Workshop de Programação", "Mão na massa com projetos reais.", "Workshop"],
  ["21", "JUN", "Sustentabilidade na Prática", "Ideias que transformam o amanhã.", "Oficina"],
  ["28", "JUN", "Semana de Tecnologia", "Palestras, oficinas e desafios.", "Semana"],
];

const quickLinks = [
  ["Inscrições abertas", "Garanta sua vaga no processo seletivo.", "↗"],
  ["Área do Candidato", "Acompanhe sua inscrição.", "→"],
  ["Calendário do Vestibulinho", "Consulte datas e etapas.", "▦"],
  ["Manual do Candidato", "Confira as orientações.", "↓"],
  ["Provas e gabaritos", "Prepare-se para o processo seletivo.", "✓"],
  ["Perguntas frequentes", "Encontre respostas rápidas.", "?"],
];

const desktopNav = [["home","Home"],["vestibulinho","Vestibulinho"],["cursos","Cursos"],["eventos","Eventos"],["servicos","Serviços"],["contato","Contato"]];
const mobileNav = [["home","Home","⌂"],["cursos","Cursos","▤"],["eventos","Eventos","▦"],["conta","Conta","◉"]];

function CourseCard({ course, onOpen }) {
  return <button className="course-card" type="button" onClick={() => onOpen(course)}>
    <span className={`course-art course-art--${course.tone}`} aria-hidden="true"><small>{course.n}</small><b>{course.symbol}</b></span>
    <span className="course-card__body"><small>Técnico em</small><strong>{course.title}</strong><span>Saiba mais <b>→</b></span></span>
  </button>;
}

function PageIntro({ eyebrow, title, copy }) {
  return <div className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{copy}</p></div>;
}

export default function App() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("Todos");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const filteredCourses = useMemo(() => courses.filter((c) =>
    (`${c.title} ${c.area}`.toLowerCase().includes(search.toLowerCase())) &&
    (area === "Todos" || c.area === area)
  ), [search, area]);

  function navigate(next) {
    setPage(next); setSelectedCourse(null); setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function openCourse(course) {
    setSelectedCourse(course); setPage("curso-detalhe");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return <div className="site">
    <div className="utility-bar"><div className="container utility-bar__inner"><span>ETEC ITAQUERA <i /> CENTRO PAULA SOUZA</span><small>Educação pública, gratuita e de qualidade</small></div></div>
    <header className="site-header"><div className="container site-header__inner">
      <button className="brand" onClick={() => navigate("home")} type="button" aria-label="Página inicial"><span className="brand__symbol">E</span><span><b>ETEC</b><small>ITAQUERA</small></span></button>
      <nav className="desktop-nav" aria-label="Navegação principal">{desktopNav.map(([id,label]) => <button key={id} type="button" className={page===id ? "is-active" : ""} onClick={() => navigate(id)}>{label}</button>)}</nav>
      <button className="header-account" type="button" onClick={() => navigate("conta")}>Área do candidato <span>↗</span></button>
    </div></header>

    <main>
      {page === "home" && <>
        <section className="hero"><div className="container hero__inner"><div className="hero__content">
          <span className="eyebrow"><i /> INSCRIÇÕES ABERTAS</span>
          <h1>Seu futuro técnico começa na <em>Etec Itaquera.</em></h1>
          <p>Cursos técnicos gratuitos para transformar seu caminho profissional.</p>
          <div className="hero__actions"><button className="button button--primary" onClick={() => navigate("vestibulinho")} type="button">Inscrever-se <b>↗</b></button><button className="button button--outline" onClick={() => navigate("cursos")} type="button">Ver cursos</button></div>
          <div className="hero__note"><span>✳</span><p>Conhecimento que abre caminhos.<br/><b>O próximo passo começa aqui.</b></p></div>
        </div><div className="hero__visual" aria-label="Composição gráfica de educação e tecnologia"><div className="hero-visual__grid"/><div className="hero-visual__shape hero-visual__shape--one"/><div className="hero-visual__shape hero-visual__shape--two"/><div className="hero-visual__tile hero-visual__tile--top"><small>ETEC ITAQUERA</small><b>Aprender.<br/>Criar.<br/>Transformar.</b></div><div className="hero-visual__tile hero-visual__tile--bottom"><small>SEU FUTURO</small><b>Começa com<br/>uma ideia.</b></div><span className="hero-visual__spark">✳</span></div></div></section>
        <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">ENCONTRE SEU CAMINHO</span><h2>Cursos para transformar<br/>seu futuro.</h2></div><button className="text-link" onClick={() => navigate("cursos")} type="button">Ver todos os cursos →</button></div><div className="course-grid">{courses.slice(0,3).map(c => <CourseCard key={c.id} course={c} onOpen={openCourse}/>)}</div></div></section>
        <section className="event-feature"><div className="container event-feature__inner"><div><span className="eyebrow eyebrow--light">PRÓXIMO EVENTO</span><h2>Inova Etec 2026</h2><p>Inovação que conecta ideias, tecnologia e futuro.</p><button className="button button--light" onClick={() => navigate("eventos")} type="button">Ver eventos <b>→</b></button></div><div className="event-feature__date"><b>24</b><span>JUN</span><small>TERÇA-FEIRA</small></div></div></section>
        <section className="section quick-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">ACESSO RÁPIDO</span><h2>Tudo o que você precisa,<br/>em um só clique.</h2></div></div><div className="quick-grid">{quickLinks.map(([t,d,s],i) => <button className="quick-card" key={t} type="button" onClick={() => navigate(i<2 ? "vestibulinho" : "servicos")}><span className="quick-card__symbol">{s}</span><span><b>{t}</b><small>{d}</small></span><strong>↗</strong></button>)}</div></div></section>
      </>}

      {page === "cursos" && <section className="inner-page container"><PageIntro eyebrow="UNIDADES E CURSOS" title={<>Encontre o curso<br/><em>ideal para você.</em></>} copy="Encontre o curso técnico ideal para o seu futuro e explore novas possibilidades de formação."/><div className="course-search"><label><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Digite o nome do curso ou área" aria-label="Buscar curso ou área"/></label><div className="filter-row">{["Todos","Informática","Gestão","Indústria"].map(v=><button type="button" key={v} className={area===v?"filter-chip is-selected":"filter-chip"} onClick={()=>setArea(v)}>{v}</button>)}</div></div><div className="course-grid course-grid--all">{filteredCourses.map(c=><CourseCard key={c.id} course={c} onOpen={openCourse}/>)}</div>{!filteredCourses.length && <p className="empty-state">Nenhum curso encontrado. Tente outro termo ou categoria.</p>}</section>}

      {page === "curso-detalhe" && selectedCourse && <section className="inner-page container"><button className="back-link" type="button" onClick={()=>navigate("cursos")}>← Voltar para cursos</button><div className="course-detail"><span className={`course-art course-art--large course-art--${selectedCourse.tone}`}><small>{selectedCourse.n}</small><b>{selectedCourse.symbol}</b></span><div><span className="eyebrow">{selectedCourse.area}</span><h1>Técnico em <em>{selectedCourse.title}</em></h1><p>{selectedCourse.desc}</p><p>Consulte disponibilidade, períodos e requisitos de ingresso nos canais oficiais da unidade.</p><button className="button button--primary" type="button" onClick={()=>navigate("vestibulinho")}>Informações de inscrição ↗</button></div></div></section>}

      {page === "eventos" && <section className="inner-page container"><PageIntro eyebrow="AGENDA E COMUNIDADE" title={<>Próximos <em>eventos.</em></>} copy="Participe, aprenda e conecte-se com o que acontece na Etec Itaquera."/><div className="events-list">{events.map(([date,month,title,desc,type])=><article className="event-row" key={title}><div className="event-date"><b>{date}</b><span>{month}</span></div><div><small className="event-type">{type}</small><h2>{title}</h2><p>{desc}</p></div><button className="event-arrow" type="button" aria-label={`Saiba mais sobre ${title}`} onClick={()=>setMessage("Detalhes do evento serão publicados após validação das informações.")}>↗</button></article>)}</div>{message && <p className="inline-message">{message}</p>}</section>}

      {page === "conta" && <section className="account-page"><div className="account-card"><span className="account-mark">E</span><span className="eyebrow">ÁREA DO CANDIDATO</span><h1>Entre na sua <em>conta.</em></h1><p>Informe seus dados para continuar.</p><form onSubmit={e=>{e.preventDefault();setMessage("Demonstração visual: a autenticação ainda não está conectada ao backend.");}}><label>Usuário<input required autoComplete="username" placeholder="Digite seu usuário"/></label><label>Senha<span className="password-field"><input required type={showPassword?"text":"password"} autoComplete="current-password" placeholder="Digite sua senha"/><button type="button" onClick={()=>setShowPassword(!showPassword)}>{showPassword?"Ocultar":"Mostrar"}</button></span></label><button className="forgot-link" type="button" onClick={()=>setMessage("A recuperação de senha será implementada junto da autenticação.")}>Esqueceu a senha?</button><button className="button button--primary account-submit" type="submit">LOGAR <b>→</b></button></form>{message && <p className="inline-message">{message}</p>}<div className="account-register">Ainda não tem uma conta? <button type="button" onClick={()=>setMessage("O cadastro será habilitado em uma próxima etapa.")}>Cadastre-se</button></div><small className="account-footer">Centro Paula Souza · Etec Itaquera</small></div></section>}

      {["vestibulinho","servicos","contato"].includes(page) && <section className="inner-page container"><PageIntro eyebrow={page==="contato"?"FALE CONOSCO":"INFORMAÇÕES AO CANDIDATO"} title={page==="vestibulinho"?<>Vestibulinho <em>Etec.</em></>:page==="servicos"?<>Acesso <em>rápido.</em></>:<>Estamos aqui para <em>ajudar.</em></>} copy={page==="contato"?"Em breve, reuniremos aqui os canais de atendimento da unidade.":"Consulte informações e orientações para acompanhar o processo seletivo."}/><div className="quick-grid">{quickLinks.map(([t,d,s])=><div className="quick-card quick-card--static" key={t}><span className="quick-card__symbol">{s}</span><span><b>{t}</b><small>{d}</small></span></div>)}</div><p className="demo-notice">Conteúdo demonstrativo. Links externos e serviços oficiais serão conectados após validação e autorização.</p></section>}
    </main>

    <footer className="site-footer"><div className="container site-footer__inner"><div className="footer-brand"><span className="brand__symbol">E</span><span><b>ETEC ITAQUERA</b><small>Centro Paula Souza</small></span></div><p>Projeto acadêmico independente para fins de prototipação. Não representa um canal oficial da instituição.</p><button type="button" onClick={()=>navigate("contato")}>Contato ↗</button></div></footer>
    <nav className="mobile-nav" aria-label="Navegação mobile">{mobileNav.map(([id,label,icon])=><button key={id} type="button" className={page===id || (id==="cursos"&&page==="curso-detalhe")?"is-active":""} onClick={()=>navigate(id)}><span>{icon}</span><small>{label}</small></button>)}</nav>
  </div>;
}
