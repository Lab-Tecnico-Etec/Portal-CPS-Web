import {useEffect,useMemo,useState} from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

async function loadPublishedCourses(signal) {
  const items = [];
  let page = 1;
  let totalPages = 1;

  do {
    const params = new URLSearchParams({page: String(page), pageSize: "100"});
    const response = await fetch(`${API_BASE_URL}/courses?${params}`, {signal});

    if (!response.ok) {
      throw new Error("O catálogo de cursos está temporariamente indisponível.");
    }

    const payload = await response.json();
    items.push(...(payload.items || []));
    totalPages = payload.pagination?.totalPages || 0;
    page += 1;
  } while (page <= totalPages && !signal.aborted);

  return items;
}

export default function CatalogPage() {
  const [courses,setCourses] = useState([]);
  const [query,setQuery] = useState("");
  const [area,setArea] = useState("Todas");
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");
      try {
        const items = await loadPublishedCourses(controller.signal);
        if (!controller.signal.aborted) setCourses(items);
      } catch {
        if (!controller.signal.aborted) {
          setCourses([]);
          setError("Não foi possível carregar os cursos publicados. Tente novamente mais tarde.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const areas = useMemo(
    () => ["Todas",...new Set(courses.map(course=>course.area).filter(Boolean))],
    [courses]
  );
  const filtered = useMemo(
    () => courses.filter(course =>
      (area === "Todas" || course.area === area) &&
      (course.title.toLowerCase().includes(query.toLowerCase()) ||
       course.summary.toLowerCase().includes(query.toLowerCase()))
    ),
    [courses,area,query]
  );

  return <section className="catalog-page section-wrap">
    <p className="eyebrow">DESCUBRA POSSIBILIDADES</p>
    <h1>Conhecimento<br/><em>para construir</em> o futuro.</h1>
    <p className="page-lead">Consulte cursos publicados com fonte identificada. A oferta e a disponibilidade devem ser confirmadas com a unidade responsável.</p>
    <div className="catalog-tools">
      <input aria-label="Buscar curso" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Buscar por curso ou área..."/>
      <label>Área <select value={area} onChange={event=>setArea(event.target.value)}>{areas.map(option=><option key={option}>{option}</option>)}</select></label>
    </div>
    {loading && <p className="result-count" role="status">Carregando cursos publicados...</p>}
    {!loading && error && <p className="result-count" role="alert">{error}</p>}
    {!loading && !error && <p className="result-count" aria-live="polite">{filtered.length} curso(s) publicado(s)</p>}
    {!loading && !error && <div className="course-grid">
      {filtered.map((course,index)=><article className="course-card" key={course.id}>
        <span className="course-index">{String(index+1).padStart(2,"0")} / {course.area}</span>
        <h2>{course.title}</h2>
        <p>{course.summary}</p>
      </article>)}
    </div>}
    {!loading && !error && !filtered.length && <p role="status">Nenhum curso publicado encontrado para os filtros selecionados.</p>}
  </section>;
}
