export default function Home() {
  return (
    <main id="conteudo">
      <section aria-label="Apresentação">
        <h1>Início</h1>
        <div data-section="apresentacao" />
      </section>
      <section aria-label="Cursos em destaque">
        <h2>Cursos</h2>
        <div data-section="cursos-destaque" />
      </section>
      <section aria-label="Eventos em destaque">
        <h2>Eventos</h2>
        <div data-section="eventos-destaque" />
      </section>
    </main>
  );
}
