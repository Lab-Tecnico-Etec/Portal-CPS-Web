import ProjectCard from "../components/ProjectCard";

export default function HomePage({ projects }) {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">CONHECIMENTO • CRIAÇÃO • CONEXÃO</p>
        <h1>Ideias que saem da sala de aula e ganham o mundo.</h1>
        <p className="hero-copy">
          Uma vitrine experimental para descobrir projetos, portfólios e iniciativas
          criadas no universo do ensino técnico.
        </p>
        <a className="primary-link" href="/showcase">
          Explorar projetos <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="highlights">
        <div className="section-heading">
          <p className="eyebrow">UM ECOSSISTEMA DE POSSIBILIDADES</p>
          <h2>Descubra o que está sendo criado</h2>
        </div>
        <div className="card-grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="quick-links">
          <a href="/descubra">Descobrir unidades →</a>
          <a href="/eventos">Ver eventos →</a>
          <a href="/oportunidades">Explorar oportunidades →</a>
          <a href="/cursos">Descobrir cursos →</a>
        </div>
      </section>
    </>
  );
}
