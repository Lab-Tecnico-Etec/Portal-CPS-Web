import { useEffect, useMemo, useState } from "react";
import { fallbackData } from "./data/fallbackData";
import { loadCollection } from "./services/portalApi";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import AdminPanel from "./components/AdminPanel";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ConnectPage from "./pages/ConnectPage";
import MemorialPage from "./pages/MemorialPage";

export default function App() {
  const [data, setData] = useState(fallbackData);

  useEffect(() => {
    let active = true;

    Promise.all(
      ["projects", "units", "events", "opportunities", "courses"].map(
        async (name) => [name, await loadCollection(name)],
      ),
    ).then((entries) => {
      if (active) setData(Object.fromEntries(entries));
    });

    return () => {
      active = false;
    };
  }, []);

  const path = window.location.pathname;
  const slug = path.startsWith("/showcase/")
    ? decodeURIComponent(path.slice("/showcase/".length))
    : "";

  const page = useMemo(() => {
    if (slug) return <ProjectDetailPage slug={slug} projects={data.projects} />;
    if (path === "/admin") return <AdminPanel />;
    if (path === "/showcase") {
      return (
        <CollectionPage
          title="Projetos em destaque"
          eyebrow="SHOWCASE"
          description="Conheça experiências e criações demonstrativas do ensino técnico."
          items={data.projects}
          type="projects"
        />
      );
    }
    if (path === "/descubra") {
      return (
        <CollectionPage
          title="Descubra unidades"
          eyebrow="UNIDADES"
          description="Uma visão demonstrativa de unidades e seus contextos."
          items={data.units}
        />
      );
    }
    if (path === "/eventos") {
      return (
        <CollectionPage
          title="Eventos"
          eyebrow="AGENDA"
          description="Exemplos de atividades e encontros para a comunidade."
          items={data.events}
        />
      );
    }
    if (path === "/cursos") {
      return (
        <CollectionPage
          title="Cursos"
          eyebrow="FORMAÇÃO"
          description="Consulte cursos demonstrativos. Confirme sempre a oferta e as informações nos canais oficiais."
          items={data.courses}
        />
      );
    }
    if (path === "/oportunidades") {
      return (
        <CollectionPage
          title="Oportunidades"
          eyebrow="CONEXÕES"
          description="Exemplos de chamadas e oportunidades. Confirme sempre a fonte oficial."
          items={data.opportunities}
        />
      );
    }
    if (path === "/conecta") return <ConnectPage />;
    if (path === "/memorial") return <MemorialPage />;

    return <HomePage projects={data.projects} />;
  }, [path, slug, data]);

  return (
    <main className="page-shell">
      <SiteHeader />
      {page}
      <SiteFooter />
    </main>
  );
}
