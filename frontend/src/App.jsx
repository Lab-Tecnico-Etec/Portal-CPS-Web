import {Route,Routes} from "react-router-dom";
import SiteLayout from "./components/SiteLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";

export default function App(){
  return <Routes><Route element={<SiteLayout/>}>
    <Route index element={<HomePage/>}/>
    <Route path="/cursos" element={<CatalogPage/>}/>
    <Route path="/conta" element={<AuthPage/>}/>
    <Route path="/unidades" element={<PlaceholderPage title="Unidades" eyebrow="A rede em todo lugar"/>}/>
    <Route path="/eventos" element={<PlaceholderPage title="Eventos" eyebrow="Encontros e experiências"/>}/>
    <Route path="/noticias" element={<PlaceholderPage title="Notícias" eyebrow="O que acontece na rede"/>}/>
    <Route path="/servicos" element={<PlaceholderPage title="Serviços" eyebrow="Acesso rápido"/>}/>
    <Route path="*" element={<PlaceholderPage title="Página não encontrada" eyebrow="Erro 404"/>}/>
  </Route></Routes>;
}
