import { z } from "zod";

const cor = z.string().regex(/^#[0-9a-fA-F]{6}$/);
const url = z.url().max(500).nullish();

export const projetoSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80),
  titulo: z.string().trim().min(1).max(120),
  resumo: z.string().trim().min(1).max(400),
  ano: z.number().int().min(2000).max(2100),
  papel: z.string().trim().min(1).max(120),
  tags: z.array(z.string().trim().min(1).max(40)).max(12),
  cores: z.tuple([cor, cor]),
  imagem: z.string().max(500).nullish(),
  demo: url,
  codigo: url,
  desafio: z.string().trim().min(1).max(3000),
  solucao: z.string().trim().min(1).max(3000),
  resultado: z.string().trim().min(1).max(3000),
  destaques: z.array(z.string().trim().min(1).max(200)).max(12),
  ordem: z.number().int().min(0).max(999),
});

export const contatoSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome.").max(120),
  email: z.email("E-mail inválido.").max(200),
  mensagem: z.string().trim().min(10, "A mensagem precisa ter pelo menos 10 caracteres.").max(4000),
  site: z.string().max(500).optional(),
});
