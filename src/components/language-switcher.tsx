"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { projectTranslationsEn } from "@/data/project-translations-en";
import { projectFacts, projectSummaries } from "@/data/project-facts";
import { LanguageFlag } from "@/components/language-flag";
import { german, germanProjectSummaries, germanProjectDetails } from "@/data/german";

const translations: Record<string, string> = {
  "Links rápidos": "Quick Links", "Conecte-se": "Connect", "Feito com intenção e código.": "Made with purpose and code.", "Voltar ao topo": "Back to top",
  "Pular para o conteúdo": "Skip to content", "Início": "Home", "Sobre": "About", "Experiência": "Experience", "Educação": "Education", "Projetos": "Projects", "Vamos conversar": "Let's talk", "Engenheiro de Software": "Software Engineer", "Focado em construir produtos de software escaláveis e aplicações web modernas.": "Focused on building scalable software products and modern web applications.", "✦   Inglês avançado": "✦   Advanced English", "Ver projetos": "View projects", "Ver currículo": "View résumé", "SOBRE": "ABOUT", "Construindo o": "Building the", "futuro": "future", "uma linha de cada vez": "one line at a time", "Trajetória": "Story", "Conhecimento técnico": "Technical expertise", "Desenvolvo produtos de software completos, da arquitetura de APIs e bancos de dados à criação de interfaces modernas.": "I build complete software products, from API and database architecture to modern interfaces.", "Escolho as ferramentas de acordo com as necessidades de cada projeto, buscando soluções sustentáveis e bem construídas.": "I choose tools based on each project's needs, focusing on maintainable and well-built solutions.", "Desenvolvimento": "Development", "Formação": "Education", "Projetos em destaque": "Featured projects", "Idiomas": "Languages", "Linguagens": "Languages", "Infraestrutura": "Infrastructure",
  "Sou ": "I'm ", ", desenvolvedor e estudante na Universidade Federal de Rondonópolis. Gosto de transformar problemas complexos em soluções claras, úteis e bem construídas.": ", a developer and student at the Federal University of Rondonópolis. I enjoy turning complex problems into clear, useful and well-built solutions.", "Na ": "At ", ", trabalho com desenvolvimento full stack e decisões técnicas, conectando APIs, dados e interfaces para criar produtos de software.": ", I work on full-stack development and technical decisions, connecting APIs, data and interfaces to build software products.", ", desenvolvo soluções internas e ajudo a manter a operação de tecnologia funcionando. Estou sempre aprendendo e buscando maneiras melhores de construir.": ", I develop internal solutions and help keep technology operations running. I'm always learning and looking for better ways to build.", "Ver currículo no LinkedIn": "View résumé on LinkedIn", "2026 — atual": "2026 — present", "Engenheiro de Software Full Stack · Cofundador": "Full-Stack Software Engineer · Co-founder", "Assistente de TI": "IT Assistant", "Estudante": "Student", "Desenvolvimento de aplicações e participação nas decisões técnicas de produto.": "Application development and technical product decisions.", "Soluções de software e suporte de TI para as necessidades da operação.": "Software solutions and IT support for operational needs.", "Formação e aprendizado contínuo em tecnologia e desenvolvimento de software.": "Education and continuous learning in technology and software development.", "APIs REST com C#, .NET e Clean Architecture": "REST APIs with C#, .NET and Clean Architecture", "Modelagem de dados com PostgreSQL e SQL Server": "Data modeling with PostgreSQL and SQL Server", "Integração de backends .NET com interfaces React e TypeScript": "Integration of .NET backends with React and TypeScript interfaces", "Decisões de arquitetura, stack e roadmap": "Architecture, stack and roadmap decisions", "Sistema interno de gestão de TI e estoque": "Internal IT and inventory management system", "Investigação e correção de falhas em sistemas corporativos": "Investigation and resolution of business system issues", "Suporte de software e infraestrutura para duas unidades": "Software and infrastructure support across two locations", "Melhorias funcionais a partir das demandas dos usuários": "Functional improvements based on user needs", "Universidade Federal de Rondonópolis (UFR)": "Federal University of Rondonópolis (UFR)", "Rondonópolis, Mato Grosso": "Rondonópolis, Mato Grosso, Brazil",
  "PROJETOS": "PROJECTS", "Trabalhos": "Selected", "selecionados": "work", "Uma seleção de projetos que transformam ideias em soluções reais, da arquitetura à experiência de uso.": "A selection of projects that turn ideas into real solutions, from architecture to user experience.", "Conhecer projeto": "Explore project", "Visitar projeto": "Visit project", "IA & Governança": "AI & Governance", "05 / BLOG": "05 / BLOG", "IDEIAS, APRENDIZADOS E PROCESSOS": "IDEAS, LEARNING AND PROCESS", "O que anda": "What's been", "na minha": "on my", "mente.": "mind.", "Um espaço para compartilhar descobertas sobre desenvolvimento, arquitetura e os desafios de construir software.": "A space to share discoveries about development, architecture and the challenges of building software.", "EM BREVE": "COMING SOON", "As primeiras publicações estão a caminho.": "The first posts are on their way.", "06 / CONTATO": "06 / CONTACT", "VAMOS CRIAR ALGO JUNTOS?": "LET'S BUILD SOMETHING TOGETHER", "TEM UMA IDEIA OU OPORTUNIDADE?": "HAVE AN IDEA OR OPPORTUNITY?", "Vamos fazer": "Let's make", "acontecer.": "it happen.", "FEITO COM INTENÇÃO E CÓDIGO.": "MADE WITH PURPOSE AND CODE.", "VOLTAR AO TOPO ↑": "BACK TO TOP ↑", "Rolar para sobre mim": "Scroll to about me", "Navegação principal": "Main navigation", "Rodrigo Tabaldi, início": "Rodrigo Tabaldi, home",
};

