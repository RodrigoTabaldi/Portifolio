import Image from "next/image";

const photos = [
  { file: "premiacao.png", alt: "Equipe do FASTcare na premiação do Desafio de Impacto Social da UFR" },
  { file: "apresentacao.png", alt: "Apresentação do FASTcare em evento da UFR" },
  { file: "evento.png", alt: "Participantes reunidos no Desafio de Impacto Social da UFR" },
  { file: "equipe.png", alt: "Integrantes da equipe do FASTcare reunidos no evento" },
  { file: "reuniao.png", alt: "Equipe do FASTcare reunida durante o desenvolvimento do projeto" },
];

export function FastcarePost() {
  return <section className="blog wrap section" id="blog" aria-labelledby="blog-title">
    <div className="projects-title"><div className="projects-kicker"><span />POSTAGENS<span /></div><h2 id="blog-title">Histórias e <em>conquistas</em></h2></div>
    <article className="fastcare-post">
      <div className="fastcare-post-copy">
        <span className="fastcare-post-label">FASTcare · Universidade Federal de Rondonópolis (UFR)</span>
        <h3>Uma conquista para o FASTcare</h3>
        <p>Muito feliz em compartilhar essa conquista com o FASTcare, projeto que desenvolvemos na Universidade Federal de Rondonópolis (UFR).</p>
        <p>O FASTcare é uma plataforma web voltada à orientação sobre a demência em idosos, com o objetivo de disponibilizar informações acessíveis para familiares e cuidadores.</p>
        <p>Tive a oportunidade de participar do desenvolvimento da plataforma em um trabalho interdisciplinar com as áreas de Fonoaudiologia e Terapia Ocupacional, unindo tecnologia e saúde para enfrentar um problema real da sociedade.</p>
        <p>Conquistar o 3º lugar nesse edital foi um reconhecimento muito especial para toda a equipe e mostrou como a tecnologia pode ir além do código e gerar impacto na vida das pessoas.</p>
        <p>Agradeço a todos que fizeram parte desse projeto!</p>
      </div>
      <div className="fastcare-post-gallery" aria-label="Fotos do projeto FASTcare">
        {photos.map((photo, index) => <a href={`/images/fastcare-evento/${photo.file}`} target="_blank" rel="noopener noreferrer" key={photo.file} aria-label={photo.alt}>
          <Image src={`/images/fastcare-evento/${photo.file}`} alt={photo.alt} fill quality={100} sizes={index === 0 ? "(max-width: 800px) 100vw, 1100px" : "(max-width: 800px) 70vw, 600px"} />
        </a>)}
      </div>
    </article>
  </section>;
}
