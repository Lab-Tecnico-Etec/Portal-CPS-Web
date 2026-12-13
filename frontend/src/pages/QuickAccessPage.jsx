import {Link} from "react-router-dom";
const links=[
 ["Iniciar Inscrição","Comece sua inscrição no processo seletivo."],
 ["Área do Candidato","Acesse os serviços da sua inscrição."],
 ["Dúvidas Frequentes","Encontre respostas sobre o Vestibulinho."],
 ["2ª Via do Boleto","Consulte orientações sobre pagamentos, quando aplicável."],
 ["Programação e Calendário","Acompanhe as datas do processo seletivo."],
 ["Provas e Gabaritos","Consulte materiais de processos seletivos anteriores."],
 ["Manual do Candidato","Veja as orientações para participar."],
];
export default function QuickAccessPage(){return <section className="catalog-page section-wrap">
  <p className="eyebrow">VESTIBULINHO · SERVIÇOS</p><h1>Acesso<br/><em>rápido.</em></h1>
  <p className="page-lead">Tudo o que você precisa, em um só clique.</p>
  <div className="quick-links cps-service-list">{links.map(([title,description],i)=><article key={title}><span>{String(i+1).padStart(2,"0")}</span><div><h2>{title}</h2><p>{description}</p></div></article>)}</div>
  <p className="account-help">Os serviços externos serão conectados aos endereços oficiais do Vestibulinho após validação institucional.</p>
  <Link className="account-back" to="/">Voltar para Home</Link>
</section>}
