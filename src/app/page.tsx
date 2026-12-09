import Image from "next/image";
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { ProjectShowcase } from "@/components/project-showcase";
import { AboutReference } from "@/components/about-reference";
import { Education } from "@/components/education";
import { LanguageSwitcher } from "@/components/language-switcher";
import { LanguageFlag } from "@/components/language-flag";
import { MinimalistHeroCopy, MinimalistHeroPortrait } from "@/components/ui/minimalist-hero";

export default function Home() {
  return <>
    <a className="skip" href="#conteudo">Pular para o conteúdo</a>
    <header className="topbar wrap"><a className="brand" href="#inicio" aria-label="Rodrigo Tabaldi, início"><span className="terminal-mark">›_</span> RT<span>.</span></a><nav aria-label="Navegação principal"><a href="#inicio">Início</a><a href="#experiencia">Experiência</a><a href="#stack">Skills</a><a href="#projetos">Projetos</a><a href="#educacao">Educação</a><a href="#blog">Blog</a></nav><div className="nav-social"><a href="https://www.linkedin.com/in/rodrigotabaldi/" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="https://github.com/RodrigoTabaldi" aria-label="GitHub"><Github size={17}/></a><a href="mailto:rodrigotabaldi01@gmail.com" aria-label="Enviar e-mail para rodrigotabaldi01@gmail.com" title="rodrigotabaldi01@gmail.com"><Mail size={17}/></a><a href="https://wa.me/5566996308666" target="_blank" rel="noreferrer" aria-label="WhatsApp: +55 66 99630-8666" title="WhatsApp: +55 66 99630-8666"><MessageCircle size={17}/></a></div><a className="header-contact" href="#contato">Vamos conversar <ArrowUpRight size={16} /></a><LanguageSwitcher /></header>
    <main id="conteudo"><section className="hero wrap" id="inicio"><MinimalistHeroCopy><h1 data-localized>Rodrigo Tabaldi<span>.</span></h1><p className="hero-lead"><b>Engenheiro de Software</b> · Backend & Full Stack</p><p className="hero-description">Desenvolvimento de sistemas web, arquitetura de software e infraestrutura de pagamentos.</p><p className="hero-english"><span><LanguageFlag country="br" /><span>Português nativo</span></span><span><LanguageFlag country="us" /><span>Inglês avançado</span></span><span><LanguageFlag country="de" /><span>Alemão básico</span></span></p><div className="hero-actions"><a className="button-primary" href="#projetos">Ver projetos <ArrowUpRight size={16}/></a><a className="button-secondary" href="https://www.linkedin.com/in/rodrigotabaldi/" target="_blank" rel="noreferrer">Ver currículo <ArrowUpRight size={16}/></a></div><div className="hero-technologies">{[{name:"C#",icon:"csharp-original"},{name:".NET",icon:"dotnetcore-original"},{name:"Python",icon:"python-original"},{name:"React",icon:"react-original"},{name:"TypeScript",icon:"typescript-original"},{name:"Node.js",icon:"nodejs-original"},{name:"Nest.js",icon:"nestjs-original"},{name:"PHP",icon:"php-original"}].map(tech => <div key={tech.name}><Image src={'/technology-icons/' + tech.icon + '.svg'} alt="" width={37} height={37}/><span>{tech.name}</span></div>)}</div></MinimalistHeroCopy><MinimalistHeroPortrait><Image src="/images/rodrigo-retrato-suave-v2.png" alt="Rodrigo Tabaldi" fill priority sizes="(max-width: 800px) 90vw, 40vw" /></MinimalistHeroPortrait><a className="scroll-cue" href="#sobre" aria-label="Rolar para sobre mim"><span/></a></section>
      <AboutReference />

      <ProjectShowcase />
      <Education />
      <section className="blog wrap section" id="blog"><h2>Postagens</h2></section>
      <section className="contact" id="contato"><div className="wrap"><div className="section-label light"><span>06 / CONTATO</span><span>VAMOS CRIAR ALGO JUNTOS?</span></div><p className="eyebrow">TEM UMA IDEIA OU OPORTUNIDADE?</p><h2>Vamos fazer<br /><em>acontecer.</em> <span>↗</span></h2><div className="contact-bottom"><a className="email" href="mailto:rodrigotabaldi01@gmail.com">rodrigotabaldi01@gmail.com <ArrowUpRight size={22} /></a><div><a href="https://github.com/RodrigoTabaldi" target="_blank" rel="noreferrer"><Github size={17} /> GitHub ↗</a><a href="https://www.linkedin.com/in/rodrigotabaldi/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn ↗</a><a href="https://wa.me/5566996308666" target="_blank" rel="noreferrer">WhatsApp ↗</a></div></div></div></section>
    </main>
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer-grid">
          <div className="site-footer-about">
            <a className="brand" href="#inicio" aria-label="Rodrigo Tabaldi, início"><span className="terminal-mark">›_</span> RT<span>.</span></a>
            <p>Focado em construir produtos de software escaláveis e aplicações web modernas.</p>
          </div>
          <nav className="site-footer-nav" aria-label="Links rápidos">
            <h2>Links rápidos</h2>
            <a href="#inicio">Início</a><a href="#sobre">Sobre</a><a href="#stack">Skills</a><a href="#projetos">Projetos</a><a href="#educacao">Educação</a>
          </nav>
          <div className="site-footer-connect">
            <h2>Conecte-se</h2>
            <a href="https://www.linkedin.com/in/rodrigotabaldi/" target="_blank" rel="noreferrer"><span><Linkedin size={17} aria-hidden="true" /></span>rodrigotabaldi</a>
            <a href="https://github.com/RodrigoTabaldi" target="_blank" rel="noreferrer"><span><Github size={17} aria-hidden="true" /></span>RodrigoTabaldi</a>
            <a href="mailto:rodrigotabaldi01@gmail.com"><span><Mail size={17} aria-hidden="true" /></span>rodrigotabaldi01@gmail.com</a>
            <a href="https://wa.me/5566996308666" target="_blank" rel="noreferrer"><span><MessageCircle size={17} aria-hidden="true" /></span>WhatsApp</a>
          </div>
        </div>
        <div className="site-footer-bottom"><span>© 2026 Rodrigo Tabaldi</span><span>Feito com intenção e código.</span><a href="#inicio">Voltar ao topo <ArrowUp size={15} aria-hidden="true" /></a></div>
      </div>
    </footer>
  </>;
}