for (const project of projects) {
  translations[`Visitar site de ${project.name}`] = `Visit ${project.name} website`;
  const english = projectTranslationsEn[project.slug];
  if (!english) continue;
  translations[project.tagline] = english.tagline;
  translations[project.description] = english.description;
  translations[project.status] = english.status;
  if (project.slug === "atlas") translations[project.name] = "Morphology Atlas of the Federal University of Rondonópolis (UFR)";
}

Object.assign(translations, {
  "POSTAGENS": "POSTS", "Histórias e": "Stories &", "conquistas": "achievements", "Uma conquista para o FASTcare": "A milestone for FASTcare", "FASTcare · Universidade Federal de Rondonópolis (UFR)": "FASTcare · Federal University of Rondonópolis (UFR)",
  "Muito feliz em compartilhar essa conquista com o FASTcare, projeto que desenvolvemos na Universidade Federal de Rondonópolis (UFR).": "I'm delighted to share this milestone for FASTcare, a project we developed at the Federal University of Rondonópolis (UFR).",
  "O FASTcare é uma plataforma web voltada à orientação sobre a demência em idosos, com o objetivo de disponibilizar informações acessíveis para familiares e cuidadores.": "FASTcare is a web platform offering accessible guidance about dementia in older adults for families and caregivers.",
  "Tive a oportunidade de participar do desenvolvimento da plataforma em um trabalho interdisciplinar com as áreas de Fonoaudiologia e Terapia Ocupacional, unindo tecnologia e saúde para enfrentar um problema real da sociedade.": "I had the opportunity to help develop the platform through interdisciplinary work with speech-language pathology and occupational therapy, bringing technology and healthcare together to address a real social challenge.",
  "Conquistar o 3º lugar nesse edital foi um reconhecimento muito especial para toda a equipe e mostrou como a tecnologia pode ir além do código e gerar impacto na vida das pessoas.": "Winning third place in this competition was a special recognition for the whole team and showed how technology can go beyond code and make a difference in people's lives.",
  "Agradeço a todos que fizeram parte desse projeto!": "Thank you to everyone who was part of this project!",
  "Fotos do projeto FASTcare": "FASTcare project photos",
  "Equipe do FASTcare na premiação do Desafio de Impacto Social da UFR": "FASTcare team at the UFR Social Impact Challenge awards",
  "Apresentação do FASTcare em evento da UFR": "FASTcare presentation at a UFR event",
  "Participantes reunidos no Desafio de Impacto Social da UFR": "Participants at the UFR Social Impact Challenge",
  "Integrantes da equipe do FASTcare reunidos no evento": "FASTcare team members at the event",
  "Equipe do FASTcare reunida durante o desenvolvimento do projeto": "FASTcare team meeting during project development",
  "Desenvolvimento de sistemas web, arquitetura de software e infraestrutura de pagamentos.": "Web systems development, software architecture, and payment infrastructure.",
  "Português nativo · Inglês avançado · Alemão básico": "Native Portuguese · Advanced English · Basic German",
  "Português nativo": "Native Portuguese",
  "Inglês avançado": "Advanced English",
  "Alemão básico": "Basic German",
  "Backend e Engenharia de Software": "Backend & Software Engineering",
  "Bancos de Dados e Mensageria": "Databases & Messaging",
  "Cloud, DevOps e Infraestrutura": "Cloud, DevOps & Infrastructure",
  "Inteligência Artificial": "Artificial Intelligence",
  "Arquitetura de Software": "Software Architecture",
  "Testes Unitários": "Unit Testing",
  "Testes de Integração": "Integration Testing",
  "Testes Unitários e de Integração": "Unit and Integration Testing",
  "Injeção de Dependência": "Dependency Injection",
  "Desenvolvo aplicações web com C#/.NET, Node.js, TypeScript e React, com experiência em infraestrutura de pagamentos, integrações, sistemas destinados a mais de 5.000 usuários e soluções corporativas voltadas à digitalização de processos e à eficiência operacional.": "I develop web applications with C#/.NET, Node.js, TypeScript, and React, with experience in payment infrastructure, integrations, systems intended for more than 5,000 users, and enterprise solutions focused on process digitization and operational efficiency.",
  "Atuo no desenvolvimento de sistemas web, com foco em backend, arquitetura de software e desenvolvimento full stack. Minha experiência inclui plataformas de e-commerce, infraestrutura de pagamentos, sistemas de gestão empresarial e integração entre serviços.": "I develop web systems with a focus on backend, software architecture, and full-stack development. My experience includes e-commerce platforms, payment infrastructure, enterprise management systems, and service integration.",
  "Trabalho principalmente com C#/.NET, Node.js, TypeScript e React, além de bancos de dados relacionais e não relacionais, mensageria, computação em nuvem e automação de processos.": "I work primarily with C#/.NET, Node.js, TypeScript, and React, as well as relational and non-relational databases, messaging, cloud computing, and process automation.",
  "Também aprofundo meus conhecimentos em inteligência artificial generativa, LLMs, agentes de IA, RAG e System Design, buscando ampliar minha capacidade de desenvolver diferentes tipos de sistemas e aplicações.": "I also deepen my knowledge of generative AI, LLMs, AI agents, RAG, and system design to broaden my ability to develop different kinds of systems and applications.",
  "Inglês avançado.": "Advanced English.",
  "Sou Rodrigo Tabaldi, engenheiro de software com foco em Backend e Full Stack, atuando no desenvolvimento de aplicações web, arquitetura de sistemas e soluções digitais para necessidades reais de negócio.": "I'm Rodrigo Tabaldi, a software engineer focused on backend and full-stack development, building web applications, system architectures, and digital solutions for real business needs.",
  "Na Vitrine Software, atuo como cofundador e engenheiro de software, desenvolvendo aplicações com C#/.NET, Node.js, TypeScript e React, incluindo integrações, infraestrutura de pagamentos e sistemas destinados a uma base superior a 5.000 usuários.": "At Vitrine Software, I work as a co-founder and software engineer, developing applications with C#/.NET, Node.js, TypeScript, and React, including integrations, payment infrastructure, and systems intended for a base of over 5,000 users.",
  "Na Elcop Engenharia, desenvolvo soluções de software corporativo, contribuindo para a digitalização de processos internos, a eficiência operacional e a sustentação de sistemas empresariais.": "At Elcop Engenharia, I develop enterprise software solutions that support internal process digitization, operational efficiency, and business systems.",
  "Tenho interesse especial por backend, arquitetura de software e desenvolvimento de produtos. Gosto de aprender na prática e trabalhar em projetos que me desafiem tecnicamente.": "I'm particularly interested in backend development, software architecture, and product development. I enjoy learning by doing and working on technically challenging projects.",
  "Março de 2026 — atual · Remoto": "March 2026 — Present · Remote",
  "Abril de 2026 — atual · Rondonópolis, MT": "April 2026 — Present · Rondonópolis, MT, Brazil",
  "Desenvolvimento de produtos digitais e soluções de software para clientes, atuando na arquitetura de sistemas, implementação de funcionalidades e decisões estratégicas de tecnologia.": "Development of digital products and software solutions for clients, working on system architecture, feature implementation, and strategic technology decisions.",
  "Desenvolvimento de aplicações web destinadas a uma base superior a 5.000 usuários, utilizando C#/.NET, Node.js, TypeScript e React.": "Development of web applications intended for a base of over 5,000 users, using C#/.NET, Node.js, TypeScript, and React.",
  "Desenvolvimento e integração de infraestrutura de pagamentos, envolvendo APIs, processamento de transações e fluxos comerciais.": "Development and integration of payment infrastructure, including APIs, transaction processing, and commercial workflows.",
  "Construção de APIs REST aplicando Clean Architecture, SOLID e injeção de dependência, priorizando escalabilidade, segurança e manutenibilidade.": "Building REST APIs with Clean Architecture, SOLID, and dependency injection, prioritizing scalability, security, and maintainability.",
  "Modelagem e integração de bancos de dados PostgreSQL e SQL Server, garantindo consistência e integridade das informações.": "Design and integration of PostgreSQL and SQL Server databases, ensuring data consistency and integrity.",
  "Definição de arquitetura, stack tecnológica e roadmap de produtos, alinhando decisões técnicas aos objetivos de negócio.": "Defining architecture, technology stacks, and product roadmaps, aligning technical decisions with business objectives.",
  "Revisão de código, refatoração e aplicação de boas práticas de engenharia, favorecendo a qualidade e a evolução contínua dos sistemas.": "Code review, refactoring, and engineering practices that support system quality and continuous improvement.",
  "Desenvolvimento de soluções de software corporativo, digitalização de processos internos, sustentação de sistemas empresariais e infraestrutura tecnológica.": "Development of enterprise software, digitization of internal processes, and support for business systems and technology infrastructure.",
  "Desenvolvimento de um sistema interno de gestão de TI e estoque, centralizando o controle de ativos, equipamentos e movimentações.": "Development of an internal IT and inventory management system, centralizing assets, equipment, and movements.",
  "Desenvolvimento de soluções e funcionalidades internas, contribuindo para a digitalização de processos e a eficiência operacional.": "Development of internal solutions and features, supporting process digitization and operational efficiency.",
  "Atuação no ciclo de desenvolvimento de software, abrangendo levantamento de requisitos, modelagem de dados, implementação, testes e manutenção.": "Work across the software development lifecycle, including requirements, data modeling, implementation, testing, and maintenance.",
  "Sustentação do sistema corporativo TOTVS Fluig, investigando falhas e contribuindo para a continuidade dos processos empresariais.": "Support for the TOTVS Fluig enterprise system, investigating issues and helping maintain business continuity.",
  "Atendimento Help Desk e suporte tecnológico a mais de 30 estações de trabalho em duas unidades operacionais, abrangendo sistemas, redes, conectividade e infraestrutura de TI.": "Help desk and technology support for over 30 workstations across two operational sites, covering systems, networks, connectivity, and IT infrastructure.",
});

