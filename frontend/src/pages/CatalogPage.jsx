import {useEffect,useMemo,useState} from "react";
import {Link} from "react-router-dom";
import {apiGet} from "../services/api.js";

const normalizeText = value => (value || "").normalize("NFD").replace(/\\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR").trim();
const slugify = value => normalizeText(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function CatalogPage(){
 const [query,setQuery]=useState("");const [area,setArea]=useState("Todos");
 const [courses,setCourses]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
 useEffect(()=>{const controller=new AbortController();apiGet("/courses?page=1&pageSize=100",{signal:controller.signal}).then(data=>setCourses(data.items||[])).catch(err=>{if(err.name!=="AbortError")setError(err.message);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});return()=>controller.abort();},[]);
 const areas=["Todos",...new Set(courses.map(course=>course.area).filter(Boolean))];
 const filtered=useMemo(()=>courses.filter(course=>(area==="Todos"||course.area===area)&&normalizeText([course.title,course.summary,course.area].join(" ")).includes(normalizeText(query))),[courses,query,area]);
 return <section className="cps-catalog-page">
  <h1>Cursos</h1><i></i><p>Encontre o curso técnico ideal para o seu futuro.</p>
  <div className="cps-catalog-search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Digite o nome do curso ou área" aria-label="Buscar curso"/><button type="button" onClick={()=>{setQuery("");setArea("Todos");}}>Todos os cursos</button></div>
  <div className="cps-catalog-filters">{areas.map(item=><button key={item} className={area===item?"active":""} onClick={()=>setArea(item)}>{item}</button>)}</div>
  {loading&&<p className="cps-catalog-empty" role="status">Carregando cursos publicados…</p>}
  {error&&<p className="cps-catalog-empty" role="alert">{error}</p>}
  {!loading&&!error&&<div className="cps-catalog-results" aria-live="polite">{filtered.map((course,i)=><Link to={`/cursos/${course.slug||slugify(course.title)}`} key={course.id||course.slug}><span>{String(i+1).padStart(2,"0")}</span><div><strong>{course.title}</strong><small>{course.summary}</small></div><b>→</b></Link>)}</div>}
  {!loading&&!error&&filtered.length===0&&<p className="cps-catalog-empty" role="status">{courses.length?"Nenhum curso encontrado. Tente outro termo ou área.":"Ainda não há cursos publicados na API."}</p>}
 </section>;
}
