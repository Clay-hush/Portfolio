const asset = (name) => import.meta.env.BASE_URL + "media/" + name;

export const D = {
  photo: {
    src: asset("foto.jpg"),
    alt: "Foto de Clayverth Escorcio",
  },
  about: [
    "Sou estudante de Análise e Desenvolvimento de Sistemas (ADS) e tenho interesse em desenvolvimento de soluções digitais, inteligência artificial e automação. Gosto de transformar ideias em projetos funcionais, unindo criatividade, raciocínio e atenção aos detalhes.",
    "Ao longo da minha formação, venho construindo uma base em HTML, CSS, JavaScript, React e Python, utilizo ferramentas como Git, GitHub e Figma. Desenvolvo projetos acadêmicos para colocar esses conhecimentos em ação, como o StudyFlow, uma plataforma de organização de estudos.",
    "Meu foco é unir lógica de programação e design para criar aplicações que realmente façam a diferença no dia a dia.",
  ],
  techs: [
    {
      svg: '<svg width="56" height="56" viewBox="0 0 64 64" role="img" aria-label="Python"><path fill="#3776ab" d="M31.5 4C20 4 21 9 21 9v6h11v2H16S8 16 8 31.5 15 47 15 47h5v-7s-.3-7 7-7h11s7 .1 7-6.5V13S46.5 4 31.5 4z"/><circle cx="26" cy="10" r="2.2" fill="#fff"/><path fill="#ffd43b" d="M32.5 60c11.5 0 10.5-5 10.5-5v-6H32v-2h16s8 1 8-14.5S49 17 49 17h-5v7s.3 7-7 7H26s-7-.1-7 6.5V51s-1 9 13.5 9z"/><circle cx="38" cy="54" r="2.2" fill="#fff"/></svg>',
      name: "Python",
    },
    {
      svg: '<svg width="56" height="56" viewBox="-12 -12 24 24" role="img" aria-label="React"><g fill="none" stroke="#61dafb" stroke-width="1"><ellipse rx="10" ry="4"/><ellipse rx="10" ry="4" transform="rotate(60)"/><ellipse rx="10" ry="4" transform="rotate(120)"/></g><circle r="1.8" fill="#61dafb"/></svg>',
      name: "React",
    },
    {
      svg: '<svg width="56" height="56" viewBox="0 0 64 64" role="img" aria-label="JavaScript"><rect width="64" height="64" rx="6" fill="#f7df1e"/><text x="58" y="56" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="30" fill="#000">JS</text></svg>',
      name: "JavaScript",
    },
    {
      svg: '<svg width="56" height="56" viewBox="0 0 64 64" role="img" aria-label="HTML"><path fill="#e44d26" d="M10 6l4.6 52L32 63l17.4-5L54 6z"/><path fill="#f16529" d="M32 58.5l14-3.9L50 10H32z"/><text x="32" y="44" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="30" fill="#fff">5</text></svg>',
      name: "HTML",
    },
    {
      svg: '<svg width="56" height="56" viewBox="0 0 64 64" role="img" aria-label="CSS"><path fill="#1572b6" d="M10 6l4.6 52L32 63l17.4-5L54 6z"/><path fill="#33a9dc" d="M32 58.5l14-3.9L50 10H32z"/><text x="32" y="44" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="30" fill="#fff">3</text></svg>',
      name: "CSS",
    },
    {
      svg: '<svg width="56" height="56" viewBox="-6 0 50 57" role="img" aria-label="Figma"><path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0a9.5 9.5 0 1 1-19 0z"/><path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>',
      name: "Figma",
    },
    {
      name: "Git",
      svg: '<svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true"><path fill="#f05032" d="M23.546 10.93 13.067.452a1.545 1.545 0 0 0-2.185 0L8.706 2.627l2.759 2.76a1.835 1.835 0 0 1 2.323 2.339l2.659 2.659a1.834 1.834 0 1 1-1.099 1.038l-2.48-2.48v6.527a1.835 1.835 0 1 1-2.105.027V8.91a1.835 1.835 0 0 1-.997-2.403L7.047 3.786.452 10.38a1.546 1.546 0 0 0 0 2.186l10.48 10.48a1.546 1.546 0 0 0 2.185 0l10.429-10.429a1.546 1.546 0 0 0 0-2.187z"/></svg>',
    },
    {
      name: "GitHub",
      svg: '<svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true"><path fill="#f0f6fc" d="M12 .297a12 12 0 0 0-3.795 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.729.082-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.493.998.108-.776.418-1.305.762-1.605-2.665-.304-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.291-1.553 3.297-1.23 3.297-1.23.655 1.652.243 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.806 5.625-5.479 5.922.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12 12 0 0 0 12 .297z"/></svg>',
    },
  ],
  projects: [
    {
      title: "StudyFlow",
      desc: "Aplicação web para organizar tarefas e disciplinas, definir prioridades e acompanhar a evolução nos estudos.",
      bullets: [
        "Registro da evolução nos estudos",
        "Definição de prioridades",
        "Telas: Início, Tarefas, Disciplinas e Estudo",
        "Tela de login com modo de demonstração",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Vercel"],
      link: "https://studyflow1-six.vercel.app/login.html",
      cls: "capa sflogo",
      style: null,
      src: asset("projeto-1-logo.png"),
      alt: "Logo do StudyFlow",
      screenshot: asset("projeto-1-captura.png"),
    },
    {
      title: "Site IOA/ITC",
      desc: "Site que desenvolvi no desafio IOA/ITC para uma instituição de ensino de profissionais da saúde em São Luís, reunindo cursos, professores, estrutura e contato em uma única página.",
      bullets: [
        "Catálogo de cursos com busca por nome e filtro por área de formação",
        "Apresentação do IOA, do ITC e da parceria com a Universidade Ceuma",
        "Seção de professores, com a especialidade de cada docente",
        "Galeria da estrutura, com fotos que ampliam ao toque",
        "Formulário de interesse com consentimento LGPD e atalho para o WhatsApp",
        "Contato com mapa e rota, além de um assistente de chat integrado",
        "Layout responsivo",
      ],
      tags: ["HTML", "CSS", "JavaScript", "Vercel"],
      link: "https://outputs-neon-pi.vercel.app/",
      cls: "capa tela wide",
      style: {
        background: "#fff",
      },
      src: asset("projeto-2-logo.png"),
      alt: "Logotipos do IOA e do ITC em São Luís, Maranhão.",
      wideTitleLogo: true,
    },
    {
      title: "OrganizeAqui",
      desc: "Biblioteca digital para organizar arquivos e encontrar documentos em um só lugar.",
      link: "https://organizeaqui.vercel.app/",
      cls: "capa organize-logo",
      src: asset("projeto-3-logo.png"),
      alt: "Logo do OrganizeAqui",
      bullets: [
        "Adição de arquivos por seleção ou arrastar e soltar",
        "Organização por categoria, projeto ou cliente, pasta e etiquetas",
        "Busca, filtros por categoria e ordenação por nome ou data",
        "Acesso rápido a documentos recentes e favoritos",
        "Armazenamento local, com os arquivos mantidos no navegador",
      ],
      screenshot: asset("projeto-3-captura.png"),
    },
  ],
  outros: {
    title: "Desafio dos Pins TechX",
    tag: "Experiência acadêmica",
    text: "Apresentei o StudyFlow no desafio acadêmico, explicando o problema de organização dos estudos e a proposta do projeto.",
  },
  linkedin: "https://www.linkedin.com/in/clayverth-escorcio-545a61392/",
  contacts: [
    {
      href: "https://www.linkedin.com/in/clayverth-escorcio-545a61392/",
      ico: "> linkedin",
      v: "LinkedIn",
      p: "Perfil profissional",
      link: "Abrir perfil ↗",
      ext: true,
      bl: true,
      brk: false,
    },
    {
      href: "https://github.com/Clay-hush",
      ico: "> github",
      v: "GitHub",
      p: "Repositórios e projetos",
      link: "Abrir GitHub ↗",
      ext: true,
      bl: false,
      brk: false,
    },
    {
      href: "mailto:clayverthescorcio@gmail.com",
      ico: "> e-mail",
      v: "E-mail",
      p: "clayverthescorcio@gmail.com",
      link: "Enviar mensagem ↗",
      ext: false,
      bl: false,
      brk: true,
    },
    {
      href: "https://studyflow1-six.vercel.app/login.html",
      ico: "> studyflow online",
      v: "StudyFlow",
      p: "Projeto publicado online",
      link: "Ver projeto ↗",
      ext: true,
      bl: false,
      brk: false,
    },
  ],
  footer: "© 2026 Clayverth Escorcio · Desenvolvedor em formação",
};

export const SITE = {
  mail: "clayverthescorcio@gmail.com",
  gh: "https://github.com/Clay-hush",
  li: "https://www.linkedin.com/in/clayverth-escorcio-545a61392/",
  resume: asset("curriculo.pdf"),
};

export const NAV = [
  ["inicio", "Início"],
  ["sobre", "Sobre"],
  ["projetos", "Projetos"],
  ["stack", "Habilidades"],
  ["formacao", "Formação"],
  ["curriculo", "Currículo"],
  ["contato", "Contato"],
];
const META = { StudyFlow: { featured: true } };
export const PROJ = D.projects.map((p) => ({ ...p, ...META[p.title] }));
export const CASE = {
  stack: ["HTML", "CSS", "JavaScript", "GitHub", "Vercel"],
  features: [
    "Cadastro e edição de disciplinas com acompanhamento do progresso por matéria",
    "Criação, edição e conclusão de tarefas com prazos e níveis de prioridade",
    "Filtros de tarefas por disciplina e situação: pendentes ou concluídas",
    "Registro do tempo de estudo em minutos, com gráfico por dia e total da semana",
    "Painel com tarefas pendentes, percentual concluído e tempo de estudo semanal",
    "Modo demonstração com dados armazenados no navegador",
  ],
};
export const STACK = [
  {
    ico: "UX/UI",
    title: "Design de interfaces",
    tags: ["Figma", "UX/UI", "Prototipação"],
    text: "Uso o Figma para prototipar telas antes de iniciar o desenvolvimento das aplicações.",
  },
  {
    ico: "</>",
    title: "Interface & Layout",
    tags: ["HTML", "CSS", "Tailwind CSS"],
    text: "Estruturo e estilizo interfaces com HTML e CSS, cuidando de layout e responsividade. Estudo Tailwind CSS para ganhar velocidade na estiliza\xE7\xE3o.",
  },
  {
    ico: "{ }",
    title: "React & JavaScript",
    tags: ["JavaScript", "React"],
    text: "Uso JavaScript para dar comportamento \xE0s telas, como no StudyFlow, e React para montar interfaces com componentes reutiliz\xE1veis.",
  },
  {
    ico: "git",
    title: "Versionamento & Colabora\xE7\xE3o",
    tags: ["Git", "GitHub"],
    text: "Controlo vers\xF5es e organizo projetos em reposit\xF3rios no GitHub.",
  },
  {
    ico: "py",
    title: "Apoio em Python",
    tags: ["Python"],
    text: "Resolvo problemas com Python, incluindo coleta e processamento de dados.",
  },
  {
    ico: "Em estudo",
    title: "Inteligência artificial e automação",
    tags: ["Inteligência artificial", "Automação"],
    text: "Estou estudando como aplicar inteligência artificial e automação para simplificar tarefas e processos.",
  },
];
export const STUDY = [
  "React (componentes e estado)",
  "JavaScript",
  "Python (coleta e processamento de dados)",
  "Tailwind CSS",
];
