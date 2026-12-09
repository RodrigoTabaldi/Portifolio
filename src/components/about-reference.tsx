import Image from "next/image";
import { ArrowUpRight, Bot, Box, Boxes, BrainCircuit, Cable, CircleCheck, FileSearch, FlaskConical, GitMerge, Layers3, Network, Puzzle, RefreshCw, ScanSearch, Settings2, Sparkles, Waypoints, type LucideIcon } from "lucide-react";

const conceptIcons: Record<string, LucideIcon> = {
  "REST APIs": Cable,
  "Clean Architecture": Layers3,
  SOLID: Box,
  "System Design": Network,
  "Arquitetura de Software": Boxes,
  "Testes Unitários": CircleCheck,
  "Testes de Integração": FlaskConical,
  "Injeção de Dependência": GitMerge,
  "Design Patterns": Puzzle,
  "CI/CD": RefreshCw,
  "Generative AI": Sparkles,
  LLMs: BrainCircuit,
  RAG: FileSearch,
  "AI Agents": Bot,
  "Fine-tuning": Settings2,
  "Context Engineering": ScanSearch,
  "Testes Unitários e de Integração": FlaskConical,
  "OpenAI Codex": Bot,
};

function ConceptIcon({ name }: { name: string }) {
  const Icon = conceptIcons[name] ?? Waypoints;
  return <Icon className="stack-icon concept-icon" aria-hidden="true" strokeWidth={1.6} />;
}

const jobs = [
  { period: "Março de 2026 — atual · Remoto", role: "Engenheiro de Software Full Stack · Cofundador", company: "Vitrine Software", description: "Desenvolvimento de produtos digitais e soluções de software para clientes, atuando na arquitetura de sistemas, implementação de funcionalidades e decisões estratégicas de tecnologia.", points: [
    "Desenvolvimento de aplicações web destinadas a uma base superior a 5.000 usuários, utilizando C#/.NET, Node.js, TypeScript e React.",
    "Desenvolvimento e integração de infraestrutura de pagamentos, envolvendo APIs, processamento de transações e fluxos comerciais.",
    "Construção de APIs REST aplicando Clean Architecture, SOLID e injeção de dependência, priorizando escalabilidade, segurança e manutenibilidade.",
    "Modelagem e integração de bancos de dados PostgreSQL e SQL Server, garantindo consistência e integridade das informações.",
    "Definição de arquitetura, stack tecnológica e roadmap de produtos, alinhando decisões técnicas aos objetivos de negócio.",
    "Revisão de código, refatoração e aplicação de boas práticas de engenharia, favorecendo a qualidade e a evolução contínua dos sistemas.",
  ] },
  { period: "Abril de 2026 — atual · Rondonópolis, MT", role: "Assistente de TI", company: "Elcop Engenharia", description: "Desenvolvimento de soluções de software corporativo, digitalização de processos internos, sustentação de sistemas empresariais e infraestrutura tecnológica.", points: [
    "Desenvolvimento de um sistema interno de gestão de TI e estoque, centralizando o controle de ativos, equipamentos e movimentações.",
    "Desenvolvimento de soluções e funcionalidades internas, contribuindo para a digitalização de processos e a eficiência operacional.",
    "Atuação no ciclo de desenvolvimento de software, abrangendo levantamento de requisitos, modelagem de dados, implementação, testes e manutenção.",
    "Sustentação do sistema corporativo TOTVS Fluig, investigando falhas e contribuindo para a continuidade dos processos empresariais.",
    "Atendimento Help Desk e suporte tecnológico a mais de 30 estações de trabalho em duas unidades operacionais, abrangendo sistemas, redes, conectividade e infraestrutura de TI.",
  ] },
];
const groups = [
  { name: "Backend & Architecture", items: [["C#/.NET", "dotnet", "#9b80ee"], ["Node.js", "nodedotjs", "#76c36a"], ["NestJS", "nestjs", "#e84f6d"], ["TypeScript", "typescript", "#3178c6"], ["Python", "python", "#ffd343"], ["PHP", "php", "#8993be"], ["REST APIs", "", ""], ["Clean Architecture", "", ""], ["SOLID", "", ""], ["System Design", "", ""], ["Arquitetura de Software", "", ""], ["Testes Unitários e de Integração", "", ""]] },
  { name: "Frontend", items: [["React", "react", "#61dafb"], ["Next.js", "nextdotjs", "#fff"], ["TypeScript", "typescript", "#3178c6"], ["JavaScript", "javascript", "#f7df1e"], ["Tailwind CSS", "tailwindcss", "#38bdf8"]] },
  { name: "Cloud, Data & DevOps", items: [["PostgreSQL", "postgresql", "#6fa8dc"], ["SQL Server", "microsoftsqlserver-original", "#db7777"], ["MySQL", "mysql", "#5a9abd"], ["Redis", "redis", "#e85c50"], ["MongoDB", "mongodb", "#47a248"], ["Kafka", "apachekafka", "#fff"], ["RabbitMQ", "rabbitmq", "#ff9a42"], ["AWS", "amazonwebservices-original", "#ff9900"], ["Azure", "azure-original", "#0078d4"], ["Docker", "docker", "#2496ed"], ["CI/CD", "", ""], ["GitHub Actions", "githubactions", "#63a6ff"], ["Linux", "linux", "#e5e5e5"], ["Git", "git", "#f05032"]] },
  { name: "Artificial Intelligence", items: [["LLMs", "", ""], ["RAG", "", ""], ["AI Agents", "", ""], ["MCP", "modelcontextprotocol", "#ddd"], ["OpenAI Codex", "openai", "#e5e5e5"], ["Claude", "claude", "#d7a68b"], ["Claude Code", "claude", "#d7a68b"]] },
];

