"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { education, type EducationCategory, type EducationItem } from "@/data/education";

type Language = "pt" | "en";
type Filter = "all" | EducationCategory;
const filters: { id: Filter; pt: string; en: string }[] = [
  { id: "all", pt: "Todos", en: "All" },
  { id: "academic", pt: "Formação Acadêmica", en: "Academic Education" },
  { id: "technology", pt: "Tecnologia", en: "Technology" },
  { id: "ai", pt: "Inteligência Artificial", en: "Artificial Intelligence" },
  { id: "management", pt: "Gestão", en: "Management" },
  { id: "languages", pt: "Idiomas", en: "Languages" },
];

function EducationCard({ item, language }: { item: EducationItem; language: Language }) {
  return <article className={`education-card${item.category === "academic" ? " education-degree" : ""}`}>
    <div className="education-card-header">
      <div className="education-logo"><Image src={`/education/${item.logo}`} alt="" width={116} height={60} /></div>
      <div><p className="education-institution">{typeof item.institution === "string" ? item.institution : item.institution[language]}</p><h3>{item.title[language]}</h3></div>
    </div>
    {item.date && <p className="education-date">{item.date[language]}</p>}
    <p className="education-description">{item.description[language]}</p>
    {item.skills.length > 0 && <ul className="education-skills" aria-label={language === "pt" ? "Competências" : "Skills"}>{item.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>}
    {item.credential && <p className="education-credential">{language === "pt" ? "Código da credencial" : "Credential ID"}: <span>{item.credential}</span></p>}
    {item.url && <a className="education-link" href={item.url} target="_blank" rel="noreferrer">{language === "pt" ? "Ver credencial" : "View credential"} <ArrowUpRight size={15} /></a>}
  </article>;
}

export function Education() {
  const [filter, setFilter] = useState<Filter>("all");
  const [language, setLanguage] = useState<Language>("pt");
  useEffect(() => {
    const sync = () => setLanguage(document.documentElement.lang === "en" ? "en" : "pt");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);
  const visible = education.filter(item => filter === "all" || item.category === filter);
  return <section className="education-section section wrap" id="educacao" aria-labelledby="education-title" data-localized>
    <div className="projects-title"><div className="projects-kicker"><span />{language === "pt" ? "APRENDIZADO CONTÍNUO" : "CONTINUOUS LEARNING"}<span /></div><h2 id="education-title">{language === "pt" ? <>Educação e <em>certificações</em></> : <>Education &amp; <em>certifications</em></>}</h2><p>{language === "pt" ? "Uma trajetória de aprendizado que conecta fundamentos, tecnologia e prática." : "A learning journey connecting foundations, technology and practice."}</p></div>
    <div className="education-filters" role="group" aria-label={language === "pt" ? "Filtrar por categoria" : "Filter by category"}>{filters.map(option => <button type="button" key={option.id} aria-pressed={filter === option.id} onClick={() => setFilter(option.id)}>{option[language]}</button>)}</div>
    <div className="education-grid">{visible.map(item => <EducationCard key={item.id} item={item} language={language} />)}</div>
  </section>;
}
