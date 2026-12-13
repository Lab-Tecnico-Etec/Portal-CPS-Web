import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import {apiGet} from "../services/api.js";

const formatDate=value=>new Intl.DateTimeFormat("pt-BR",{day:"2-digit",month:"short",timeZone:"America/Sao_Paulo"}).format(new Date(value)).replace(".","").toUpperCase();
function EventCard({event,mobile=false}) {
 return <article>
  <div className="cps-event-image" role="img" aria-label={`Imagem não disponível: ${event.title}`}></div>
  <div className={mobile?"cps-event-mobile-copy":"cps-event-copy"}>
   <span>{formatDate(event.startsAt)}</span><h2>{event.title}</h2><p>{event.summary}</p>
   <Link className="cps-event-more" to={`/eventos/${event.slug}`}>Saiba mais</Link>
  </div>
 </article>;
}
export default function EventsPage(){
 const [showAll,setShowAll]=useState(false);const [events,setEvents]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
 useEffect(()=>{const controller=new AbortController();apiGet("/events?page=1&pageSize=100",{signal:controller.signal}).then(data=>setEvents(data.items||[])).catch(err=>{if(err.name!=="AbortError")setError(err.message);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});return()=>controller.abort();},[]);
 return <section className="cps-events-page">
  <div className="cps-events-heading"><h1>Próximos eventos</h1><p>Participe, aprenda e conecte-se com o que acontece na ETEC Itaquera.</p></div>
  {loading&&<p className="cps-demo-note" role="status">Carregando agenda publicada…</p>}
  {error&&<p className="cps-demo-note" role="alert">{error}</p>}
  {!loading&&!error&&<><div className="cps-events-grid">{events.map(event=><EventCard key={event.id||event.slug} event={event}/>)}</div>
  <div className="cps-events-mobile-list">{events.slice(0,showAll?events.length:4).map(event=><EventCard key={event.id||event.slug} event={event} mobile/>)}</div>
  {events.length===0&&<p className="cps-demo-note">Ainda não há eventos publicados na agenda oficial.</p>}
  {events.length>4&&<button className="cps-events-all" type="button" aria-expanded={showAll} onClick={()=>setShowAll(value=>!value)}>{showAll?"Ver menos":"Ver todos os eventos"}</button>}</>}
 </section>;
}
