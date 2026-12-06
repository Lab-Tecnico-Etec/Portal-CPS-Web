import PublicSubmissionForm from "../components/PublicSubmissionForm";

export default function ConnectPage() {
  return (
    <section className="content-section">
      <p className="eyebrow">COMUNIDADE</p>
      <h1 className="page-title">Conecta</h1>
      <p className="hero-copy">
        Um espaço para aproximar projetos, pessoas e iniciativas de colaboração.
      </p>
      <div className="detail-panel">
        <h2>Como participar</h2>
        <p>
          Envie uma proposta para análise editorial. Não inclua dados sensíveis
          ou informações de terceiros sem autorização.
        </p>
      </div>
      <PublicSubmissionForm kind="connect" />
    </section>
  );
}
