import type { Etapa } from "./tipos";

export const perfil = {
  nome: "Davi Steiner Freitas",
  nomeCurto: "Davi Steiner",
  iniciais: "DS",
  cargo: "Desenvolvedor Web",
  papeis: ["Desenvolvedor Web", "Estudante de Engenharia de Software", "Front-end & Back-end", "Criador de experiências digitais"],
  chamada: "Transformo ideias em produtos web rápidos, bonitos e bem construídos.",
  sobre: [
    "Meu nome é Davi Steiner Freitas, sou desenvolvedor web e estou cursando Engenharia de Software. Trabalho com o desenvolvimento de sites e aplicações web completas, cuidando de cada etapa: da interface que o usuário vê até a API e o banco de dados que sustentam tudo por trás.",
    "Gosto de unir a base teórica da faculdade com a prática do dia a dia: arquitetura bem pensada, código limpo e tipado, atenção à performance e uma experiência que faça sentido para quem usa.",
    "Estou sempre estudando algo novo e construindo projetos para colocar em prática o que aprendo. Se você tem uma ideia ou uma oportunidade, vamos conversar.",
  ],
  foto: "/foto.svg",
  localizacao: "Brasil",
  email: "contato@exemplo.com",
  redes: [
    { nome: "GitHub", url: "https://github.com/Steiner7" },
    { nome: "LinkedIn", url: "https://www.linkedin.com/in/davisteiner/" },
  ],
  numeros: [
    { valor: "Eng.", rotulo: "de Software em curso" },
    { valor: "Full", rotulo: "stack: do layout ao banco" },
    { valor: "100%", rotulo: "foco em qualidade" },
  ],
};

export const stack = {
  "Front-end": ["HTML", "CSS", "JavaScript", "TypeScript", "Astro", "React"],
  "Back-end": ["Node.js", "Hono", "REST APIs", "SQL"],
  "Dados & Infra": ["PostgreSQL", "Neon", "Drizzle ORM", "Cloudflare", "Render"],
  Ferramentas: ["Git", "GitHub", "VS Code", "Figma"],
};

export const trajetoria: Etapa[] = [
  {
    periodo: "Atual",
    titulo: "Desenvolvedor Web",
    local: "Projetos web",
    descricao: "Desenvolvimento de sites e aplicações web completas, com foco em performance, design e boas práticas.",
  },
  {
    periodo: "Em curso",
    titulo: "Engenharia de Software",
    local: "Graduação",
    descricao: "Formação em fundamentos de computação, arquitetura de software, banco de dados e engenharia de requisitos.",
  },
];
