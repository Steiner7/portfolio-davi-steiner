import type { Etapa } from "./tipos";
import fotoDavi from "../assets/foto-davi.jpg";

export const perfil = {
  nome: "Davi Steiner Freitas",
  nomeCurto: "Davi Steiner",
  iniciais: "DS",
  cargo: "Desenvolvedor Full Stack",
  papeis: [
    "Desenvolvedor Full Stack",
    "Estudante de Engenharia de Software",
    "JavaScript · Node.js · React",
    "Java · Spring Boot · PHP",
  ],
  chamada: "Transformo ideias em aplicações web eficientes, do front-end ao banco de dados.",
  sobre: [
    "Meu nome é Davi Steiner Freitas, sou desenvolvedor full stack, estou cursando Engenharia de Software na UniSATC e sou formado no Novo Ensino Médio Técnico em Informática pelo CEDUP Abílio Paulo. Trabalho com desenvolvimento web e backend, usando JavaScript, Node.js, React, PHP, Java, MySQL e PostgreSQL.",
    "Ao longo da minha trajetória acadêmica e profissional, desenvolvi aplicações escaláveis com Spring Boot, APIs REST, bancos de dados relacionais e tecnologias modernas do ecossistema web.",
    "Busco constantemente aprimorar minhas habilidades e explorar novas tecnologias para criar soluções eficientes e inovadoras. Se você tem uma ideia ou uma oportunidade, vamos conversar.",
  ],
  foto: fotoDavi,
  localizacao: "Criciúma, Santa Catarina",
  email: "davisteiner2006@gmail.com",
  redes: [
    { nome: "GitHub", url: "https://github.com/Steiner7" },
    { nome: "LinkedIn", url: "https://www.linkedin.com/in/davisteiner/" },
  ],
  numeros: [
    { valor: "2022", rotulo: "início na programação, no técnico em informática" },
    { valor: "Full", rotulo: "stack: front-end, back-end e banco de dados" },
    { valor: "2028", rotulo: "formatura em Engenharia de Software" },
  ],
};

export const stack = {
  "Front-end": ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Astro"],
  "Back-end": ["Node.js", "Java", "Spring Boot", "PHP", "APIs REST"],
  "Banco de dados": ["PostgreSQL", "MySQL", "SQL"],
  "Ferramentas & Deploy": ["Git", "GitHub", "Cloudflare", "Render", "Neon"],
};

export const trajetoria: Etapa[] = [
  {
    periodo: "2025 — 2028",
    titulo: "Bacharelado em Engenharia de Software",
    local: "UniSATC · Criciúma, SC",
    descricao: "Graduação em andamento, com previsão de conclusão em dezembro de 2028.",
  },
  {
    periodo: "2022 — 2024",
    titulo: "Ensino Médio Técnico em Informática",
    local: "CEDUP Abílio Paulo",
    descricao: "Novo Ensino Médio com Curso Técnico Integrado em Informática, onde comecei minha base em programação, banco de dados e desenvolvimento web.",
  },
  {
    periodo: "2023",
    titulo: "Curso de Front-End e Back-End",
    local: "Rocketseat",
    descricao: "Formação prática em desenvolvimento front-end e back-end com tecnologias do ecossistema JavaScript.",
  },
  {
    periodo: "Certificação",
    titulo: "Curso de Java",
    local: "Certificado",
    descricao: "Fundamentos da linguagem Java, base para o desenvolvimento backend com Spring Boot.",
  },
];
