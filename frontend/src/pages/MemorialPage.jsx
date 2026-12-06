import PublicSubmissionForm from "../components/PublicSubmissionForm";

export default function MemorialPage() {
  return (
    <section className="content-section">
      <p className="eyebrow">MEMÓRIA E TRAJETÓRIA</p>
      <h1 className="page-title">Memorial</h1>
      <p className="hero-copy">
        Um registro curado de contribuições, projetos e histórias que marcaram a comunidade.
      </p>
      <div className="detail-panel">
        <h2>Critérios de publicação</h2>
        <ul>
          <li>Consentimento e autorização para uso de nomes, imagens e depoimentos.</li>
          <li>Contexto verificável e créditos corretos.</li>
          <li>Direito de correção, resposta e solicitação de retirada.</li>
          <li>Valorização de contribuições, sem transformar pessoas em ranking.</li>
        </ul>
        <p>As propostas permanecem privadas até a análise e nunca são publicadas automaticamente.</p>
      </div>
      <PublicSubmissionForm kind="memorial" />
    </section>
  );
}
