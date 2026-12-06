import { useState } from "react";
import ProjectCard from "../components/ProjectCard";

export default function CollectionPage({
  title,
  eyebrow,
  description,
  items,
  type,
}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const searchableText = [
      item.title,
      item.name,
      item.summary,
      item.city,
      item.area,
      item.modality,
      item.description,
    ].filter(Boolean).join(" ").toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  return (
    <section className="content-section">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      <p className="hero-copy">{description}</p>

      <label className="search-label" htmlFor="collection-search">Buscar</label>
      <input
        id="collection-search"
        className="search-input"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Digite para filtrar..."
      />

      <div className="card-grid">
        {filtered.map((item) => (
          type === "projects"
            ? <ProjectCard key={item.slug} project={item} />
            : (
              <article className="feature-card" key={item.slug}>
                <span className="card-number">
                  {item.city || item.starts_at || item.deadline || item.organization || "INFORMAÇÃO"}
                </span>
                <h3>{item.title || item.name}</h3>
                <p>{item.summary || item.description}</p>
                <p className="meta">{item.location || item.city || item.organization || ""}</p>
                {item.is_demo && <span className="demo-tag">Conteúdo demonstrativo</span>}
              </article>
            )
        ))}
      </div>

      {filtered.length === 0 && <p>Nenhum resultado encontrado.</p>}
    </section>
  );
}
