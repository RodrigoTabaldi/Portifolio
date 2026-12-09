import githubProjects from "./github-projects.json";

export type Category = "Todos" | "Full Stack" | "Frontend" | "IA & Governança" | "Software";
export type Project = {
  slug: string;
  name: string;
  title: string;
  category: Exclude<Category, "Todos">;
  tagline: string;
  description: string;
  image: string;
  cover?: string;
  coverLabel?: string;
  imageLabel: string;
  stack: string[];
  highlights: string[];
  status: string;
  repo: string;
  website?: string;
  accent: string;
};

const featuredProjects: Project[] = [
  {
    slug: "57brasil",
    name: "57 Brasil Autopeças",
    title: "57 Brasil · Loja de autopeças",
    category: "Full Stack",
    tagline: "Uma loja online de autopeças com 4 mil clientes.",
    description: "Loja online completa de autopeças com 4 mil clientes. Reúne busca de peças por veículo, carrinho e cotação de frete, com infraestrutura preparada para pagamentos e processamento de pedidos.",
    image: "/images/57brasil-capa.png",
    cover: "/github/57brasil/71b34581d67c5ecc.png",
    coverLabel: "Identidade visual",
    imageLabel: "Página inicial do projeto",
    stack: ["Next.js", "React", "TypeScript", "ASP.NET", ".NET", "PostgreSQL", "Redis", "RabbitMQ", "Docker"],
    highlights: ["Infraestrutura de pagamentos com adaptador Mercado Pago, webhook e worker para processamento assíncrono.", "Catálogo com busca por veículo, carrinho e cotação de frete via Melhor Envio.", "Administração autenticada e reserva transacional de estoque implementada como serviço interno."],
    status: "Em desenvolvimento. Checkout e fluxo comercial completo ainda não estão disponíveis; imagens e valores são demonstrativos.",
    repo: "57brasil",
    website: "https://57brasil.com.br",
    accent: "#e64832",
  },
  {
    slug: "vistora",
    name: "Vistora",
    title: "Vistora · SaaS para vistorias imobiliárias",
    category: "Full Stack",
    tagline: "Vistorias organizadas. Do imóvel ao laudo.",
    description:
      "Plataforma para imobiliárias organizarem vistorias de entrada e saída, reunindo imóveis, checklists e fotos em um só lugar. Gera laudos e permite acompanhar as alterações entre vistorias, com acesso separado para cada empresa.",
    image: "/images/vistora.png",
    cover: "/images/vistora-logo.png",
    coverLabel: "Identidade visual",
    imageLabel: "Interface do projeto",
    stack: ["Next.js", ".NET", "PostgreSQL", "RabbitMQ"],
    highlights: [
      "Isolamento por organização com filtros do EF Core e Row-Level Security no PostgreSQL.",
      "Geração assíncrona de PDFs com RabbitMQ e um worker .NET.",
      "Controle de acesso por perfis, evidências em armazenamento compatível com S3 e aceite eletrônico.",
    ],
    status:
      "Em desenvolvimento. O aceite eletrônico é um registro da aplicação; não é uma assinatura digital certificada.",
    repo: "VistoraSaas",
    accent: "#91aaff",
  },
  {
    slug: "triar",
    name: "Triar",
    title: "Triar · Triagem fonoaudiológica multiplataforma",
    category: "Full Stack",
    tagline: "Triagem guiada, na web e no aplicativo.",
    description:
      "Ferramenta de triagem desenvolvida em parceria com o curso de Fonoaudiologia da Universidade Federal de Rondonópolis (UFR) e já utilizada no Brasil. Reúne questionários, pontuação e histórico na web e em aplicativo, com modos individual e em grupo para apoiar o acompanhamento.",
    image: "/images/triar.png",
    cover: "/images/triar-logo.png",
    coverLabel: "Identidade visual",
    imageLabel: "Interface do projeto",
    stack: ["C#", ".NET MAUI", "React", "SQLite"],
    highlights: [
      "SQLite no navegador, persistido em IndexedDB, para o modo individual sem conta.",
      "API ASP.NET Core com JWT, PostgreSQL e cache compartilhado em Redis.",
      "Questionários personalizáveis, pontuação ponderada e exportação de histórico em Excel.",
    ],
    status:
      "Protótipo acadêmico em desenvolvimento. O catálogo não tem validação clínica e os resultados são educacionais.",
    repo: "TriarCompleto",
    accent: "#c5b4ec",
  },
  {
    slug: "voytek",
    name: "Voytek",
    title: "Voytek · Fintech com agentes de IA",
    category: "IA & Governança",
    tagline: "Autonomia de agentes, com limites claros.",
    description:
      "Plataforma de governança para agentes de IA no contexto financeiro. Avalia solicitações conforme políticas e limites definidos, registra as decisões e permite exigir aprovação humana, dando mais controle e rastreabilidade à atuação dos agentes.",
    image: "/images/voytek.png",
    cover: "/images/voytek-logo.png",
    coverLabel: "Identidade visual",
    imageLabel: "Interface do projeto",
    stack: [".NET", "React", "TypeScript", "PostgreSQL"],
    highlights: [
      "Avaliação de políticas com decisões ALLOW, DENY ou HUMAN_APPROVAL.",
      "Shadow Mode para avaliar e registrar solicitações sem executar ações externas.",
      "Monólito modular com identidade, agentes, objetivos, limites e auditoria.",
    ],
    status:
      "MVP em desenvolvimento. Os budgets são lógicos: não há custódia de dinheiro, pagamentos ou execução externa de tarefas.",
    repo: "FintechVoytek",
    accent: "#c5f277",
  },
  {
    slug: "kronos",
    name: "Kronos",
    title: "Kronos · Gestão financeira para decisões melhores",
    category: "Full Stack",
    tagline: "Clareza para decidir sobre as finanças.",
    description:
      "Sistema de gestão financeira para pessoas e pequenos negócios acompanharem transações e fluxo de caixa. Reúne relatórios, simulações e planejamento de dívidas, permitindo comparar estratégias de pagamento e tomar decisões com mais clareza.",
    image: "/images/kronos-home.png",
    imageLabel: "Identidade visual",
    stack: ["React", "TypeScript", "NestJS", "Firebase"],
    highlights: [
      "Comparação das estratégias Avalanche e Bola de Neve para pagamento de dívidas.",
      "Firebase no modo padrão e API opcional NestJS com PostgreSQL e Redis.",
      "Calculadoras e recomendações calculadas por regras locais em TypeScript.",
    ],
    status:
      "MVP em desenvolvimento. A implantação em nuvem e o fluxo distribuído completo ainda não estão validados no README.",
    repo: "Kronos",
    website: "https://kronosgestaofinanceira.vercel.app/",
    accent: "#e2c07b",
  },
  {
    slug: "fastcare",
    name: "FASTcare",
    title: "FASTcare · Tecnologia a serviço de quem cuida",
    category: "Frontend",
    tagline: "Informação acessível para quem cuida.",
    description:
      "Premiado pela Universidade Federal de Rondonópolis (UFR), o FASTcare é um site de orientação sobre demência em idosos, criado em parceria com o curso de Fonoaudiologia da UFR para apoiar familiares e cuidadores. Apresenta os sete estágios da escala FAST com orientações práticas, checklist e glossário, sendo utilizado por cuidadores e instituições de saúde no Brasil.",
    image: "/images/fastcare-home.png",
    cover: "/images/fastcare-logo.png",
    coverLabel: "Identidade visual",
    imageLabel: "Ilustração do projeto",
    stack: ["Next.js", "React", "TypeScript", "CSS"],
    highlights: [
      "Navegação interativa por estágios, dicas contextuais e ilustrações.",
      "Checklist de observação com 20 itens e seleção mantida em estado React.",
      "Glossário expansível, referências e controles acessíveis por teclado.",
    ],
    status:
      "Projeto educacional. O checklist não determina diagnóstico nem substitui avaliação profissional.",
    repo: "FASTcare",
    website: "https://fastcare-nine.vercel.app/",
    accent: "#edb990",
  },
  {
    slug: "atlas",
    name: "Atlas de Morfologia da Universidade Federal de Rondonópolis (UFR)",
    title: "Atlas da Universidade Federal de Rondonópolis (UFR) · Plataforma visual de ensino em morfologia",
    category: "Frontend",
    tagline: "Conhecimento que ganha forma.",
    description:
      "Atlas digital de morfologia desenvolvido em parceria com o curso de Medicina da Universidade Federal de Rondonópolis (UFR) e já utilizado por estudantes. Reúne um catálogo visual e um glossário pesquisável para apoiar o estudo de Citologia, Histologia, Embriologia e Anatomia.",
    image: "/images/atlas.png",
    cover: "/images/atlas-cover.png",
    coverLabel: "Capa do projeto",
    imageLabel: "Interface do projeto",
    stack: ["React", "TypeScript", "React Router", "CSS"],
    highlights: [
      "15 rotas de tópicos organizadas em um template reutilizável.",
      "Glossário com busca e filtros por Citologia, Histologia, Embriologia e Anatomia.",
      "Conteúdo tipado e imagens locais em tamanhos adequados ao catálogo e às páginas.",
    ],
    status:
      "Em desenvolvimento. Conteúdos dos tópicos estão sendo produzidos e revisados; ainda não há PDFs de exercícios publicados.",
    repo: "Atlas-Morfologia-UFR",
    website: "https://atlasmorfologiaufr.vercel.app/",
    accent: "#a5ccc0",
  },
];

export const projects: Project[] = [
  ...featuredProjects.map(project => {
    const imported = githubProjects.find(entry => entry.repo === project.repo);
    return { ...project, website: project.website ?? (imported?.website || undefined) };
  }),
];
