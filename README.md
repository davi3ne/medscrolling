# MedScrolling

> ## 🆕 NOVO — Material de Emergência pronto para implementar
>
> **Agente/dev que pegar este repo: isto é uma tarefa pendente, não conteúdo já integrado.**
>
> - **135 fichas em 10 perfis** em [`conteudo-emergencia/emergencia.md`](conteudo-emergencia/emergencia.md), no mesmo formato de temas que o gerador (`scripts/generate-all-posts.mjs`) já consome para Psiquiatria.
> - **111 imagens reais** nomeadas pelo ID da ficha, para usar como `bgImage` do post. Elas estão em `conteudo-emergencia/imagens-b64/<ID>.jpg.b64` (base64, porque o upload foi feito por ferramenta que só aceita texto) — rode `node conteudo-emergencia/decode-imagens.mjs` uma vez para gerar `conteudo-emergencia/imagens/<ID>.jpg` e depois mova para onde o app serve imagens.
> - Manifesto com o que cada imagem mostra, origem e **texto alternativo**: [`conteudo-emergencia/imagens-manifesto.md`](conteudo-emergencia/imagens-manifesto.md). 24 fichas não têm imagem de propósito (motivo no manifesto).
> - **Checklist de implementação:** [`conteudo-emergencia/IMPLEMENTAR.md`](conteudo-emergencia/IMPLEMENTAR.md). Resumo do que falta: acrescentar os 10 handles de Emergência ao mapa do gerador, criar os perfis/stories, gerar os posts, ligar as imagens pelo ID e conferir os itens `[REVISAR]` antes de qualquer publicação.
> - Visão geral do pacote: [`conteudo-emergencia/README.md`](conteudo-emergencia/README.md). Notas de diretrizes/fontes por lote em `conteudo-emergencia/diretrizes/`.
>
> Material de uso pessoal do Davi, produzido em 28/12/2026 cruzando o Drive dele com a diretriz oficial mais recente de cada tema. Nada aqui foi publicado; publicação externa só com aprovação explícita dele, post a post.

Feed interativo estilo Instagram para substituir o *doomscrolling* por revisão rápida de conteúdo médico baseado em evidências.

## Desenvolvimento Local

```bash
npm install
npm run dev
```

## Build de Produção (Servidor Pessoal + Cloudflare)

```bash
npm install
npm run build
```

Os arquivos estáticos finais serão gerados na pasta `dist/`. Aponte seu servidor web (Nginx / Caddy) ou Cloudflare Tunnel para `dist/` com fallback de SPA para `index.html`.
