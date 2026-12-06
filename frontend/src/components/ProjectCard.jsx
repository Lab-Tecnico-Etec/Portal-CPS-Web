export default function ProjectCard({ project }) {
  return (
    <article className="feature-card">
      <span className="card-number">{project.category || "PROJETO"}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <p className="meta">{project.unit_name} · {project.authors}</p>
      <a className="text-link" href={`/showcase/${project.slug}`}>
        Ver projeto <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
