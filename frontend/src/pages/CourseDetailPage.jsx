import {Link,useParams} from "react-router-dom";

const courses={
 "desenvolvimento-de-sistemas":["Desenvolvimento de Sistemas","Técnico em Informática"],
 "administracao":["Administração","Técnico em Administração"],
 "eletrotecnica":["Eletrotécnica","Técnico em Eletrotécnica"],
 "logistica":["Logística","Técnico em Logística"],
 "mecanica":["Mecânica","Técnico em Mecânica"],
};
export default function CourseDetailPage(){
 const {slug}=useParams();const course=courses[slug];
 if(!course)return <section className="cps-catalog-page"><h1>Curso não encontrado</h1><p>Consulte o catálogo para ver os cursos apresentados no protótipo.</p><Link to="/cursos">Voltar aos cursos</Link></section>;
 return <section className="cps-catalog-page cps-course-detail">
  <p>CURSOS · ETEC ITAQUERA</p><h1>{course[0]}</h1><i></i><p>{course[1]}</p>
  <p className="cps-demo-note">Informação reproduzida do protótipo visual. Consulte a Etec Itaquera para confirmar oferta, modalidade, período e disponibilidade.</p>
  <Link to="/cursos">Voltar aos cursos</Link>
 </section>;
}