Object.assign(translations, { "4 mil": "4,000", "Clientes": "Customers", "Plataformas": "Platforms", "Premiado": "Award-winning", "Medicina": "Medicine", "Destaques do projeto": "Project highlights", "Tecnologias": "Technologies", "Sobre o projeto": "About the project" });
translations["Postagens"] = "Posts";
for (const summary of Object.values(projectSummaries)) translations[summary.pt] = summary.en;
for (const facts of Object.values(projectFacts)) for (const fact of facts) {
  translations[fact.value] = fact.valueEn;
  translations[fact.label] = fact.labelEn;
}

const projectHighlights: Record<string, string[]> = {
  vistora: ["Organization isolation with EF Core filters and PostgreSQL Row-Level Security.", "Asynchronous PDF generation with RabbitMQ and a .NET worker.", "Role-based access, S3-compatible evidence storage and electronic acceptance."],
  triar: ["Browser-based SQLite persisted in IndexedDB for individual use without an account.", "ASP.NET Core API with JWT, PostgreSQL and shared Redis cache.", "Custom questionnaires, weighted scoring and Excel history export."],
  voytek: ["Policy evaluation with ALLOW, DENY or HUMAN_APPROVAL decisions.", "Shadow Mode evaluates and records requests without performing external actions.", "Modular monolith with identity, agents, goals, limits and auditing."],
  kronos: ["Comparison of the Avalanche and Snowball debt repayment strategies.", "Firebase by default, with an optional NestJS API using PostgreSQL and Redis.", "Calculators and recommendations based on local TypeScript rules."],
  fastcare: ["Interactive navigation by stage, contextual tips and illustrations.", "A 20-item observation checklist with selection held in React state.", "Expandable glossary, references and keyboard-accessible controls."],
  atlas: ["15 topic routes organized using a reusable template.", "Searchable glossary with filters for Cytology, Histology, Embryology and Anatomy.", "Typed content and local images sized for the catalog and topic pages."],
};
for (const project of projects) project.highlights.forEach((highlight, index) => {
  const english = projectHighlights[project.slug]?.[index] ?? projectTranslationsEn[project.slug]?.features[index];
  if (english) translations[highlight] = english;
});

