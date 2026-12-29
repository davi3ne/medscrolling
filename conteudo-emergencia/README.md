# Emergência para o MedScrolling — README do pacote

Pacote completo de conteúdo de Emergência no modelo do MedScrolling (feed estilo Instagram: perfis por subtema, fichas/microtemas que viram posts), pronto para o outro agente do Davi consumir e gerar os posts. Produzido em 28/12/2026, em 11 lotes de assuntos e 4 rodadas de fotos, cruzando o material do Drive do Davi (lido no conteúdo real, só como referência didática) com a diretriz oficial mais recente de cada tema — em divergência, valeu a diretriz. Texto das fichas é original.

**Status: NOVO, aguardando implementação no app** (ver `IMPLEMENTAR.md` nesta pasta). O Davi decidiu em 28/12/2026 colocar o pacote direto neste repositório (`davi3ne/medscrolling`, pasta `conteudo-emergencia/`), mesmo sendo público. Nada foi publicado em rede social.

## O que tem no pacote

| Arquivo/pasta | O que é |
|---|---|
| `emergencia.md` | **Arquivo-fonte principal.** 135 fichas em 10 perfis, no formato que o pipeline do MedScrolling consome (detalhe abaixo). |
| `imagens-b64/` + `decode-imagens.mjs` | 111 imagens reais (JPEG, largura máxima de 1080px, ~14 MB no total), nomeadas pelo ID da ficha. Como o upload foi por ferramenta que só aceita texto UTF-8, elas vieram em base64: `imagens-b64/<ID>.jpg.b64`. Rode `node decode-imagens.mjs` nesta pasta para gerar `imagens/<ID>.jpg` (ex.: `imagens/CARD-02.jpg`). |
| `imagens-manifesto.md` | Manifesto único e consolidado: por perfil, ficha → arquivo → o que a imagem mostra → origem → texto alternativo; fichas sem imagem e motivo; lacuna; ressalvas. |
| `IMPLEMENTAR.md` | Checklist da tarefa de integração no app (handles, perfis, geração de posts, imagens, `[REVISAR]`). |
| `diretrizes/emergencia-diretrizes-lote1.md` … `lote10.md`, `lote11-p1.md` | Nota de cada lote: diretriz usada por microtema, divergências Drive × diretriz (e o que prevaleceu) e itens `[REVISAR]`. |

## Perfis e fichas

| # | Perfil | Handle | IDs | Fichas | Com imagem |
|---|---|---|---|---|---|
| 1 | Sala Vermelha & ABCDE | `@sala_vermelha_e_abcde` | ABC-01 a ABC-16 | 16 | 10 |
| 2 | Via Aérea & Ventilação | `@via_aerea_e_ventilacao` | VA-01 a VA-14 | 14 | 12 |
| 3 | Coração na Emergência | `@coracao_na_emergencia` | CARD-01 a CARD-18 | 18 | 15 |
| 4 | Pulmão & Dispneia | `@pulmao_e_dispneia` | RESP-01 a RESP-12 | 12 | 10 |
| 5 | Sepse & Choque | `@sepse_e_choque` | SEP-01 a SEP-10 | 10 | 8 |
| 6 | Trauma & ATLS | `@trauma_atls` | TRA-01 a TRA-14 | 14 | 14 |
| 7 | Neuro Emergência | `@neuro_emergencia` | NEU-01 a NEU-10 | 10 | 10 |
| 8 | Metabólico & Tóxico | `@metabolico_e_toxico` | MET-01 a MET-16 | 16 | 12 |
| 9 | Criança & Gestante | `@crianca_e_gestante` | PED-01 a PED-13 | 13 | 12 |
| 10 | Procedimentos & Plantão | `@procedimentos_e_plantao` | PROC-01 a PROC-12 | 12 | 8 |
| | **Total** | | | **135** | **111** |

## Formato de `emergencia.md` (pipeline)

Mesmo formato do arquivo de temas que o gerador do MedScrolling (`scripts/generate-all-posts.mjs`) já consome para Psiquiatria:

- Perfil: `### N.1 \`@handle\` — Nome do Perfil`
- Ficha: `##### \`ID\` — Título`, seguida de 7 campos, presentes nas 135 fichas (conferido: 135/135 em cada campo):
  - **Tag do Perfil** (ex.: `#SalaVermelha`)
  - **Pré-requisito** (IDs de fichas anteriores, ou `—`)
  - **Resumo Pronto para Card** (texto curto do card)
  - **Explicação Mastigada** (explicação didática em linguagem natural)
  - **Dados Duros** (bullets com números/critérios)
  - **Pegadinha de Prova**
  - **Fonte Exata** (diretriz/fonte oficial com nome e ano)

Aviso de parse: além do título inicial, o arquivo tem dois títulos `#` internos herdados da produção em lotes, dentro do perfil 2 (linhas 314 e 395: "Emergência lote 2 (parte 2)…" e "Emergência — Lote 2, parte 3…"). Eles não são perfis nem fichas; se o parser tropeçar neles, trate `#` solto como texto ignorável ou remova essas duas linhas na cópia de trabalho — sem alterar as fichas.

## Como consumir (outro agente)

