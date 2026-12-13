import {useMemo,useState} from "react";
import {Link} from "react-router-dom";

const normalizeText = value => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR").trim();
const slugify = value => normalizeText(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const courses=[
 ["Desenvolvimento de Sistemas","Ensino Médio com Habilitação Profissional de Técnico em Informática","Tecnologia"],
 ["Mecânica","Ensino Médio com Habilitação Profissional de Técnico em Mecânica","Mecânica"],
 ["Eletrotécnica","Ensino Médio com Habilitação Profissional de Técnico em Eletrotécnica","Eletrotécnica"],
 ["Logística","Ensino Médio com Habilitação Profissional de Técnico em Logística","Logística"],
 ["Administração","Ensino Médio com Habilitação Profissional de Técnico em Administração","Administração"],
];
export default function CatalogPage(){
 const [query,setQuery]=useState("");const [area,setArea]=useState("Todos");
 const areas=["Todos",...new Set(courses.map(([, ,category])=>category))];
 const filtered=useMemo(()=>courses.filter(([name,subtitle,category])=>(area==="Todos"||category===area)&&normalizeText(name+" "+subtitle+" "+category).includes(normalizeText(query))),[query,area]);
 return <section className="cps-catalog-page">
  <h1>Cursos</h1><i></i><p>Encontre o curso técnico ideal para o seu futuro.</p>
  <div className="cps-catalog-search"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Digite o nome do curso ou área" aria-label="Buscar curso"/><button type="button" onClick={()=>{setQuery("");setArea("Todos");}}>Todos os cursos</button></div>
  <div className="cps-catalog-filters">{areas.map(item=><button key={item} className={area===item?"active":""} onClick={()=>setArea(item)}>{item}</button>)}</div>
  <div className="cps-catalog-results" aria-live="polite">{filtered.map(([name,subtitle],i)=><Link to={`/cursos/${slugify(name)}`} key={name} className={i===0?"featured":""}><span>{String(courses.findIndex(c=>c[0]===name)+1).padStart(2,"0")}</span><div><strong>{name}</strong><small>{subtitle}</small></div><b>→</b></Link>)}</div>{filtered.length===0&&<p className="cps-catalog-empty" role="status">Nenhum curso encontrado. Tente outro termo ou área.</p>}
  <small className="cps-demo-note">Cursos apresentados conforme o protótipo. Consulte a unidade para confirmar oferta e disponibilidade.</small>
 </section>;
}
