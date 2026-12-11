# Catálogo de revistas de modelismo

Página estática com filtros (categoria, país, década), busca e leitor de PDF em tela cheia.

## Arquivos

- `index.html`: a página (HTML, CSS e JavaScript em um só arquivo)
- `revistas.csv`: os dados do catálogo (o `index.html` lê este arquivo ao abrir)
- `pdfs/`: coloque aqui os PDFs das revistas
- `capas/`: coloque aqui as imagens ou PDFs das capas

## Colunas do `revistas.csv`

| Coluna | Conteúdo |
| --- | --- |
| `titulo` | Título da edição, como aparece no card (ex.: `SBF Magazine #01`). Obrigatório |
| `revista` | Nome que agrupa as edições (ex.: `SBF Magazine`). Gera o filtro **Revista**. Se ficar vazio, a página usa o título sem o número final (`#01`, `nº 2`...) |
| `ano` | Ano de início |
| `pais` | País por extenso |
| `sigla` | Sigla do país (US, UK, DE, JP, BR...) |
| `categorias` | Uma ou mais, separadas por `;` (ex.: `Aeromodelismo;Militar`) |
| `data_publicacao` | Data da edição. Aceita `AAAA-MM-DD`, `AAAA-MM-DD HH:MM:SS` e `DD/MM/AAAA HH:MM`; a página mostra só a data |
| `capa_url` | Link da capa, aberto em um iframe. Pode ficar vazio: a página gera uma capa de cor |
| `pdf_url` | Link do PDF, aberto no leitor |
| `download_url` | Link do botão **Baixar PDF** da tela de leitura. Se ficar vazio, o botão não aparece |

Para o download forçar o salvamento com o nome da revista, o arquivo precisa estar no mesmo site da página (por exemplo, `pdfs/arquivo.pdf` no GitHub Pages). Em links de outros sites o navegador pode apenas abrir o PDF em uma nova aba, e aí o usuário salva pelo próprio navegador.

Os links podem ser completos (`https://...`) ou caminhos do repositório (`pdfs/model-railroader-2026-10.pdf`, `capas/model-railroader.png`).
Se um campo tiver vírgula, coloque o valor entre aspas duplas.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`.
3. Aguarde alguns minutos. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Para testar no computador, não abra o `index.html` com duplo clique (o navegador bloqueia a leitura do CSV). Use um servidor local:

```
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## De onde a página lê o CSV

No início do script do `index.html` existe a constante `CSV_URL`. Por padrão ela aponta para `revistas.csv` (mesmo repositório, no GitHub Pages). Para ler o CSV direto do GitHub, de qualquer página, troque por:

```
const CSV_URL="https://raw.githubusercontent.com/SEU-USUARIO/SEU-REPOSITORIO/main/revistas.csv";
```

- O repositório precisa ser público.
- Links do tipo `github.com/.../blob/...` também funcionam: a página converte para o endereço raw.
- Para testar outro CSV sem mexer no código: `https://SEU-SITE/?csv=ENDERECO-DO-CSV`.
- Depois de editar o CSV no GitHub (botão de lápis, ou novo commit), basta recarregar a página. O endereço raw pode demorar alguns minutos para refletir a mudança por causa do cache do GitHub.
- Links relativos de `pdf_url` e `capa_url` (como `pdfs/arquivo.pdf`) são resolvidos a partir do endereço da página, então funcionam quando os PDFs estão no mesmo site do GitHub Pages. Se a página estiver em outro lugar, use links completos.

## Banner 1546 × 572

O banner fica acima da lista de revistas e lê o arquivo `banners.csv` (endereço na constante `BANNERS_URL` do `index.html`; também aceita `?banners=ENDERECO` na URL).

| Coluna | Conteúdo |
| --- | --- |
| `titulo` | Nome do banner |
| `iframe_url` | Página do banner, aberta em um iframe. Pode ser o endereço (`banners/exemplo-1.html`, `https://...`) ou o código `<iframe src="...">` (a página usa só o `src`) |
| `link_url` | Link aberto **em uma nova janela** ao clicar no banner (por exemplo, um link de redirecionamento). Opcional; só `https://` |
| `data_inicio` | Quando começa a aparecer (opcional) |
| `data_validade` | Quando deixa de aparecer. Só data = vale até o fim desse dia; com hora (`2027-12-31 18:00`) = vale até essa hora. Vazio = sem prazo |

- Com `link_url` preenchido, o clique em qualquer parte do banner abre esse link em nova janela. Sem `link_url`, o clique acontece dentro da própria página do iframe. Veja `banners/exposicao-ferromodelismo-rio-claro-2026.html` (banner real de 1546 × 572) ou `banners/exemplo-1.html` (uma imagem 1546 × 572 dentro de um link).
- Só os banners dentro da validade aparecem. Com mais de um válido, eles se alternam a cada 10 segundos (`BANNER_MS`). Sem nenhum válido, o banner some.
- O banner mantém a proporção de cerca de 2,7:1 (1546 × 572 px). A página dentro do iframe deve ter exatamente esse tamanho; em telas menores ela é reduzida proporcionalmente, e em telas maiores o banner ocupa no máximo 1546 px de largura.
- No celular o banner de 1546 × 572 é reduzido proporcionalmente para caber na largura da tela.
- O iframe roda com `sandbox` (scripts, mesma origem, formulários, pop-ups e navegação por clique permitidos). Se o site do banner bloquear exibição em iframe, o espaço fica em branco.
- Links do Google Drive no formato `https://drive.google.com/file/d/ID/preview` funcionam se o arquivo estiver compartilhado como **"Qualquer pessoa com o link"**. Eles mostram o visualizador do Drive, não só a imagem.
- Para diagnosticar, abra o console do navegador (F12): a página informa quantos banners o CSV tem e quantos estão válidos agora.

## Paleta de cores (60-30-10)

| Proporção | Cor | Código | Onde aparece |
| --- | --- | --- | --- |
| 60% | Crema Clásica | `#D2C8AF` (e tons mais claros) | Fundo da página, cards, listas |
| 30% | Verde Abeto | `#143424` | Cabeçalho, menu de filtros, barra do leitor, textos |
| 10% | Rojo Tomate | `#E84028` | Botões, etiquetas, faixa do ano nos cards, detalhe do cabeçalho |

As cores estão nas variáveis do começo do CSS do `index.html` (`--bg`, `--panel`, `--verde`, `--accent`).

## Observações

- Os números ao lado de cada revista e categoria no menu de filtros se atualizam conforme os filtros marcados: cada um mostra quantas revistas apareceriam ao marcar aquela opção, respeitando país, década, busca e o outro grupo de caixas. Opções com 0 ficam esmaecidas.
- Na lista de categorias, marcar mais de uma mostra as revistas que têm qualquer uma delas (ex.: Aeromodelismo + Ferromodelismo mostra as duas categorias). Os filtros de país, década e busca continuam restringindo o resultado.
- O catálogo carrega conforme a rolagem: 12 revistas por vez, e mais 12 a cada vez que o fim da lista se aproxima. O tamanho do bloco está na constante `PAGE`, no `index.html`.
- PDFs hospedados no próprio repositório abrem no leitor sem problemas. Links de outros sites só abrem se o site permitir exibição em iframe; o botão **Abrir em nova aba** serve de alternativa.
- GitHub limita arquivos comuns a 100 MB.
