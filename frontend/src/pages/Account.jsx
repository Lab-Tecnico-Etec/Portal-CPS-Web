export default function Account() {
  return (
    <main id="conteudo">
      <h1>Conta</h1>
      <section aria-label="Acesso à conta">
        <form>
          <div data-field="identificacao" />
          <div data-field="senha" />
          <div data-section="acoes-da-conta" />
        </form>
      </section>
    </main>
  );
}