export function AboutReference() {
  return <section className="reference-about section wrap" id="sobre">
    <div className="projects-title"><div className="projects-kicker"><span />SOBRE<span /></div><h2>Construindo o <em>futuro</em><br />uma linha de cada vez</h2></div>
    <span id="stack" className="about-anchor" /><span id="experiencia" className="about-anchor" /><div className="about-tabs"><a className="story-tab" href="#experiencia">Trajetória</a><a className="skills-tab" href="#stack">Skills</a></div><div className="reference-story"><article className="story-card"><p>Sou Rodrigo Tabaldi, engenheiro de software com foco em Backend e Full Stack, atuando no desenvolvimento de aplicações web, arquitetura de sistemas e soluções digitais para necessidades reais de negócio.</p><p>Desenvolvo aplicações web com C#/.NET, Node.js, TypeScript e React, com experiência em infraestrutura de pagamentos, integrações, sistemas destinados a mais de 5.000 usuários e soluções corporativas voltadas à digitalização de processos e à eficiência operacional.</p><p>Tenho interesse especial por backend, arquitetura de software e desenvolvimento de produtos. Gosto de aprender na prática e trabalhar em projetos que me desafiem tecnicamente.</p><a href="https://www.linkedin.com/in/rodrigotabaldi/" target="_blank" rel="noreferrer">Ver currículo no LinkedIn <ArrowUpRight size={16} /></a></article><div className="reference-timeline">{jobs.map(job => <article className="reference-job" key={job.company}><div className="job-meta">{job.period} <span>•</span> {job.role}</div><h3>{job.company}</h3><p>{job.description}</p><ul className="job-points">{job.points.map(point => <li key={point}>{point}</li>)}</ul></article>)}</div></div><div className="skills-block"><div className="story-card skill-intro"><h3>Conhecimento técnico</h3><p>Atuo no desenvolvimento de sistemas web, com foco em backend, arquitetura de software e desenvolvimento full stack. Minha experiência inclui plataformas de e-commerce, infraestrutura de pagamentos, sistemas de gestão empresarial e integração entre serviços.</p><p>Trabalho principalmente com C#/.NET, Node.js, TypeScript e React, além de bancos de dados relacionais e não relacionais, mensageria, computação em nuvem e automação de processos.</p><p>Também aprofundo meus conhecimentos em inteligência artificial generativa, LLMs, agentes de IA, RAG e System Design, buscando ampliar minha capacidade de desenvolver diferentes tipos de sistemas e aplicações.</p><p>Inglês avançado.</p></div><div className="reference-skills">{groups.map(group => <article key={group.name}><h3>{group.name}</h3><div className="reference-skill-list">{group.items.map(([name, icon, color]) => <div key={name}>{!icon ? <ConceptIcon name={name} /> : name === "C#" || name === "Python" ? <Image className="stack-icon-image" src={`/technology-icons/${name === "C#" ? "csharp-original" : "python-original"}.svg`} alt="" width={18} height={18} /> : <span aria-hidden="true" className="stack-icon" style={{ backgroundColor: color, maskImage: `url(/technology-icons/${icon}.svg)`, WebkitMaskImage: `url(/technology-icons/${icon}.svg)` }} />}<span>{name}</span></div>)}</div></article>)}</div></div>
  </section>;
}
