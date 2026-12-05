import { useCallback, useEffect, useMemo, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";
const demoProjects = [
  { slug: "horta-inteligente", title: "Horta inteligente", summary: "Monitoramento experimental de umidade para cultivo escolar.", category: "Tecnologia e sustentabilidade", unit_name: "Unidade demonstrativa", authors: "Equipe fictícia A", description: "Projeto demonstrativo fictício para validar a experiência.", is_demo: true },
  { slug: "mobilidade-acessivel", title: "Mobilidade acessível", summary: "Estudo de protótipo para orientação em espaços públicos.", category: "Design e impacto social", unit_name: "Unidade demonstrativa", authors: "Equipe fictícia B", description: "Estudo demonstrativo; não representa solução homologada.", is_demo: true },
  { slug: "laboratorio-criativo", title: "Laboratório criativo", summary: "Experimentos de fabricação digital e prototipagem.", category: "Computação gráfica", unit_name: "Unidade demonstrativa", authors: "Equipe fictícia C", description: "Conteúdo fictício de demonstração.", is_demo: true },
];
const fallback = {
  projects: demoProjects,
  units: [{ slug: "unidade-demonstrativa", name: "Unidade demonstrativa", city: "São Paulo", description: "Cadastro fictício.", is_demo: true }],
  events: [{ slug: "mostra-projetos-demo", title: "Mostra de projetos (demonstração)", summary: "Exemplo de evento, não é chamada real.", starts_at: "Data a definir", location: "Local demonstrativo", is_demo: true }],
  opportunities: [{ slug: "desafio-inovacao-demo", title: "Desafio de inovação (demonstração)", summary: "Exemplo de oportunidade, não é chamada real.", organization: "Organização demonstrativa", deadline: "Prazo a definir", is_demo: true }],
  courses: [{ slug: "desenvolvimento-sistemas-demo", name: "Desenvolvimento de Sistemas (demonstração)", area: "Tecnologia", modality: "Presencial", level: "Técnico", description: "Registro fictício para demonstração.", is_demo: true }],
};

async function loadCollection(name) {
  try {
    const response = await fetch(`${API}/api/v1/${name}`);
    if (!response.ok) throw new Error("API indisponível");
    return await response.json();
  } catch {
    return fallback[name] || [];
  }
}

function Header() {
  return <header className="topbar">
    <a className="brand" href="/" aria-label="Portal CPS início"><span className="brand-mark">P</span><span>PORTAL<span className="brand-muted"> CPS</span></span></a>
    <nav aria-label="Navegação principal">
      <a href="/showcase">Projetos</a><a href="/descubra">Unidades</a><a href="/eventos">Eventos</a><a href="/oportunidades">Oportunidades</a><a href="/cursos">Cursos</a><a href="/conecta">Conecta</a><a href="/memorial">Memorial</a><a href="/admin">Painel</a>
    </nav>
    <span className="prototype-label">Protótipo acadêmico independente</span>
  </header>;
}

function ProjectCard({ project }) {
  return <article className="feature-card">
    <span className="card-number">{project.category || "PROJETO"}</span>
    <h3>{project.title}</h3><p>{project.summary}</p>
    <p className="meta">{project.unit_name} · {project.authors}</p>
    <a className="text-link" href={`/showcase/${project.slug}`}>Ver projeto <span aria-hidden="true">↗</span></a>
  </article>;
}

function CollectionPage({ title, eyebrow, description, items, type }) {
  const [query, setQuery] = useState("");
  const filtered = items.filter((item) => `${item.title || item.name} ${item.summary || ""} ${item.city || ""} ${item.area || ""} ${item.modality || ""} ${item.description || ""}`.toLowerCase().includes(query.toLowerCase()));
  return <section className="content-section">
    <p className="eyebrow">{eyebrow}</p><h1 className="page-title">{title}</h1><p className="hero-copy">{description}</p>
    <label className="search-label" htmlFor="collection-search">Buscar</label>
    <input id="collection-search" className="search-input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Digite para filtrar..." />
    <div className="card-grid">{filtered.map((item) => type === "projects" ? <ProjectCard key={item.slug} project={item}/> : <article className="feature-card" key={item.slug}>
      <span className="card-number">{item.city || item.starts_at || item.deadline || item.organization || "INFORMAÇÃO"}</span>
      <h3>{item.title || item.name}</h3><p>{item.summary || item.description}</p>
      <p className="meta">{item.location || item.city || item.organization || ""}</p>
      {item.is_demo && <span className="demo-tag">Conteúdo demonstrativo</span>}
    </article>)}</div>
    {filtered.length === 0 && <p>Nenhum resultado encontrado.</p>}
  </section>;
}

function ProjectDetail({ slug, projects }) {
  const [project, setProject] = useState(() => projects.find((item) => item.slug === slug) || null);
  useEffect(() => {
    fetch(`${API}/api/v1/projects/${encodeURIComponent(slug)}`).then((r) => r.ok ? r.json() : null).then((data) => { if (data) setProject(data); }).catch(() => {});
  }, [slug]);
  if (!project) return <section className="content-section"><h1 className="page-title">Projeto não encontrado</h1><a className="text-link" href="/showcase">Voltar ao Showcase</a></section>;
  return <article className="content-section detail">
    <a className="text-link" href="/showcase">← Voltar ao Showcase</a>
    <p className="eyebrow">{project.category}</p><h1 className="page-title">{project.title}</h1>
    <p className="hero-copy">{project.summary}</p><div className="detail-panel"><p>{project.description}</p><dl><dt>Unidade</dt><dd>{project.unit_name}</dd><dt>Autoria</dt><dd>{project.authors}</dd></dl></div>
    {project.is_demo && <p className="notice">Este conteúdo é fictício e serve apenas para demonstrar o funcionamento do protótipo.</p>}
  </article>;
}

function Home({ projects }) {
  return <>
    <section className="hero">
      <p className="eyebrow">CONHECIMENTO • CRIAÇÃO • CONEXÃO</p>
      <h1>Ideias que saem da sala de aula e ganham o mundo.</h1>
      <p className="hero-copy">Uma vitrine experimental para descobrir projetos, portfólios e iniciativas criadas no universo do ensino técnico.</p>
      <a className="primary-link" href="/showcase">Explorar projetos <span aria-hidden="true">↗</span></a>
    </section>
    <section className="highlights"><div className="section-heading"><p className="eyebrow">UM ECOSSISTEMA DE POSSIBILIDADES</p><h2>Descubra o que está sendo criado</h2></div>
      <div className="card-grid">{projects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project}/>)}</div>
      <div className="quick-links"><a href="/descubra">Descobrir unidades →</a><a href="/eventos">Ver eventos →</a><a href="/oportunidades">Explorar oportunidades →</a><a href="/cursos">Descobrir cursos →</a></div>
    </section>
  </>;
}





