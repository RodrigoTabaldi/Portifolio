"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { projectTranslationsEn } from "@/data/project-translations-en";
import { LanguageFlag } from "@/components/language-flag";

const translations: Record<string, string> = {
  "Links rápidos": "Quick Links", "Conecte-se": "Connect", "Feito com intenção e código.": "Made with purpose and code.", "Voltar ao topo": "Back to top",
  "Pular para o conteúdo": "Skip to content", "Início": "Home", "Sobre": "About", "Experiência": "Experience", "Educação": "Education", "Projetos": "Projects", "Vamos conversar": "Let's talk", "Engenheiro de Software": "Software Engineer", "Focado em construir produtos de software escaláveis e aplicações web modernas.": "Focused on building scalable software products and modern web applications.", "✦   Inglês avançado": "✦   Advanced English", "Ver projetos": "View projects", "Ver currículo": "View résumé", "SOBRE": "ABOUT", "Construindo o": "Building the", "futuro": "future", "uma linha de cada vez": "one line at a time", "Trajetória": "Story", "Conhecimento técnico": "Technical expertise", "Desenvolvo produtos de software completos, da arquitetura de APIs e bancos de dados à criação de interfaces modernas.": "I build complete software products, from API and database architecture to modern interfaces.", "Escolho as ferramentas de acordo com as necessidades de cada projeto, buscando soluções sustentáveis e bem construídas.": "I choose tools based on each project's needs, focusing on maintainable and well-built solutions.", "Desenvolvimento": "Development", "Formação": "Education", "Projetos em destaque": "Featured projects", "Idiomas": "Languages", "Linguagens": "Languages", "Infraestrutura": "Infrastructure",
  "Sou ": "I'm ", ", desenvolvedor e estudante na Universidade Federal de Rondonópolis. Gosto de transformar problemas complexos em soluções claras, úteis e bem construídas.": ", a developer and student at the Federal University of Rondonópolis. I enjoy turning complex problems into clear, useful and well-built solutions.", "Na ": "At ", ", trabalho com desenvolvimento full stack e decisões técnicas, conectando APIs, dados e interfaces para criar produtos de software.": ", I work on full-stack development and technical decisions, connecting APIs, data and interfaces to build software products.", ", desenvolvo soluções internas e ajudo a manter a operação de tecnologia funcionando. Estou sempre aprendendo e buscando maneiras melhores de construir.": ", I develop internal solutions and help keep technology operations running. I'm always learning and looking for better ways to build.", "Ver currículo no LinkedIn": "View résumé on LinkedIn", "2026 — atual": "2026 — present", "Engenheiro de Software Full Stack · Cofundador": "Full-Stack Software Engineer · Co-founder", "Assistente de TI": "IT Assistant", "Estudante": "Student", "Desenvolvimento de aplicações e participação nas decisões técnicas de produto.": "Application development and technical product decisions.", "Soluções de software e suporte de TI para as necessidades da operação.": "Software solutions and IT support for operational needs.", "Formação e aprendizado contínuo em tecnologia e desenvolvimento de software.": "Education and continuous learning in technology and software development.", "APIs REST com C#, .NET e Clean Architecture": "REST APIs with C#, .NET and Clean Architecture", "Modelagem de dados com PostgreSQL e SQL Server": "Data modeling with PostgreSQL and SQL Server", "Integração de backends .NET com interfaces React e TypeScript": "Integration of .NET backends with React and TypeScript interfaces", "Decisões de arquitetura, stack e roadmap": "Architecture, stack and roadmap decisions", "Sistema interno de gestão de TI e estoque": "Internal IT and inventory management system", "Investigação e correção de falhas em sistemas corporativos": "Investigation and resolution of business system issues", "Suporte de software e infraestrutura para duas unidades": "Software and infrastructure support across two locations", "Melhorias funcionais a partir das demandas dos usuários": "Functional improvements based on user needs", "Universidade Federal de Rondonópolis (UFR)": "Federal University of Rondonópolis (UFR)", "Rondonópolis, Mato Grosso": "Rondonópolis, Mato Grosso, Brazil",
  "PROJETOS": "PROJECTS", "Trabalhos": "Selected", "selecionados": "work", "Uma seleção de projetos que transformam ideias em soluções reais, da arquitetura à experiência de uso.": "A selection of projects that turn ideas into real solutions, from architecture to user experience.", "Conhecer projeto": "Explore project", "Visitar projeto": "Visit project", "IA & Governança": "AI & Governance", "05 / BLOG": "05 / BLOG", "IDEIAS, APRENDIZADOS E PROCESSOS": "IDEAS, LEARNING AND PROCESS", "O que anda": "What's been", "na minha": "on my", "mente.": "mind.", "Um espaço para compartilhar descobertas sobre desenvolvimento, arquitetura e os desafios de construir software.": "A space to share discoveries about development, architecture and the challenges of building software.", "EM BREVE": "COMING SOON", "As primeiras publicações estão a caminho.": "The first posts are on their way.", "06 / CONTATO": "06 / CONTACT", "VAMOS CRIAR ALGO JUNTOS?": "LET'S BUILD SOMETHING TOGETHER", "TEM UMA IDEIA OU OPORTUNIDADE?": "HAVE AN IDEA OR OPPORTUNITY?", "Vamos fazer": "Let's make", "acontecer.": "it happen.", "FEITO COM INTENÇÃO E CÓDIGO.": "MADE WITH PURPOSE AND CODE.", "VOLTAR AO TOPO ↑": "BACK TO TOP ↑", "Rolar para sobre mim": "Scroll to about me", "Navegação principal": "Main navigation", "Rodrigo Tabaldi, início": "Rodrigo Tabaldi, home",
};

