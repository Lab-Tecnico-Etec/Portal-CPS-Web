import {Link,useParams} from "react-router-dom";

const services={
 "inscricoes-abertas":"Inscrições abertas",
 "iniciar-inscricao":"Iniciar inscrição",
 "area-do-candidato":"Área do Candidato",
 "manual-do-candidato":"Manual do candidato",
 "provas-e-gabaritos":"Provas e gabaritos",
 "perguntas-frequentes":"Perguntas frequentes",
 "duvidas-frequentes":"Dúvidas frequentes",
 "segunda-via-do-boleto":"2ª Via do Boleto",
 "sobre-a-etec-itaquera":"Sobre a ETEC Itaquera",
 "fale-conosco":"Fale Conosco",
};

export default function QuickServicePage(){
 const {service}=useParams();
 const title=services[service];
 if(!title)return <section className="cps-service-detail"><h1>Serviço não encontrado</h1><Link to="/acesso-rapido">Voltar ao acesso rápido</Link></section>;
 return <section className="cps-service-detail">
  <p className="cps-service-eyebrow">ETEC ITAQUERA · ACESSO RÁPIDO</p>
  <h1>{title}</h1>
  <p>O atalho está previsto no protótipo, mas o endereço oficial deste serviço ainda não foi integrado ao Portal CPS. Para evitar direcionar você a uma página incorreta, o acesso externo ficará indisponível até a validação do destino.</p>
  <Link to="/acesso-rapido">Voltar ao acesso rápido</Link>
 </section>;
}