function PublicSubmissionForm({ kind }) {
  const [message, setMessage] = useState("");
  const [withdrawalToken, setWithdrawalToken] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    setBusy(true);
    try {
      const response = await fetch(API + "/api/v1/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          title: form.get("title"),
          summary: form.get("summary"),
          submitter_name: form.get("submitter_name"),
          contact_email: form.get("contact_email"),
          consent: form.get("consent") === "on",
          consent_scope: form.get("consent_scope") || "",
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Não foi possível enviar.");
      setWithdrawalToken(data.withdrawal_token);
      setMessage("Recebemos sua proposta. Ela ficará privada até a moderação.");
      element.reset();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function withdraw(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    setBusy(true);
    try {
      const response = await fetch(API + "/api/v1/submissions/withdraw/" + encodeURIComponent(form.get("withdrawal_token")), { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Não foi possível retirar.");
      setMessage("A submissão foi retirada e os dados identificáveis foram removidos.");
      setWithdrawalToken("");
      element.reset();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <div className="submission-panel">
    <h2>{kind === "memorial" ? "Propor registro para o Memorial" : "Enviar proposta para moderação"}</h2>
    <p>O envio não publica conteúdo automaticamente. A equipe editorial analisará a proposta.</p>
    <form className="admin-form" onSubmit={submit}>
      <label>Título<input name="title" required minLength="4" maxLength="180" /></label>
      <label>Descrição<textarea name="summary" required minLength="20" maxLength="5000" /></label>
      <label>Seu nome<input name="submitter_name" required minLength="2" maxLength="160" /></label>
      <label>E-mail para contato<input name="contact_email" required type="email" /></label>
      {kind === "memorial" && <label>Escopo do consentimento<textarea name="consent_scope" required minLength="12" placeholder="Explique quais nomes, imagens, relatos ou contribuições você autoriza analisar." /></label>}
      <label className="consent-label"><input name="consent" type="checkbox" required /> Autorizo o tratamento dos dados enviados para análise desta proposta e li as orientações de privacidade.</label>
      <button disabled={busy} type="submit">Enviar para moderação</button>
    </form>
    {message && <p className="admin-notice" role="status">{message}</p>}
    {withdrawalToken && <div className="withdrawal-token"><strong>Token de retirada — guarde em local seguro:</strong><code>{withdrawalToken}</code><p>Ele é exibido uma única vez e permite solicitar a retirada da submissão.</p></div>}
    <form className="withdraw-form" onSubmit={withdraw}>
      <label>Solicitar retirada com token<input name="withdrawal_token" required /></label>
      <button disabled={busy} className="secondary-button" type="submit">Retirar minha submissão</button>
    </form>
  </div>;
}

function AdminPanel() {
  const [token, setToken] = useState(() => sessionStorage.getItem("portal-editor-token") || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [collection, setCollection] = useState("projects");
  const [records, setRecords] = useState([]);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const api = useCallback(async (path, options = {}) => {
    const response = await fetch(API + path, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
        ...(options.headers || {}),
      },
    });
    if (response.status === 401) {
      sessionStorage.removeItem("portal-editor-token");
      setToken("");
      throw new Error("Sessão expirada. Entre novamente.");
    }
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.detail || "Não foi possível concluir a operação.");
    }
    return response.status === 204 ? null : response.json();
  }, [token]);

  const listPath = collection === "projects"
    ? "/api/v1/editorial/projects"
    : collection === "submissions"
      ? "/api/v1/editorial/submissions"
      : "/api/v1/editorial/collections/" + collection;

  const loadRecords = useCallback(async () => {
    try {
      const data = await api(listPath);
      setRecords(data);
      setNotice("");
    } catch (error) {
      setNotice(error.message);
    }
  }, [api, listPath]);

  useEffect(() => {
    if (token) loadRecords();
  }, [token, loadRecords]);

  async function login(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const response = await fetch(API + "/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Falha no login.");
      sessionStorage.setItem("portal-editor-token", data.access_token);
      setToken(data.access_token);
      setPassword("");
      setNotice("");
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function createRecord(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const common = {
      slug: form.get("slug"),
      description: form.get("description") || "",
      is_demo: true,
    };
    let payload = common;
    let endpoint = "/api/v1/editorial/collections/" + collection;
    if (collection === "projects") {
      endpoint = "/api/v1/editorial/projects";
      payload = {
        ...common,
        title: form.get("title"),
        summary: form.get("summary"),
        category: form.get("category") || "Projeto",
        unit_name: form.get("unit_name") || "Unidade demonstrativa",
        authors: form.get("authors") || "Autoria a confirmar",
      };
    } else if (collection === "units") {
      payload = { ...common, name: form.get("name"), city: form.get("city") || "" };
    } else if (collection === "courses") {
      payload = { ...common, name: form.get("name"), area: form.get("area") || "", modality: form.get("modality") || "", level: form.get("level") || "", unit_id: form.get("unit_id") ? Number(form.get("unit_id")) : null };
    } else if (collection === "events") {
      payload = { ...common, title: form.get("title"), summary: form.get("summary"), starts_at: form.get("starts_at") || "", location: form.get("location") || "A definir" };
    } else {
      payload = { ...common, title: form.get("title"), summary: form.get("summary"), organization: form.get("organization") || "Organização demonstrativa", deadline: form.get("deadline") || "" };
    }
    setBusy(true);
    try {
      await api(endpoint, { method: "POST", body: JSON.stringify(payload) });
      formElement.reset();
      setNotice("Conteúdo criado como rascunho.");
      await loadRecords();
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function transition(id, action) {
    setBusy(true);
    try {
      const base = collection === "projects"
        ? "/api/v1/editorial/projects/"
        : collection === "submissions"
          ? "/api/v1/editorial/submissions/"
          : "/api/v1/editorial/collections/" + collection + "/";
      const endpoint = base + id + "/" + action + (collection === "submissions" && action === "reject" ? "?reason=Não aprovado na revisão editorial." : "");
      await api(endpoint, { method: "POST" });
      setNotice(action === "publish" ? "Conteúdo publicado." : "Conteúdo enviado para revisão.");
      await loadRecords();
    } catch (error) {
      setNotice(error.message);
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    sessionStorage.removeItem("portal-editor-token");
    setToken("");
    setRecords([]);
  }

  if (!token) return <section className="content-section admin-section">
    <p className="eyebrow">ÁREA RESTRITA</p>
    <h1 className="page-title">Painel editorial</h1>
    <p className="hero-copy">Entre com uma conta editorial autorizada. Não há credenciais padrão no protótipo.</p>
    <form className="admin-form login-form" onSubmit={login}>
      <label>E-mail<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
      <label>Senha<input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
      <button disabled={busy} type="submit">{busy ? "Entrando..." : "Entrar"}</button>
    </form>
    {notice && <p className="admin-notice" role="status">{notice}</p>}
  </section>;

  return <section className="content-section admin-section">
    <div className="admin-heading">
      <div><p className="eyebrow">GESTÃO DE CONTEÚDO</p><h1 className="page-title">Painel editorial</h1></div>
      <button className="secondary-button" onClick={logout}>Sair</button>
    </div>
    <p className="hero-copy">Cadastros começam como rascunhos. A publicação exige revisão por usuário autorizado.</p>
    <label className="collection-picker">Tipo de conteúdo
      <select value={collection} onChange={(event) => setCollection(event.target.value)}>
        <option value="projects">Projetos</option>
        <option value="units">Unidades</option>
        <option value="courses">Cursos</option>
        <option value="events">Eventos</option>
        <option value="opportunities">Oportunidades</option>
        <option value="submissions">Submissões</option>
      </select>
    </label>
    {collection !== "submissions" && <form className="admin-form" onSubmit={createRecord}>
      <h2>Novo conteúdo</h2>
      <label>Slug<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" minLength="3" /></label>
      {(collection === "units" || collection === "courses") ? <>
        <label>{collection === "units" ? "Nome da unidade" : "Nome do curso"}<input name="name" required minLength="3" /></label>
        {collection === "units" ? <label>Cidade<input name="city" /></label> : <><label>Área<input name="area" /></label><label>Modalidade<input name="modality" /></label><label>Nível<input name="level" /></label><label>ID da unidade (opcional)<input name="unit_id" type="number" min="1" /></label></>}
      </> : <>
        <label>Título<input name="title" required minLength="3" /></label>
        <label>Resumo<textarea name="summary" required minLength="10" maxLength="320" /></label>
      </>}
      {collection === "projects" && <>
        <label>Categoria<input name="category" /></label>
        <label>Unidade<input name="unit_name" /></label>
        <label>Autoria<input name="authors" /></label>
      </>}
      {collection === "events" && <>
        <label>Data e horário<input name="starts_at" placeholder="A definir" /></label>
        <label>Local<input name="location" /></label>
      </>}
      {collection === "opportunities" && <>
        <label>Organização<input name="organization" /></label>
        <label>Prazo<input name="deadline" placeholder="A definir" /></label>
      </>}
      <label>Descrição<textarea name="description" /></label>
      <button disabled={busy} type="submit">Salvar como rascunho</button>
    </form>}
    {notice && <p className="admin-notice" role="status">{notice}</p>}
    <h2 className="admin-list-title">Conteúdos e status</h2>
    <div className="admin-records">
      {records.map((record) => <article className="admin-record" key={record.id}>
        <div><strong>{record.title || record.name}</strong><span>{record.slug || ("Submissão #" + record.id)} · {record.status}</span></div>
        <div className="admin-actions">
          {record.status === "draft" && <button disabled={busy} onClick={() => transition(record.id, "submit")}>Enviar para revisão</button>}
          {record.status === "in_review" && <button disabled={busy} onClick={() => transition(record.id, "publish")}>Publicar</button>}
          {collection === "submissions" && record.status === "pending" && <><button disabled={busy} onClick={() => transition(record.id, "approve")}>Aceitar para edição</button><button disabled={busy} onClick={() => transition(record.id, "reject")}>Rejeitar</button></>}
        </div>
      </article>)}
      {records.length === 0 && <p className="meta">Nenhum conteúdo cadastrado nesta categoria.</p>}
    </div>
  </section>;
}

export default function App() {
  const [data, setData] = useState(fallback);
  useEffect(() => {
    Promise.all(["projects", "units", "events", "opportunities", "courses"].map(async (name) => [name, await loadCollection(name)]))
      .then((entries) => setData(Object.fromEntries(entries)));
  }, []);
  const path = window.location.pathname;
  const slug = path.startsWith("/showcase/") ? decodeURIComponent(path.slice("/showcase/".length)) : "";
  const page = useMemo(() => {
    if (slug) return <ProjectDetail slug={slug} projects={data.projects}/>;
    if (path === "/admin") return <AdminPanel/>;
    if (path === "/showcase") return <CollectionPage title="Projetos em destaque" eyebrow="SHOWCASE" description="Conheça experiências e criações demonstrativas do ensino técnico." items={data.projects} type="projects"/>;
    if (path === "/descubra") return <CollectionPage title="Descubra unidades" eyebrow="UNIDADES" description="Uma visão demonstrativa de unidades e seus contextos." items={data.units}/>;
    if (path === "/eventos") return <CollectionPage title="Eventos" eyebrow="AGENDA" description="Exemplos de atividades e encontros para a comunidade." items={data.events}/>;
    if (path === "/cursos") return <CollectionPage title="Cursos" eyebrow="FORMAÇÃO" description="Consulte cursos demonstrativos. Confirme sempre a oferta e as informações nos canais oficiais." items={data.courses}/>;
    if (path === "/oportunidades") return <CollectionPage title="Oportunidades" eyebrow="CONEXÕES" description="Exemplos de chamadas e oportunidades. Confirme sempre a fonte oficial." items={data.opportunities}/>;
    if (path === "/conecta") return <section className="content-section"><p className="eyebrow">COMUNIDADE</p><h1 className="page-title">Conecta</h1><p className="hero-copy">Um espaço para aproximar projetos, pessoas e iniciativas de colaboração.</p><div className="detail-panel"><h2>Como participar</h2><p>Envie uma proposta para análise editorial. Não inclua dados sensíveis ou informações de terceiros sem autorização.</p></div><PublicSubmissionForm kind="connect"/></section>;
    if (path === "/memorial") return <section className="content-section"><p className="eyebrow">MEMÓRIA E TRAJETÓRIA</p><h1 className="page-title">Memorial</h1><p className="hero-copy">Um registro curado de contribuições, projetos e histórias que marcaram a comunidade.</p><div className="detail-panel"><h2>Critérios de publicação</h2><ul><li>Consentimento e autorização para uso de nomes, imagens e depoimentos.</li><li>Contexto verificável e créditos corretos.</li><li>Direito de correção, resposta e solicitação de retirada.</li><li>Valorização de contribuições, sem transformar pessoas em ranking.</li></ul><p>As propostas permanecem privadas até a análise e nunca são publicadas automaticamente.</p></div><PublicSubmissionForm kind="memorial"/></section>;
    return <Home projects={data.projects}/>;
  }, [path, slug, data]);
  return <main className="page-shell"><Header/>{page}<footer>Projeto acadêmico independente. Não é um serviço oficial do Centro Paula Souza. Dados demonstrativos; não representam chamadas ou eventos reais.</footer></main>;
}
