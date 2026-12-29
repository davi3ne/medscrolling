# 🆕 IMPLEMENTAR — Material de Emergência no MedScrolling

> **Tarefa pendente.** Este material é novo (28/12/2026) e ainda **não** está integrado ao app. Quem pegar este repositório deve implementar seguindo o checklist abaixo, sem esperar o Davi apontar.

## O que chegou

- `emergencia.md` — **135 fichas em 10 perfis** de Emergência, no formato de temas que `scripts/generate-all-posts.mjs` já consome (perfil `### N.1 \`@handle\``, ficha `##### \`ID\` — Título`, 7 campos por ficha).
- `imagens-b64/<ID>.jpg.b64` — **111 imagens reais** nomeadas pelo ID da ficha, em base64 (o upload foi por ferramenta que só aceita texto). Decodificar com o script ao lado.
- `imagens-manifesto.md` — ficha → imagem → o que mostra → origem → **texto alternativo**; 24 fichas sem imagem, com motivo (a maioria é decisão deliberada).
- `README.md` (nesta pasta) — visão geral, tabela de perfis/handles, formato e pendências.
- `diretrizes/` — nota por lote com a diretriz usada, divergências e itens `[REVISAR]`.

Perfis novos: `@sala_vermelha_e_abcde`, `@via_aerea_e_ventilacao`, `@coracao_na_emergencia`, `@pulmao_e_dispneia`, `@sepse_e_choque`, `@trauma_atls`, `@neuro_emergencia`, `@metabolico_e_toxico`, `@crianca_e_gestante`, `@procedimentos_e_plantao`.

## Checklist

- [ ] Decodificar as imagens: `node conteudo-emergencia/decode-imagens.mjs` → gera `conteudo-emergencia/imagens/<ID>.jpg` (111 arquivos). Conferir a contagem que o script imprime.
- [ ] Acrescentar os 10 handles acima ao mapa fixo de perfis em `scripts/generate-all-posts.mjs`.
- [ ] Criar as entradas dos 10 perfis em `src/data/profiles.json` (nome, bio, avatarBg, bgImage, initials, microtemasCount, highlights — seguir o padrão dos perfis de Psiquiatria; contagens por perfil no `README.md` desta pasta) e os stories em `src/data/stories.json` se o app exigir.
- [ ] Apontar o gerador para `conteudo-emergencia/emergencia.md` como arquivo de temas de Emergência e gerar os posts. Atenção: há dois títulos `#` internos no perfil 2 (linhas ~314 e ~395) que não são perfil nem ficha — o parser deve ignorá-los ou remova-os na cópia de trabalho, sem alterar as fichas.
- [ ] Ligar a imagem de cada post pelo ID da ficha (`imagens/<ID>.jpg` → `bgImage`), movendo/copiando os JPEGs para onde o app serve imagens (ex.: `public/images/`). Usar o texto alternativo do manifesto onde houver alt text. Ficha sem imagem = post sem foto (fundo/cor do perfil), não inventar imagem.
- [ ] Não reescrever o conteúdo clínico ao gerar: doses/alvos/critérios já foram cruzados com diretriz. Onde houver `[REVISAR]` (15 ocorrências nas fichas, detalhadas em `diretrizes/`), resolver ou sinalizar ao Davi antes de qualquer publicação — nunca apagar em silêncio.
- [ ] Testar o feed com os perfis novos (posts, carrosséis, stories, modal da ficha) e confirmar que os perfis de Psiquiatria não quebraram.
- [ ] Ao terminar, atualizar este arquivo/README marcando a implementação como feita (e fechar a issue correspondente, se existir).

## Regras

- Uso pessoal do Davi. **Nada é postado/publicado externamente** sem aprovação explícita dele, post a post.
- Não trocar imagem clínica por imagem gerada por IA nem por foto genérica: o critério aprovado é imagem real que representa o tema.
