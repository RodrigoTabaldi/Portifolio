type Fact = { value: string; label: string; valueEn: string; labelEn: string };

export const projectSummaries: Record<string, { pt: string; en: string }> = {
  "57brasil": { pt: "Loja online de autopeças com catálogo por veículo, carrinho, cotação de frete e infraestrutura para pagamentos e processamento de pedidos.", en: "Online auto parts store with a vehicle-based catalog, cart, shipping quotes, and infrastructure for payments and order processing." },
  vistora: { pt: "Plataforma para imobiliárias gerenciarem vistorias de entrada e saída, com checklists, fotos e laudos para acompanhar mudanças nos imóveis.", en: "A platform for real estate companies to manage move-in and move-out inspections, with checklists, photos, and reports to track property changes." },
  triar: { pt: "Triagem fonoaudiológica na web e no aplicativo, desenvolvida em parceria com a Universidade Federal de Rondonópolis (UFR).", en: "Web and mobile speech-language screening, developed in partnership with the Federal University of Rondonópolis (UFR)." },
  voytek: { pt: "Plataforma de governança para agentes de IA no setor financeiro, com políticas, limites, auditoria e aprovação humana para decisões rastreáveis.", en: "A governance platform for AI agents in finance, with policies, limits, auditing, and human approval for traceable decisions." },
  kronos: { pt: "Gestão financeira para pessoas e pequenos negócios, com fluxo de caixa, relatórios, simulações e comparação de estratégias para quitar dívidas.", en: "Financial management for individuals and small businesses, with cash flow, reports, simulations, and debt repayment strategy comparisons." },
  fastcare: { pt: "Site de orientação sobre demência em idosos para familiares e cuidadores, premiado pela Universidade Federal de Rondonópolis (UFR).", en: "A dementia guidance website for families and caregivers, recognized by the Federal University of Rondonópolis (UFR)." },
  atlas: { pt: "Atlas de morfologia criado em parceria com Medicina da Universidade Federal de Rondonópolis (UFR).", en: "A morphology atlas created in partnership with the medical program at the Federal University of Rondonópolis (UFR)." },
};

export const projectFacts: Record<string, Fact[]> = {
  "57brasil": [
    { value: "4 mil", label: "Clientes da loja online", valueEn: "4,000", labelEn: "Online store customers" },
    { value: "Loja online", label: "Busca por veículo e frete", valueEn: "Online store", labelEn: "Vehicle search and shipping" },
  ],
  vistora: [
    { value: "Multiempresa", label: "Dados por organização", valueEn: "Multi-tenant", labelEn: "Data by organization" },
    { value: "Laudos", label: "Geração em segundo plano", valueEn: "Reports", labelEn: "Background generation" },
  ],
  triar: [
    { value: "Em uso", label: "Usuários em todo o Brasil", valueEn: "In use", labelEn: "Users across Brazil" },
    { value: "Parceria", label: "Fonoaudiologia da Universidade Federal de Rondonópolis (UFR)", valueEn: "Partnership", labelEn: "Speech-language pathology program at the Federal University of Rondonópolis (UFR)" },
  ],
  voytek: [
    { value: "Governança", label: "Políticas para agentes de IA", valueEn: "Governance", labelEn: "AI agent policies" },
    { value: "Supervisão", label: "Aprovação humana", valueEn: "Oversight", labelEn: "Human approval" },
  ],
  kronos: [
    { value: "Finanças", label: "Pessoas e pequenos negócios", valueEn: "Finance", labelEn: "People and small businesses" },
    { value: "Planejamento", label: "Estratégias para dívidas", valueEn: "Planning", labelEn: "Debt strategies" },
  ],
  fastcare: [
    { value: "Premiado", label: "Parceria com Fonoaudiologia da Universidade Federal de Rondonópolis (UFR)", valueEn: "Award-winning", labelEn: "Partnership with speech-language pathology at the Federal University of Rondonópolis (UFR)" },
    { value: "Em uso", label: "Cuidadores e instituições de saúde", valueEn: "In use", labelEn: "Caregivers and healthcare institutions" },
  ],
  atlas: [
    { value: "Em uso", label: "Estudantes da área da saúde", valueEn: "In use", labelEn: "Health science students" },
    { value: "Parceria", label: "Medicina da Universidade Federal de Rondonópolis (UFR)", valueEn: "Partnership", labelEn: "Medical program at the Federal University of Rondonópolis (UFR)" },
  ],
};
