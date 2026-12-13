import {Route,Routes} from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import CourseDetailPage from "./pages/CourseDetailPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import QuickAccessPage from "./pages/QuickAccessPage.jsx";
import QuickServicePage from "./pages/QuickServicePage.jsx";
import EventsPage from "./pages/EventsPage.jsx";
import EventDetailPage from "./pages/EventDetailPage.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";

export default function App(){
  return <Routes><Route element={<SiteLayout/>}>
    <Route index element={<HomePage/>}/>
    <Route path="/cursos" element={<CatalogPage/>}/>
    <Route path="/cursos/:slug" element={<CourseDetailPage/>}/>
    <Route path="/conta" element={<AuthPage/>}/>
    <Route path="/acesso-rapido" element={<QuickAccessPage/>}/>
    <Route path="/acesso-rapido/:service" element={<QuickServicePage/>}/>
    <Route path="/eventos" element={<EventsPage/>}/>
    <Route path="/eventos/:slug" element={<EventDetailPage/>}/>
    <Route path="/unidades" element={<PlaceholderPage title="Unidades" eyebrow="A rede em todo lugar"/>}/>
    <Route path="/noticias" element={<PlaceholderPage title="Notícias" eyebrow="O que acontece na rede"/>}/>
    <Route path="/servicos" element={<QuickAccessPage/>}/>
    <Route path="*" element={<PlaceholderPage title="Página não encontrada" eyebrow="Erro 404"/>}/>
  </Route></Routes>;
}
