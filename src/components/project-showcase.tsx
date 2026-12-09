import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { projects } from "@/data/projects";
import { projectFacts, projectSummaries } from "@/data/project-facts";

export function ProjectShowcase() {
  return (
    <section className="work section" id="projetos">
      <div className="wrap">
        <div className="projects-title"><div className="projects-kicker"><span />PROJETOS<span /></div><h2>Trabalhos <em>selecionados</em></h2><p>Uma seleção de projetos que transformam ideias em soluções reais, da arquitetura à experiência de uso.</p></div>
        <div className="project-cards">
          {projects.map(project => {
            const facts = projectFacts[project.slug] ?? [];
            return <details className="project-tile" key={project.slug}>
              <summary>
                <div className="tile-image"><Image src={project.image} alt={`Tela inicial do projeto ${project.name}`} fill sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 30vw" /><span className="tile-category">{project.category}</span></div>
                <div className="tile-body">
                  <div className="tile-title"><div className={`tile-logo tile-logo-${project.slug}`}>{project.cover ? <Image src={project.slug === "57brasil" ? "/github/57brasil/71b34581d67c5ecc.png" : project.cover} alt="" fill sizes={project.slug === "vistora" ? "96px" : "48px"} quality={90} /> : <span>{project.name.charAt(0)}</span>}</div><div><h3>{project.name}</h3>{project.website && <a className="tile-website" href={project.website} target="_blank" rel="noreferrer"><Globe size={12} aria-hidden="true" />{new URL(project.website).hostname}</a>}</div>{project.website ? <a className="tile-arrow" href={project.website} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site de ${project.name}`}><ArrowUpRight size={17} aria-hidden="true" /></a> : <span className="tile-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>}</div>
                  <p>{projectSummaries[project.slug]?.pt ?? project.description}</p>
                  <div className="tile-tags tile-preview-tags">{project.stack.slice(0, 3).map(item => <span key={item}>{item}</span>)}{project.stack.length > 3 && <span>+{project.stack.length - 3}</span>}</div>
                  {facts.length > 0 && <div className="tile-facts">{facts.map(fact => <div className="tile-fact" key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</div>}
                </div>
              </summary>
              <div className="tile-details"><h4>Sobre o projeto</h4><p>{project.description}</p><h4>Destaques do projeto</h4><ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul><h4>Tecnologias</h4><div className="tile-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div><p>{project.status}</p><div className="project-links"><a href={`https://github.com/RodrigoTabaldi/${project.repo}`} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>{project.website && <a href={project.website} target="_blank" rel="noreferrer">Visitar projeto <ArrowUpRight size={16} /></a>}</div>{project.website && <a className="tile-domain" href={project.website} target="_blank" rel="noreferrer">{new URL(project.website).hostname} <ArrowUpRight size={13} /></a>}</div>
            </details>;
          })}
        </div>
      </div>
    </section>
  );
}