for (const project of projects) {
  if (project.slug === "atlas") german[project.name] = "Morphologieatlas der Bundesuniversität Rondonópolis (UFR)";
  german[`Visitar site de ${project.name}`] = `Website von ${project.name} besuchen`;
  german[`Tela inicial do projeto ${project.name}`] = `Startseite des Projekts ${project.name}`;
  const summary = projectSummaries[project.slug];
  const details = germanProjectDetails[project.slug];
  if (summary && germanProjectSummaries[project.slug]) german[summary.pt] = germanProjectSummaries[project.slug];
  if (details) {
    german[project.description] = details.description;
    german[project.status] = details.status;
    project.highlights.forEach((highlight, index) => { if (details.highlights[index]) german[highlight] = details.highlights[index]; });
  }
}

export function LanguageSwitcher() {
  const [language, setLanguage] = useState<"pt" | "en" | "de">("pt");
  const originals = useRef(new WeakMap<Text, string>());
  const attributes = useRef(new WeakMap<Element, Map<string, string>>());
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { const saved = localStorage.getItem("portfolio-language"); if (saved === "en" || saved === "de") setLanguage(saved); } catch { /* Storage is optional. */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  function chooseLanguage(value: "pt" | "en" | "de") {
    setLanguage(value);
    try { localStorage.setItem("portfolio-language", value); } catch { /* Storage is optional. */ }
  }
  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : language;
    document.title = language === "pt" ? "Rodrigo Tabaldi — Engenheiro de Software" : language === "de" ? "Rodrigo Tabaldi — Softwareentwickler" : "Rodrigo Tabaldi — Software Engineer";
    const skip = document.querySelector(".skip");
    if (skip) skip.textContent = language === "pt" ? "Pular para o conteúdo" : language === "de" ? "Zum Inhalt springen" : "Skip to content";
    const root = document.querySelector("main");
    const header = document.querySelector("header.topbar");
    const footer = document.querySelector("footer.site-footer");
    const containers = [header, root, footer].filter((container): container is Element => container !== null);
    const translate = () => { for (const container of containers) {
      if (!container) continue;
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (node.parentElement?.closest(".language-switch, [data-localized]")) continue;
        if (!originals.current.has(node)) originals.current.set(node, node.data);
        const original = originals.current.get(node)!;
        const trimmed = original.trim();
        const dictionary = language === "de" ? german : translations;
        const translated = dictionary[original] ?? dictionary[trimmed];
        node.data = language !== "pt" && translated ? original.replace(trimmed, translated) : original;
      }
      container.querySelectorAll("[aria-label], [title], img[alt]").forEach(element => {
        if (element.closest("[data-localized]")) return;
        let saved = attributes.current.get(element);
        if (!saved) { saved = new Map(); attributes.current.set(element, saved); }
        for (const name of ["aria-label", "title", "alt"]) {
          const value = element.getAttribute(name);
          if (value === null) continue;
          if (!saved.has(name)) saved.set(name, value);
          const original = saved.get(name)!;
          const translated = language === "de" ? german[original] ?? original.replace("Enviar e-mail para ", "E-Mail an ") : translations[original] ?? original.replace("Logo do projeto ", "Logo of the project ").replace("Enviar e-mail para ", "Email ");
          element.setAttribute(name, language !== "pt" ? translated : original);
        }
      });
    } };
    translate();
    const observer = new MutationObserver(translate);
    containers.forEach(container => observer.observe(container, { childList: true, subtree: true }));
    return () => observer.disconnect();
  }, [language]);
  return <div className="language-switch" role="group" aria-label="Idioma / Language / Sprache"><button type="button" onClick={() => chooseLanguage("pt")} aria-pressed={language === "pt"} lang="pt"><span className="language-flags"><LanguageFlag country="br" /></span><span>Português</span></button><button type="button" onClick={() => chooseLanguage("en")} aria-pressed={language === "en"} lang="en"><span className="language-flags"><LanguageFlag country="us" /></span><span>English</span></button><button type="button" onClick={() => chooseLanguage("de")} aria-pressed={language === "de"} lang="de"><span className="language-flags"><LanguageFlag country="de" /></span><span>Deutsch</span></button></div>;
}
