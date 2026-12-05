import { integer, jsonb, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const projetos = pgTable("projetos", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  titulo: varchar("titulo", { length: 120 }).notNull(),
  resumo: text("resumo").notNull(),
  ano: integer("ano").notNull(),
  papel: varchar("papel", { length: 120 }).notNull(),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  cores: jsonb("cores").$type<[string, string]>().notNull(),
  imagem: text("imagem"),
  demo: text("demo"),
  codigo: text("codigo"),
  desafio: text("desafio").notNull(),
  solucao: text("solucao").notNull(),
  resultado: text("resultado").notNull(),
  destaques: jsonb("destaques").$type<string[]>().notNull().default([]),
  ordem: integer("ordem").notNull().default(0),
  criadoEm: timestamp("criado_em", { withTimezone: true }).notNull().defaultNow(),
  atualizadoEm: timestamp("atualizado_em", { withTimezone: true }).notNull().defaultNow(),
});

export const mensagens = pgTable("mensagens", {
  id: serial("id").primaryKey(),
  nome: varchar("nome", { length: 120 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  mensagem: text("mensagem").notNull(),
  ip: varchar("ip", { length: 64 }),
  criadoEm: timestamp("criado_em", { withTimezone: true }).notNull().defaultNow(),
});
