import { useEffect, useState } from "react";
import { loadProject } from "../services/portalApi";

export default function ProjectDetailPage({ slug, projects }) {
  const [project, setProject] = useState(
    () => projects.find((item) => item.slug === slug) || null,
  );

  useEffect(() => {
    let active = true;

    loadProject(slug)
      .then((data) => {
        if (active && data) setProject(data);
      })
      .catch(() => {
        // Mantém o dado demonstrativo local quando a API estiver indisponível.
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (!project) {
    return (
      <section className="content-section">
        <h1 className="page-title">Projeto não encontrado</h1>
        <a className="text-link" href="/showcase">Voltar ao Showcase</a>
      </section>
    );
  }

  return (
    <article className="content-section detail">
      <a className="text-link" href="/showcase">← Voltar ao Showcase</a>
      <p className="eyebrow">{project.category}</p>
      <h1 className="page-title">{project.title}</h1>
      <p className="hero-copy">{project.summary}</p>
      <div className="detail-panel">
        <p>{project.description}</p>
        <dl>
          <dt>Unidade</dt><dd>{project.unit_name}</dd>
          <dt>Autoria</dt><dd>{project.authors}</dd>
        </dl>
      </div>
      {project.is_demo && (
        <p className="notice">
          Este conteúdo é fictício e serve apenas para demonstrar o funcionamento do protótipo.
        </p>
      )}
    </article>
  );
}
