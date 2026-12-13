import {useEffect,useState} from "react";
import {Link,useParams} from "react-router-dom";
const API_BASE_URL=import.meta.env.VITE_API_BASE_URL||(import.meta.env.DEV?"http://localhost:8000/api/v1":"");
export default function CourseDetailPage(){
 const {slug}=useParams();const [course,setCourse]=useState(null);const [error,setError]=useState("");const [loading,setLoading]=useState(true);
 useEffect(()=>{const controller=new AbortController();if(!API_BASE_URL){setError("O catálogo será disponibilizado quando a API do Portal CPS estiver configurada.");setLoading(false);return()=>controller.abort();}fetch(`${API_BASE_URL}/courses/${encodeURIComponent(slug)}`,{signal:controller.signal}).then(async response=>{if(!response.ok)throw new Error("Curso não encontrado ou indisponível.");return response.json();}).then(setCourse).catch(err=>{if(!controller.signal.aborted)setError(err.message);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});return()=>controller.abort();},[slug]);
 if(loading)return <section className="catalog-page section-wrap"><p role="status">Carregando curso...</p></section>;
 if(error||!course)return <section className="catalog-page section-wrap"><p className="eyebrow">CURSOS</p><h1>Curso<br/><em>indisponível.</em></h1><p>{error}</p><Link to="/cursos">Voltar aos cursos</Link></section>;
 return <section className="catalog-page section-wrap"><p className="eyebrow">{course.area}</p><h1>{course.title}</h1><p className="page-lead">{course.summary}</p>{course.description&&<p>{course.description}</p>}{course.duration&&<p><strong>Duração:</strong> {course.duration}</p>}{course.modality&&<p><strong>Modalidade:</strong> {course.modality}</p>}{course.enrollment_url&&<a className="button button-light" href={course.enrollment_url} target="_blank" rel="noreferrer">Inscrever-se →</a>}<p><Link to="/cursos">Voltar aos cursos</Link></p></section>;
}
