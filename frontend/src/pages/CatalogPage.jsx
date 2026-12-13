import {useEffect,useMemo,useState} from "react";
import {Link} from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://localhost:8000/api/v1" : "");

async function loadPublishedCourses(signal) {
  if (!API_BASE_URL) throw new Error("O catálogo será disponibilizado quando a API do Portal CPS estiver configurada.");
  const items = [];
  let page = 1;
  let totalPages = 1;
  do {
    const params = new URLSearchParams({page:String(page),pageSize:"100"});
    const response = await fetch(`${API_BASE_URL}/courses?${params}`,{signal});
    if (!response.ok) throw new Error("O catálogo de cursos está temporariamente indisponível.");
    const payload = await response.json();
    items.push(...(payload.items || []));
    totalPages = payload.pagination?.totalPages || 0;
    page += 1;
  } while (page <= totalPages && !signal.aborted);
  return items;
}

export default function CatalogPage(){
  const [courses,setCourses]=useState([]);
  const [query,setQuery]=useState("");
  const [area,setArea]=useState("Todas");
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");

  useEffect(()=>{
    const controller=new AbortController();
    async function load(){
      setLoading(true);setError("");
      try{const items=await loadPublishedCourses(controller.signal);if(!controller.signal.aborted)setCourses(items);}
      catch{if(!controller.signal.aborted){setCourses([]);setError("Não foi possível carregar os cursos publicados. Tente novamente mais tarde.");}}
      finally{if(!controller.signal.aborted)setLoading(false);}
    }
    load();return()=>controller.abort();
  },[]);

  const areas=useMemo(()=>["Todas",...new Set(courses.map(course=>course.area).filter(Boolean))],[courses]);
  const filtered=useMemo(()=>courses.filter(course=>
    (area==="Todas"||course.area===area)&&
    (course.title.toLowerCase().includes(query.toLowerCase())||course.summary.toLowerCase().includes(query.toLowerCase()))
  ),[courses,area,query]);

  return <section className="catalog-page section-wrap cps-catalog-page">
    <p className="eyebrow">CURSOS · ETEC ITAQUERA</p>
    <h1>Buscar<br/><em>cursos.</em></h1>
    <p className="page-lead">Encontre o curso técnico ideal para o seu futuro.</p>
    <div className="catalog-tools">
      <input aria-label="Buscar curso" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Digite o nome do curso ou área"/>
      <label>Área <select value={area} onChange={e=>setArea(e.target.value)}>{areas.map(option=><option key={option} value={option}>{option==="Todas"?"Todos os cursos":option}</option>)}</select></label>
    </div>
    {loading&&<p className="result-count" role="status">Carregando cursos publicados...</p>}
    {!loading&&error&&<p className="result-count" role="alert">{error}</p>}
    {!loading&&!error&&<p className="result-count" aria-live="polite">{filtered.length} curso(s) publicado(s)</p>}
    {!loading&&!error&&<div className="cps-course-results">{filtered.map((course,index)=><article key={course.id}>
      <span>{String(index+1).padStart(2,"0")}</span><div><h2>{course.title}</h2><p>{course.summary}</p></div><Link to={`/cursos/${course.slug}`}>→</Link>
    </article>)}</div>}
    {!loading&&!error&&!filtered.length&&<p role="status">Nenhum curso publicado encontrado para os filtros selecionados.</p>}
  </section>;
}
