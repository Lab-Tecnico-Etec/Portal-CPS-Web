import {useMemo,useState} from "react";
import {Link} from "react-router-dom";

const courses=[
 ["Desenvolvimento de Sistemas","Técnico em Desenvolvimento de Sistemas","Tecnologia"],
 ["Administração","Técnico em Administração","Administração"],
 ["Eletrotécnica","Técnico em Eletrotécnica","Eletrotécnica"],
 ["Logística","Técnico em Logística","Logística"],
 ["Mecânica","Técnico em Mecânica","Mecânica"],
];
export default function CatalogPage(){
 const [query,setQuery]=useState("");const [area,setArea]=useState("Todos");
 const areas=["Todos",...new Set(courses.map(([, ,category])=>category))];
 const filtered=useMemo(()=>courses.filter(([name,subtitle,category])=>(area==="Todos"||category===area)&&(name+" "+subtitle).toLowerCase().includes(query.trim().toLocaleLowerCase("pt-BR"))),[query,area]);
 return <section className="cps-catalog-page">
  <h1>Buscar cursos</h1><i></i><p>Encontre o curso técnico ideal para o seu futuro.</p>
  <div className="cps-catalog-search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar curso ou unidade" aria-label="Buscar curso ou unidade"/><button type="button" onClick={()=>setQuery(query.trim())}>Buscar</button></div>
  <div className="cps-catalog-filters">{areas.map(item=><button key={item} className={area===item?"active":""} onClick={()=>setArea(item)}>{item}</button>)}</div>
  <div className="cps-catalog-results" aria-live="polite">{filtered.map(([name,subtitle],i)=><Link to={`/cursos/${name.toLowerCase().replaceAll(" ","-")}`} key={name} className={i===0?"featured":""}><span>{String(courses.findIndex(c=>c[0]===name)+1).padStart(2,"0")}</span><div><strong>{name}</strong><small>{subtitle}</small></div><b>→</b></Link>)}</div>{filtered.length===0&&<p className="cps-catalog-empty" role="status">Nenhum curso encontrado. Tente outro termo ou área.</p>}
  <small className="cps-demo-note">Cursos apresentados conforme o protótipo. Consulte a unidade para confirmar oferta e disponibilidade.</small>
 </section>;
}
