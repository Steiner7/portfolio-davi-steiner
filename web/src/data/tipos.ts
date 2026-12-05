export interface Projeto {
  slug: string;
  titulo: string;
  resumo: string;
  ano: number;
  papel: string;
  tags: string[];
  cores: [string, string];
  imagem?: string | null;
  demo?: string | null;
  codigo?: string | null;
  desafio: string;
  solucao: string;
  resultado: string;
  destaques: string[];
  ordem: number;
}

export interface Etapa {
  periodo: string;
  titulo: string;
  local: string;
  descricao: string;
}
