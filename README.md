# gabdev-cv

Portfólio de Gabriel Gadelha — https://gabdev-cv.vercel.app (PT) · `/en/` (EN) · `/es/` (ES/Chile)

Site estático (HTML + CSS + JS, sem framework), publicado na Vercel.

## Como editar

- **Textos**: o `index.html` da raiz é a fonte (português). As traduções de todos os textos
  ficam no dicionário `translations` em `main.js` (chaves `data-i18n`).
- Depois de mudar textos, gere as páginas de cada idioma e o sitemap:

```bash
node scripts/build-i18n.js
```

Isso atualiza `index.html`, `en/index.html`, `es/index.html` (título, descrição, hreflang,
Open Graph e dados estruturados schema.org) e `sitemap.xml`. Nunca edite `en/` e `es/` à mão.

## Outros geradores (precisam de Playwright)

```bash
node scripts/build-og.js    # imagens de prévia social: assets/og-{pt,en,es}.jpg
node cv/build-pdf.js        # currículo do Chile: cv/cv-es-cl.html -> assets/cv-es.pdf
```

## SEO / GEO

- `robots.txt` libera buscadores e crawlers de IA; `sitemap.xml` lista as 3 URLs com hreflang.
- `llms.txt` é um resumo em Markdown para assistentes de IA (atualize junto com o currículo).
- `cv/` e `scripts/` não são publicados (`.vercelignore`).
