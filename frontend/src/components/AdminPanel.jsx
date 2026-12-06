import { useCallback, useEffect, useState } from "react";
import { API_BASE_URL } from "../config/api";

const SESSION_KEY = "portal-editor-token";

export default function AdminPanel() {
  const [token, setToken] = useState(() => sessionStorage.getItem(SESSION_KEY) || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [collection, setCollection] = useState("projects");
  const [records, setRecords] = useState([]);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const api = useCallback(async (path, options = {}) => {
    const response = await fetch(API_BASE_URL + path, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
        ...(options.headers || {}),
      },
    });
    if (response.status === 401) {
      sessionStorage.removeItem(SESSION_KEY);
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
      const response = await fetch(API_BASE_URL + "/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Falha no login.");
      sessionStorage.setItem(SESSION_KEY, data.access_token);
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
      payload = {
        ...common,
        name: form.get("name"),
        area: form.get("area") || "",
        modality: form.get("modality") || "",
        level: form.get("level") || "",
        unit_id: form.get("unit_id") ? Number(form.get("unit_id")) : null,
      };
    } else if (collection === "events") {
      payload = {
        ...common,
        title: form.get("title"),
        summary: form.get("summary"),
        starts_at: form.get("starts_at") || "",
        location: form.get("location") || "A definir",
      };
    } else {
      payload = {
        ...common,
        title: form.get("title"),
        summary: form.get("summary"),
        organization: form.get("organization") || "Organização demonstrativa",
        deadline: form.get("deadline") || "",
      };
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
      const endpoint = base + id + "/" + action + (
        collection === "submissions" && action === "reject"
          ? "?reason=Não aprovado na revisão editorial."
          : ""
      );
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
    sessionStorage.removeItem(SESSION_KEY);
    setToken("");
    setRecords([]);
  }

  if (!token) {
    return (
      <section className="content-section admin-section">
        <p className="eyebrow">ÁREA RESTRITA</p>
        <h1 className="page-title">Painel editorial</h1>
        <p className="hero-copy">Entre com uma conta editorial autorizada. Não há credenciais padrão no protótipo.</p>
        <form className="admin-form login-form" onSubmit={login}>
          <label>E-mail<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label>Senha<input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          <button disabled={busy} type="submit">{busy ? "Entrando..." : "Entrar"}</button>
        </form>
        {notice && <p className="admin-notice" role="status">{notice}</p>}
      </section>
    );
  }

  return (
    <section className="content-section admin-section">
      <div className="admin-heading">
        <div><p className="eyebrow">GESTÃO DE CONTEÚDO</p><h1 className="page-title">Painel editorial</h1></div>
        <button className="secondary-button" onClick={logout}>Sair</button>
      </div>
      <p className="hero-copy">Cadastros começam como rascunhos. A publicação exige revisão por usuário autorizado.</p>
      <label className="collection-picker">
        Tipo de conteúdo
        <select value={collection} onChange={(event) => setCollection(event.target.value)}>
          <option value="projects">Projetos</option>
          <option value="units">Unidades</option>
          <option value="courses">Cursos</option>
          <option value="events">Eventos</option>
          <option value="opportunities">Oportunidades</option>
          <option value="submissions">Submissões</option>
        </select>
      </label>
      {collection !== "submissions" && (
        <form className="admin-form" onSubmit={createRecord}>
          <h2>Novo conteúdo</h2>
          <label>Slug<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" minLength="3" /></label>
          {(collection === "units" || collection === "courses") ? (
            <>
              <label>{collection === "units" ? "Nome da unidade" : "Nome do curso"}<input name="name" required minLength="3" /></label>
              {collection === "units"
                ? <label>Cidade<input name="city" /></label>
                : <>
                    <label>Área<input name="area" /></label>
                    <label>Modalidade<input name="modality" /></label>
                    <label>Nível<input name="level" /></label>
                    <label>ID da unidade (opcional)<input name="unit_id" type="number" min="1" /></label>
                  </>}
            </>
          ) : (
            <>
              <label>Título<input name="title" required minLength="3" /></label>
              <label>Resumo<textarea name="summary" required minLength="10" maxLength="320" /></label>
            </>
          )}
          {collection === "projects" && (
            <>
              <label>Categoria<input name="category" /></label>
              <label>Unidade<input name="unit_name" /></label>
              <label>Autoria<input name="authors" /></label>
            </>
          )}
          {collection === "events" && (
            <>
              <label>Data e horário<input name="starts_at" placeholder="A definir" /></label>
              <label>Local<input name="location" /></label>
            </>
          )}
          {collection === "opportunities" && (
            <>
              <label>Organização<input name="organization" /></label>
              <label>Prazo<input name="deadline" placeholder="A definir" /></label>
            </>
          )}
          <label>Descrição<textarea name="description" /></label>
          <button disabled={busy} type="submit">Salvar como rascunho</button>
        </form>
      )}
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      <h2 className="admin-list-title">Conteúdos e status</h2>
      <div className="admin-records">
        {records.map((record) => (
          <article className="admin-record" key={record.id}>
            <div>
              <strong>{record.title || record.name}</strong>
              <span>{record.slug || ("Submissão #" + record.id)} · {record.status}</span>
            </div>
            <div className="admin-actions">
              {record.status === "draft" && <button disabled={busy} onClick={() => transition(record.id, "submit")}>Enviar para revisão</button>}
              {record.status === "in_review" && <button disabled={busy} onClick={() => transition(record.id, "publish")}>Publicar</button>}
              {collection === "submissions" && record.status === "pending" && (
                <>
                  <button disabled={busy} onClick={() => transition(record.id, "approve")}>Aceitar para edição</button>
                  <button disabled={busy} onClick={() => transition(record.id, "reject")}>Rejeitar</button>
                </>
              )}
            </div>
          </article>
        ))}
        {records.length === 0 && <p className="meta">Nenhum conteúdo cadastrado nesta categoria.</p>}
      </div>
    </section>
  );
}
