"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { education, type EducationCategory, type EducationItem } from "@/data/education";
import { germanEducation } from "@/data/german";

type Language = "pt" | "en" | "de";
type Filter = "all" | EducationCategory;
const filters: { id: Filter; pt: string; en: string; de: string }[] = [
  { id: "all", pt: "Todos", en: "All", de: "Alle" },
  { id: "academic", pt: "Formação Acadêmica", en: "Academic Education", de: "Studium" },
  { id: "technology", pt: "Tecnologia", en: "Technology", de: "Technologie" },
  { id: "ai", pt: "Inteligência Artificial", en: "Artificial Intelligence", de: "Künstliche Intelligenz" },
  { id: "management", pt: "Gestão", en: "Management", de: "Management" },
  { id: "languages", pt: "Idiomas", en: "Languages", de: "Sprachen" },
];
const skillLabels: Record<string, { pt: string; de: string }> = {
  "Computer Science": { pt: "Ciência da Computação", de: "Informatik" },
  Algorithms: { pt: "Algoritmos", de: "Algorithmen" },
  Programming: { pt: "Programação", de: "Programmierung" },
  "Software Development": { pt: "Desenvolvimento de Software", de: "Softwareentwicklung" },
  Cybersecurity: { pt: "Segurança Cibernética", de: "Cybersicherheit" },
  "Information Security": { pt: "Segurança da Informação", de: "Informationssicherheit" },
  "Generative AI": { pt: "IA Generativa", de: "Generative KI" },
  "Artificial Intelligence": { pt: "Inteligência Artificial", de: "Künstliche Intelligenz" },
  "AI Ethics": { pt: "Ética em IA", de: "KI-Ethik" },
  "Responsible AI": { pt: "IA Responsável", de: "Verantwortungsvolle KI" },
  "Data Privacy": { pt: "Privacidade de Dados", de: "Datenschutz" },
  "Project Management": { pt: "Gestão de Projetos", de: "Projektmanagement" },
  Agile: { pt: "Ágil", de: "Agil" },
  English: { pt: "Inglês", de: "Englisch" },
  Communication: { pt: "Comunicação", de: "Kommunikation" },
};

function EducationCard({ item, language }: { item: EducationItem; language: Language }) {
  const translated = language === "de" ? germanEducation[item.id] : undefined;
  const baseLanguage = language === "de" ? "en" : language;
  return <article className={`education-card${item.category === "academic" ? " education-degree" : ""}`}>
    <div className="education-card-header">
      <div className="education-logo"><Image src={`/education/${item.logo}`} alt="" width={116} height={60} /></div>
      <div><p className="education-institution">{translated?.institution ?? (typeof item.institution === "string" ? item.institution : item.institution[baseLanguage])}</p><h3>{translated?.title ?? item.title[baseLanguage]}</h3></div>
    </div>
    {item.date && <p className="education-date">{translated?.date ?? item.date[baseLanguage]}</p>}
    <p className="education-description">{translated?.description ?? item.description[baseLanguage]}</p>
    {item.skills.length > 0 && <ul className="education-skills" aria-label={language === "pt" ? "Competências" : language === "de" ? "Kompetenzen" : "Skills"}>{item.skills.map(skill => <li key={skill}>{language === "en" ? skill : skillLabels[skill]?.[language] ?? skill}</li>)}</ul>}
    {item.credential && <p className="education-credential">{language === "pt" ? "Código da credencial" : language === "de" ? "Zertifikatsnummer" : "Credential ID"}: <span>{item.credential}</span></p>}
    {item.url && <a className="education-link" href={item.url} target="_blank" rel="noreferrer">{language === "pt" ? "Ver credencial" : language === "de" ? "Zertifikat ansehen" : "View credential"} <ArrowUpRight size={15} /></a>}
  </article>;
}

export function Education() {
  const [filter, setFilter] = useState<Filter>("all");
  const [language, setLanguage] = useState<Language>("pt");
  useEffect(() => {
    const sync = () => setLanguage(document.documentElement.lang === "en" ? "en" : document.documentElement.lang === "de" ? "de" : "pt");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);
  const visible = education.filter(item => filter === "all" || item.category === filter);
  return <section className="education-section section wrap" id="educacao" aria-labelledby="education-title" data-localized>
    <div className="projects-title"><div className="projects-kicker"><span />{language === "pt" ? "APRENDIZADO CONTÍNUO" : language === "de" ? "KONTINUIERLICHES LERNEN" : "CONTINUOUS LEARNING"}<span /></div><h2 id="education-title">{language === "pt" ? <>Educação e <em>certificações</em></> : language === "de" ? <>Ausbildung und <em>Zertifikate</em></> : <>Education &amp; <em>certifications</em></>}</h2><p>{language === "pt" ? "Uma trajetória de aprendizado que conecta fundamentos, tecnologia e prática." : language === "de" ? "Ein Lernweg, der Grundlagen, Technologie und Praxis verbindet." : "A learning journey connecting foundations, technology and practice."}</p></div>
    <div className="education-filters" role="group" aria-label={language === "pt" ? "Filtrar por categoria" : language === "de" ? "Nach Kategorie filtern" : "Filter by category"}>{filters.map(option => <button type="button" key={option.id} aria-pressed={filter === option.id} onClick={() => setFilter(option.id)}>{option[language]}</button>)}</div>
    <div className="education-grid">{visible.map(item => <EducationCard key={item.id} item={item} language={language} />)}</div>
  </section>;
}
