# Portfólio · Davi Steiner

Site pessoal feito com **HTML, CSS e JavaScript puros**: sem build, sem dependências. Abre direto no navegador e funciona no GitHub Pages, na Vercel ou na Netlify.

## Como editar

| Quero mudar… | Arquivo |
|---|---|
| Nome, bio, habilidades, projetos, e-mail e redes | `js/conteudo.js` |
| Cores, fontes, arredondamento | topo de `css/estilo.css` (variáveis `--cor-destaque` etc.) |
| Foto | coloque `assets/foto.jpg` e troque `foto:` em `js/conteudo.js` |
| Imagem de um projeto | coloque em `assets/` e preencha `imagem: "assets/nome.png"` |

Os pontos marcados com `// TROCAR` em `js/conteudo.js` são conteúdo de exemplo.

## Ver no computador

No VS Code, instale a extensão **Live Server**, clique com o botão direito em `index.html` → *Open with Live Server*.
Ou, no terminal: `python3 -m http.server` e abra http://localhost:8000.

## Publicar

- **GitHub Pages** (grátis, mais simples): no repositório, *Settings → Pages → Source: Deploy from a branch → `main` / root*. O site fica em `https://steiner7.github.io/portfolio-davi-steiner/`.
- **Vercel** ou **Netlify**: importe o repositório do GitHub; não precisa configurar comando de build nem pasta (é a raiz). Cada push na `main` publica automaticamente.

## Estrutura

```
index.html        página única (estrutura)
css/estilo.css    visual, tema claro/escuro, responsivo
js/conteudo.js    TODO o conteúdo editável
js/main.js        monta a página a partir do conteúdo
assets/           foto, favicon e imagens dos projetos
```
