import {Link,useParams} from "react-router-dom";
import {events} from "../data/events.js";

export default function EventDetailPage(){
 const {slug}=useParams();
 const event=events.find(item=>item.slug===slug);
 if(!event)return <section className="cps-events-page"><h1>Evento não encontrado</h1><Link to="/eventos">Voltar aos eventos</Link></section>;
 return <section className="cps-events-page cps-event-detail">
  <Link to="/eventos" className="cps-event-back">← Voltar aos eventos</Link>
  <article>
   <div className={`cps-event-image cps-event-${event.image}`} role="img" aria-label={`Imagem ilustrativa: ${event.title}`}></div>
   <span>{event.date}</span><h1>{event.title}</h1><p>{event.description}</p>
   <p className="cps-demo-note">Conteúdo demonstrativo do protótipo. Data, local e inscrição devem ser confirmados nos canais oficiais da ETEC Itaquera.</p>
  </article>
 </section>;
}
