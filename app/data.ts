export const data = {
  name: "Luiza Rodrigues",
  role: "Desenvolvedora de Software",
  location: "Fortaleza, CE",
  email: "luiza.oceanoufc@gmail.com",
  linkedin: "https://www.linkedin.com/in/luiza-lopes-8051141a7/",
  github: "https://github.com/luizarodrigues98",
  bio: "Desenvolvedora full stack apaixonada por backend, com foco em Ruby on Rails e experiência com Node.js e TypeScript. Experiência real em produtos SaaS, APIs REST, testes automatizados e entregas contínuas.",

  experiences: [
    {
      company: "Infinite Quasar",
      role: "Desenvolvedora de Software Ruby on Rails",
      period: "Ago 2025 — Presente",
      location: "Remoto",
      project: "Bico Bom — marketplace de serviços locais",
      highlights: [
        "Desenvolvo e mantenho o Bico Bom, plataforma SaaS que conecta prestadores de serviços a clientes locais",
        "Frontend com Next.js App Router (SSR/SSG) para performance e SEO",
        "Integração de pagamentos via MercadoPago e notificações push com Firebase",
        "Sistema de avaliações e reputação de prestadores",
        "TDD com RSpec mantendo cobertura acima de 85%",
        "CI/CD com GitHub Actions e containerização com Docker",
      ],
    },
    {
      company: "Nobe",
      role: "Desenvolvedora de Software Ruby on Rails",
      period: "Abr 2025 — Ago 2025",
      location: "Remoto",
      project: null,
      highlights: [
        "Redução de 20% no tempo de carregamento via otimizações em consultas SQL",
        "APIs RESTful com autenticação JWT e integração com Stripe",
        "TDD com RSpec atingindo 90% de cobertura de código",
      ],
    },
    {
      company: "Rebase",
      role: "Desenvolvedora de Software",
      period: "Fev 2023 — Jan 2025",
      location: "São Paulo, SP (Remoto)",
      project: null,
      highlights: [
        "Redução de latência em 30% com otimizações de queries e índices no PostgreSQL",
        "TDD e BDD com RSpec — 85% de cobertura, 40% menos incidências em produção",
        "APIs RESTful no backend, React e Vue.js no frontend",
        "Pipelines CI/CD com GitHub Actions — de dias para horas no tempo de release",
      ],
    },
  ],

  skills: [
    { category: "Backend", items: ["Ruby on Rails", "Node.js", "APIs REST", "TDD / BDD", "RSpec"] },
    { category: "Frontend", items: ["Next.js", "React", "Vue.js", "JavaScript", "TypeScript"] },
    { category: "Banco de Dados", items: ["PostgreSQL", "MySQL", "SQL"] },
    { category: "DevOps", items: ["Docker", "Git", "GitHub Actions", "CI/CD", "AWS"] },
    { category: "Integrações", items: ["Stripe", "MercadoPago", "Firebase", "JWT"] },
    { category: "Metodologias", items: ["Scrum", "Kanban", "Pair Programming", "Code Review"] },
  ],

  education: [
    {
      institution: "Universidade Nove de Julho (UNINOVE)",
      degree: "Análise e Desenvolvimento de Sistemas",
      period: "Jan 2023 — Presente",
      description:
        "Formação focada em desenvolvimento de software, com disciplinas de algoritmos, estruturas de dados, bancos de dados, engenharia de software e metodologias ágeis.",
    },
    {
      institution: "Campus Code",
      degree: "Bootcamp Fullstack Ruby on Rails",
      period: "Jul 2022 — Jan 2023",
      description:
        "Formação intensiva com certificação em Ruby on Rails. Programa com foco em boas práticas, TDD desde o primeiro dia, pair programming, code review, Git avançado e vivência em time simulando ambiente real de produto.",
    },
    {
      institution: "Universidade Federal do Ceará (UFC)",
      degree: "Bacharelado em Oceanografia",
      period: "Jan 2017 — Jan 2021",
      description:
        "Formação interdisciplinar que desenvolveu raciocínio analítico, resolução de problemas complexos e pensamento científico — habilidades diretamente aplicáveis ao desenvolvimento de software.",
    },
  ],
};
