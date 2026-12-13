import {useState} from "react";
import {Link} from "react-router-dom";
import {events} from "../data/events.js";

function EventCard({event,mobile=false}) {
 return <article>
  <div className={`cps-event-image cps-event-${event.image}`} role="img" aria-label={`Imagem ilustrativa: ${event.title}`}></div>
  <div className={mobile?"cps-event-mobile-copy":"cps-event-copy"}>
   <span>{event.date}</span><h2>{event.title}</h2><p>{event.description}</p>
   <Link className="cps-event-more" to={`/eventos/${event.slug}`}>Saiba mais</Link>
  </div>
 </article>;
}

export default function EventsPage(){
 const [showAll,setShowAll]=useState(false);
 return <section className="cps-events-page">
  <div className="cps-events-heading"><h1>Próximos eventos</h1><p>Participe, aprenda e conecte-se com o que acontece na ETEC Itaquera.</p></div>
  <div className="cps-events-grid">{events.map(event=><EventCard key={event.slug} event={event}/>)}</div>
  <div className="cps-events-mobile-list">{events.slice(0,showAll?events.length:4).map(event=><EventCard key={event.slug} event={event} mobile/>)}</div>
  <p className="cps-demo-note">As datas e atividades exibidas são conteúdo demonstrativo do protótipo, não uma agenda oficial confirmada.</p>
  <button className="cps-events-all" type="button" aria-expanded={showAll} onClick={()=>setShowAll(value=>!value)}>{showAll?"Ver menos":"Ver todos os eventos"}</button>
 </section>;
}
