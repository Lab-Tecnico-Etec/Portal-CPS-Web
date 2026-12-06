import { useState } from "react";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import Vestibulinho from "./pages/Vestibulinho.jsx";
import Events from "./pages/Events.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import Account from "./pages/Account.jsx";
import QuickAccess from "./pages/QuickAccess.jsx";

const pages = [
  ["home", "Início", Home],
  ["cursos", "Cursos", Courses],
  ["vestibulinho", "Vestibulinho", Vestibulinho],
  ["eventos", "Eventos", Events],
  ["servicos", "Serviços", Services],
  ["contato", "Contato", Contact],
  ["conta", "Conta", Account],
  ["acesso-rapido", "Acesso rápido", QuickAccess],
];

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const ActivePage = pages.find(([id]) => id === currentPage)?.[2] ?? Home;

  function navigate(event, pageId) {
    event.preventDefault();
    setCurrentPage(pageId);
  }

  return (
    <>
      <a href="#conteudo">Pular para o conteúdo</a>
      <header>
        <div>
          <a href="#home" onClick={(event) => navigate(event, "home")}>
            Portal CPS
          </a>
        </div>
        <nav aria-label="Navegação principal">
          <ul>
            {pages.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={currentPage === id ? "page" : undefined}
                  onClick={(event) => navigate(event, id)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <ActivePage />

      <footer>
        <nav aria-label="Navegação do rodapé">
          <ul>
            {pages.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(event) => navigate(event, id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </footer>
    </>
  );
}