for (const project of projects) {
  const english = projectTranslationsEn[project.slug];
  if (!english) continue;
  translations[project.tagline] = english.tagline;
  translations[project.description] = english.description;
  translations[project.status] = english.status;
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

export function LanguageSwitcher() {
  const [language, setLanguage] = useState<"pt" | "en">("pt");
  const originals = useRef(new WeakMap<Text, string>());
  const attributes = useRef(new WeakMap<Element, Map<string, string>>());
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { if (localStorage.getItem("portfolio-language") === "en") setLanguage("en"); } catch { /* Storage is optional. */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  function chooseLanguage(value: "pt" | "en") {
    setLanguage(value);
    try { localStorage.setItem("portfolio-language", value); } catch { /* Storage is optional. */ }
  }
  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = language === "pt" ? "Rodrigo Tabaldi — Engenheiro de Software" : "Rodrigo Tabaldi — Software Engineer";
    const skip = document.querySelector(".skip");
    if (skip) skip.textContent = language === "pt" ? "Pular para o conteúdo" : "Skip to content";
    const root = document.querySelector("main");
    const header = document.querySelector("header.topbar");
    const footer = document.querySelector("footer.site-footer");
    for (const container of [header, root, footer]) {
      if (!container) continue;
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (node.parentElement?.closest(".language-switch, [data-localized]")) continue;
        if (!originals.current.has(node)) originals.current.set(node, node.data);
        const original = originals.current.get(node)!;
        const trimmed = original.trim();
        const translated = translations[original] ?? translations[trimmed] ?? (/Inglês avançado/.test(original) ? "✦   Advanced English" : undefined);
        node.data = language === "en" && translated ? original.replace(trimmed, translated) : original;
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
          const translated = translations[original] ?? original.replace("Logo do projeto ", "Logo of the project ").replace("Enviar e-mail para ", "Email ");
          element.setAttribute(name, language === "en" ? translated : original);
        }
      });
    }
  }, [language]);
  return <div className="language-switch" role="group" aria-label="Idioma / Language"><button type="button" onClick={() => chooseLanguage("pt")} aria-pressed={language === "pt"} lang="pt"><span className="language-flags"><LanguageFlag country="br" /></span><span>Português</span></button><button type="button" onClick={() => chooseLanguage("en")} aria-pressed={language === "en"} lang="en"><span className="language-flags"><LanguageFlag country="us" /></span><span>English</span></button></div>;
}
