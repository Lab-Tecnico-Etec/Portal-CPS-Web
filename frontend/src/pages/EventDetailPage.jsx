import {useEffect,useState} from "react";
import {Link,useParams} from "react-router-dom";
import {apiGet} from "../services/api.js";
const formatDate=value=>new Intl.DateTimeFormat("pt-BR",{dateStyle:"full",timeStyle:"short",timeZone:"America/Sao_Paulo"}).format(new Date(value));
export default function EventDetailPage(){
 const {slug}=useParams();const [event,setEvent]=useState(null);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
 useEffect(()=>{const controller=new AbortController();apiGet(`/events/${encodeURIComponent(slug)}`,{signal:controller.signal}).then(setEvent).catch(err=>{if(err.name!=="AbortError")setError(err.message);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});return()=>controller.abort();},[slug]);
 return <section className="cps-events-page cps-event-detail"><Link to="/eventos" className="cps-event-back">← Voltar aos eventos</Link><article>{loading?<h1>Carregando evento…</h1>:error?<><h1>Evento indisponível</h1><p>{error}</p></>:event?<><span>{formatDate(event.startsAt)}</span><h1>{event.title}</h1><p>{event.summary}</p>{event.description&&<p>{event.description}</p>}{event.venueName&&<p>Local: {event.venueName}</p>}{event.address&&<p>Endereço: {event.address}</p>}{event.onlineUrl&&<a href={event.onlineUrl} target="_blank" rel="noreferrer">Acessar evento online</a>}</>:<h1>Evento não encontrado</h1>}</article></section>;
}
