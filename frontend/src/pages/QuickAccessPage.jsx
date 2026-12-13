import {Link} from "react-router-dom";

const services=[
  ["Inscrição no Vestibulinho","O endereço oficial será disponibilizado após validação."],
  ["Área do Candidato","O acesso será vinculado ao serviço oficial correspondente."],
  ["Dúvidas Frequentes","As orientações serão publicadas após revisão institucional."],
  ["Calendário e programação","As datas serão exibidas após confirmação oficial."],
  ["Unidades e cursos","Consulte o catálogo e as informações das unidades."],
  ["Provas e gabaritos","Os documentos serão vinculados às publicações oficiais."],
  ["Manual do candidato","O material será disponibilizado após validação institucional."],
  ["Manual do Candidato","O material será disponibilizado quando validado."],
];

export default function QuickAccessPage(){
  return <section className="catalog-page section-wrap">
    <p className="eyebrow">VESTIBULINHO · SERVIÇOS</p>
    <h1>Acesso<br/><em>rápido.</em></h1>
    <p className="page-lead">Reúna em um só lugar os principais serviços e orientações para os candidatos.</p>
    <div className="quick-links cps-service-list">
      {services.map(([title,description],index)=><article key={title}>
        <span>{String(index+1).padStart(2,"0")}</span>
        <div><h2>{title}</h2><p>{description}</p></div>
      </article>)}
    </div>
    <p className="account-help">Os links externos serão ativados somente após conferência dos endereços oficiais. Este protótipo não coleta inscrições nem pagamentos.</p>
    <Link className="account-back" to="/">Voltar para Home</Link>
  </section>;
}