1. **Temas:** aponte o gerador para `emergencia.md` como arquivo de temas de Emergência, do mesmo jeito que ele lê o `.md` de Psiquiatria. Antes de gerar, **acrescente os 10 handles de Emergência ao mapa fixo de perfis** em `scripts/generate-all-posts.mjs` (aviso também no cabeçalho do `emergencia.md`) e crie as entradas correspondentes em `profiles.json`/`stories.json` se o app exigir — este pacote entrega fichas e imagens, não os JSONs gerados.
2. **Imagens:** primeiro rode `node decode-imagens.mjs` nesta pasta para gerar `imagens/<ID>.jpg` a partir de `imagens-b64/`. Para cada ficha, se existir `imagens/<ID>.jpg`, use como imagem do post (`bgImage`). O casamento é 1:1 pelo ID, sem tabela de-para. Texto alternativo pronto para cada imagem está em `imagens-manifesto.md`.
3. **Fichas sem imagem (24):** gerar o post sem foto (fundo/cor do perfil ou diagrama próprio), conforme o critério registrado no manifesto — na maioria é decisão deliberada (foto seria enfeite), não falta. Lista completa abaixo.
4. **Não reescrever o conteúdo clínico** ao gerar os posts: doses, alvos e critérios já foram cruzados com diretriz; onde não havia confirmação, o número foi omitido ou marcado `[REVISAR]` (ver Pendências). Se algum `[REVISAR]` cair no texto de um post, ele precisa ser resolvido antes de publicar, não apagado em silêncio.
5. **Nada é postado automaticamente:** o material é para o app do Davi, uso pessoal. Qualquer publicação externa só com aprovação explícita dele, post a post.

## Imagens: critério e cobertura

Critério aprovado pelo Davi: imagem real que representa o tema — clínica quando a imagem é o conteúdo (ECG, RX, TC, capnografia, EEG…), foto de cenário/procedimento quando ajuda a reconhecer, e nenhuma imagem quando foto seria enfeite. Fonte preferencial: extraída dos PDFs/slides do Drive já selecionados na filtragem; web aberta identificável (Wikimedia Commons, OpenI/PMC, Pexels e afins) só onde o Drive era lacuna. Diagnóstico de imagem só afirmado com legenda/descrição da fonte. Uso pessoal (licença não foi critério de seleção, mas a origem de cada imagem está registrada no manifesto).

Conferência por script na consolidação: 111 arquivos JPEG em `imagens/`, 111 linhas de imagem no manifesto, nenhum arquivo citado faltando, nenhum arquivo sobrando sem citação, nenhum ID fora das 135 fichas.

**24 fichas sem imagem:**
- **Lacuna (1):** ABC-04 (Manchester) — o material do Drive é texto corrido com marca d'água, sem tabela visual, e foto real de pulseira de triagem Manchester não apareceu em fonte identificável. Sugestão registrada: diagrama próprio das 5 cores gerado em código.
- **Sem imagem por critério (20):** ABC-06, ABC-08, VA-03, VA-08, CARD-05, CARD-12, CARD-18, RESP-04, RESP-12, SEP-02, SEP-10, MET-02, MET-03, MET-07, MET-08, PED-09, PROC-09, PROC-10, PROC-11, PROC-12. Motivo ficha a ficha no manifesto; em algumas há alternativa anotada (ex.: PED-09, diagrama da sequência da eclâmpsia; SEP-02, tabela dos 4 tipos de choque).
- **Não mapeadas (3):** ABC-09 (comunicação), ABC-10 (segurança do paciente) e ABC-16 (terminalidade) entraram no lote 11, depois das rodadas de foto, e não passaram por mapeamento de imagem. São temas de comunicação/norma, na linha das fichas sem imagem por critério, mas isso não foi decidido ficha a ficha.

Ressalvas de imagem que valem saber antes de usar (detalhe no manifesto): algumas fotos são treino/demonstração (manequim, vítima simulada), algumas imagens do Drive trazem logo/marca do material de origem embutida, SEP-03 repete a foto de UTI de ABC-01, VA-13 é ilustração de cricotireoidotomia (ponto mais fraco da seleção) e MET-10 tem resolução baixa original (280px, sem upscale).

## Pendências conhecidas

1. **Implementação pendente:** o pacote está neste repo em `conteudo-emergencia/`, mas ainda não foi integrado ao app — seguir `IMPLEMENTAR.md`.
2. **`[REVISAR]`:** 15 ocorrências dentro das fichas do `emergencia.md`, detalhadas nas notas `emergencia-diretrizes-lote*.md` (cada nota lista os seus, com o que falta confirmar). Em geral: número que só está em manual pago (ATLS 11), dose sem fonte oficial aberta, disponibilidade local no serviço do Davi (ex.: videolaringoscópio, capnografia, levetiracetam IV) e divergência entre diretrizes vigentes (ex.: alvo de SpO2 na asma, GINA 92–95% × BTS 94–98%, registrado na nota do lote 4). Resolver antes de o conteúdo virar post público; para estudo pessoal, as fichas já sinalizam onde está a incerteza.
3. **Lacuna de imagem ABC-04 (Manchester):** diagrama próprio das 5 cores, se quiser imagem em todas as fichas do perfil 1. Idem, opcional: mapear ABC-09/10/16.
4. **Handles no gerador:** acrescentar os 10 handles de Emergência ao mapa de `scripts/generate-all-posts.mjs` (item 1 de "Como consumir") — sem isso o gerador não reconhece os perfis novos.
5. **Dois títulos `#` internos** no perfil 2 do `emergencia.md` (linhas 314 e 395), resíduo da produção em lotes; conferir se o parser ignora.

## Origem e método (resumo)

Os 135 microtemas vieram da filtragem do Drive do Davi contra o manual do internato (rodízio de Emergência), organizados em 10 perfis no esqueleto. Cada lote leu o conteúdo real dos materiais selecionados (título de arquivo no Drive nem sempre batia com o conteúdo — houve material de pré-natal chamado "DPOC", pediatria disfarçada de adulto em vários temas, ficha de sedação de UTI chamada "analgesia e sedação"; nada disso entrou como se fosse o tema do título) e cruzou cada microtema com a diretriz oficial mais recente. As divergências encontradas e o que prevaleceu estão nas notas por lote — é lá que se confere qualquer número da ficha.
