import {useEffect,useState} from "react";
import {Link,useParams} from "react-router-dom";
import {apiGet} from "../services/api.js";
export default function CourseDetailPage(){
 const {slug}=useParams();const [course,setCourse]=useState(null);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
 useEffect(()=>{const controller=new AbortController();apiGet(`/courses/${encodeURIComponent(slug)}`,{signal:controller.signal}).then(setCourse).catch(err=>{if(err.name!=="AbortError")setError(err.message);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);});return()=>controller.abort();},[slug]);
 return <section className="cps-catalog-page cps-course-detail"><p>CURSOS · ETEC ITAQUERA</p>{loading?<h1>Carregando curso…</h1>:error?<><h1>Curso indisponível</h1><p>{error}</p></>:course?<><h1>{course.title}</h1><i></i><p>{course.summary}</p>{course.description&&<p>{course.description}</p>}{course.duration&&<p>Duração: {course.duration}</p>}{course.modality&&<p>Modalidade: {course.modality}</p>}{course.enrollment_url&&<a href={course.enrollment_url} target="_blank" rel="noreferrer">Acessar inscrição oficial</a>}</>:<h1>Curso não encontrado</h1>}<Link to="/cursos">Voltar aos cursos</Link></section>;
}
