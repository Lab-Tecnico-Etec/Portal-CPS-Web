const navigationItems = [
  { href: "/showcase", label: "Projetos" },
  { href: "/descubra", label: "Unidades" },
  { href: "/eventos", label: "Eventos" },
  { href: "/oportunidades", label: "Oportunidades" },
  { href: "/cursos", label: "Cursos" },
  { href: "/conecta", label: "Conecta" },
  { href: "/memorial", label: "Memorial" },
  { href: "/admin", label: "Painel" },
];

export default function SiteHeader() {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Portal CPS início">
        <span className="brand-mark">P</span>
        <span>PORTAL<span className="brand-muted"> CPS</span></span>
      </a>
      <nav aria-label="Navegação principal">
        {navigationItems.map((item) => (
          <a href={item.href} key={item.href}>{item.label}</a>
        ))}
      </nav>
      <span className="prototype-label">Protótipo acadêmico independente</span>
    </header>
  );
}
