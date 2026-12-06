const demoProjects = [
  {
    slug: "horta-inteligente",
    title: "Horta inteligente",
    summary: "Monitoramento experimental de umidade para cultivo escolar.",
    category: "Tecnologia e sustentabilidade",
    unit_name: "Unidade demonstrativa",
    authors: "Equipe fictícia A",
    description: "Projeto demonstrativo fictício para validar a experiência.",
    is_demo: true,
  },
  {
    slug: "mobilidade-acessivel",
    title: "Mobilidade acessível",
    summary: "Estudo de protótipo para orientação em espaços públicos.",
    category: "Design e impacto social",
    unit_name: "Unidade demonstrativa",
    authors: "Equipe fictícia B",
    description: "Estudo demonstrativo; não representa solução homologada.",
    is_demo: true,
  },
  {
    slug: "laboratorio-criativo",
    title: "Laboratório criativo",
    summary: "Experimentos de fabricação digital e prototipagem.",
    category: "Computação gráfica",
    unit_name: "Unidade demonstrativa",
    authors: "Equipe fictícia C",
    description: "Conteúdo fictício de demonstração.",
    is_demo: true,
  },
];

export const fallbackData = {
  projects: demoProjects,
  units: [
    {
      slug: "unidade-demonstrativa",
      name: "Unidade demonstrativa",
      city: "São Paulo",
      description: "Cadastro fictício.",
      is_demo: true,
    },
  ],
  events: [
    {
      slug: "mostra-projetos-demo",
      title: "Mostra de projetos (demonstração)",
      summary: "Exemplo de evento, não é chamada real.",
      starts_at: "Data a definir",
      location: "Local demonstrativo",
      is_demo: true,
    },
  ],
  opportunities: [
    {
      slug: "desafio-inovacao-demo",
      title: "Desafio de inovação (demonstração)",
      summary: "Exemplo de oportunidade, não é chamada real.",
      organization: "Organização demonstrativa",
      deadline: "Prazo a definir",
      is_demo: true,
    },
  ],
  courses: [
    {
      slug: "desenvolvimento-sistemas-demo",
      name: "Desenvolvimento de Sistemas (demonstração)",
      area: "Tecnologia",
      modality: "Presencial",
      level: "Técnico",
      description: "Registro fictício para demonstração.",
      is_demo: true,
    },
  ],
};
