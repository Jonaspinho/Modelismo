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

## Medição de acessos e cliques (Google Tag Manager → Google Analytics 4)

O `index.html` carrega o contêiner **GTM-NPSJ6F3L** (snippet padrão no `<head>` e `<noscript>` logo após o `<body>`) e envia cada interação ao `dataLayer`. Quem transforma isso em relatórios é o Google Tag Manager, ligado a uma propriedade do Google Analytics 4.

### Eventos enviados

| Evento (`event`) | Quando acontece | Parâmetros principais |
| --- | --- | --- |
| `virtual_page_view` | Ao abrir a página e ao trocar de aba ou abrir/fechar uma notícia (a página não recarrega, então o Analytics não vê sozinho) | `page_path`, `page_title`, `page_location` |
| `select_content` | Abrir uma revista (`content_type=revista`) ou uma notícia (`content_type=noticia`) | `item_name`, `item_id`, `magazine`, `country`, `categories`, `author` |
| `content_close` | Fechar a leitura | `content_type`, `item_name`, `seconds` (tempo com a leitura aberta) |
| `file_download` | Botão **Baixar PDF** | `item_name`, `file_name`, `link_url` |
| `pdf_open_tab` | **Abrir em nova aba** na leitura | `item_name`, `link_url` |
| `banner_view` | Um banner passa a ser exibido | `banner_name`, `banner_link` |
| `banner_click` | Clique no banner | `banner_name`, `method` (`link` = coluna `link_url`; `iframe` = estimativa) |
| `filter_use` / `filter_clear` | Marcar ou limpar filtros | `filter_name`, `filter_value`, `selected`, `section` |
| `search` | Busca digitada (2 letras ou mais, após uma pausa) | `search_term`, `section` |
| `language_change` | Botão de idioma | `language` |
| `snow_toggle` | Botão da neve | `state` |

Todos os eventos levam também `site_language` (idioma em uso no site).

### Configuração no Tag Manager (uma vez)

1. No Google Analytics, crie uma propriedade GA4 e copie o ID de medição (`G-XXXXXXX`).
2. No GTM, crie a tag **Google Analytics: configuração do GA4** (ou "Tag do Google") com esse ID e o acionador **Initialization – All Pages**.
3. Crie as variáveis do tipo **Variável da camada de dados** para os parâmetros que quiser usar (`item_name`, `content_type`, `magazine`, `country`, `categories`, `search_term`, `filter_name`, `filter_value`, `banner_name`, `seconds`, `language`, `site_language`...).
4. Crie uma tag **Evento do GA4** com o nome do evento `{{Event}}`, os parâmetros acima e o acionador **Evento personalizado** com a expressão regular `select_content|content_close|file_download|pdf_open_tab|banner_view|banner_click|filter_use|filter_clear|search|language_change|snow_toggle`.
5. Para as páginas virtuais, crie outra tag de evento `page_view` com os parâmetros `page_location`, `page_title` e `page_path`, acionada pelo evento personalizado `virtual_page_view`. Se o GA4 também enviar o `page_view` automático, desative-o na tag de configuração para não contar duas vezes.
6. Use a **Visualização** do GTM para conferir os eventos e depois **Publicar**.
7. No GA4, em *Administrador → Definições personalizadas*, registre como dimensões os parâmetros próprios (`magazine`, `country`, `categories`, `banner_name`, `filter_name`...) para que apareçam nos relatórios.

### Limites

- Não é possível medir o que acontece dentro do PDF (páginas lidas, rolagem) nem dentro do iframe do banner. Para o banner, o clique só é exato quando a coluna `link_url` está preenchida; sem ela o evento é uma estimativa.
- Bloqueadores de anúncio e de rastreamento impedem parte das medições.
- O Analytics usa cookies. Pela LGPD, o ideal é avisar o visitante e pedir o consentimento antes de ativar a medição (por exemplo com um aviso de cookies integrado ao Tag Manager).

## Idiomas

O site é escrito em português do Brasil (padrão). No cabeçalho há botões para traduzir a página para: English, Español, Français, Deutsch, Italiano, 中文, 日本語, 한국어, Русский, العربية e हिन्दी. O botão **Português** volta ao original.

- A tradução usa o Google Tradutor de sites (gratuito, sem chave). O script do Google só é carregado quando o visitante escolhe outro idioma; em português, nada é carregado.
- A escolha fica salva em um cookie (`googtrans`) por um ano e é mantida ao navegar e recarregar.
- Tudo é traduzido: menus, filtros, categorias, notícias e as mensagens do site. Nomes de revistas e o nome "O Porão" ficam sem tradução (atributo `translate="no"`). Para impedir a tradução de outro trecho, acrescente `translate="no"` ao elemento.
- Não são traduzidos o conteúdo dos PDFs, o banner (é uma imagem/iframe) e o editor de notícias.
- É tradução automática: a qualidade varia, principalmente em textos longos de notícias.
- Para mudar os idiomas, edite a lista `LANGS` no script do `index.html` e os botões `<button data-lang="...">` da barra `.langs`.

## Notícias

O `index.html` tem duas abas: **Revistas** e **Notícias** (`#revistas` e `#noticias`). As notícias vêm do arquivo `noticias.csv`, que você gera e edita na página `noticias-editor.html`.

| Coluna | Conteúdo |
| --- | --- |
| `id` | Identificador usado no link da notícia (`index.html#noticia-ID`) |
| `titulo` | Título (obrigatório) |
| `resumo` | Texto curto do card |
| `categoria` | Uma ou mais, separadas por `;` |
| `autor` | Nome do autor |
| `data_publicacao` | Data e hora (`AAAA-MM-DD HH:MM:SS`). Datas futuras deixam a notícia agendada |
| `status` | `publicado` ou `rascunho` (rascunho não aparece no site) |
| `imagem_url` | Imagem de capa (link ou caminho no repositório) |
| `conteudo_html` | Texto formatado em HTML, gerado pelo editor |

### Como publicar uma notícia

1. Abra `noticias-editor.html` (no site publicado ou em um servidor local).
2. Clique em **+ Nova notícia**, preencha os campos e escreva o texto com a barra de formatação: estilos de título, fonte, tamanho, negrito, itálico, sublinhado, tachado, cores, marca-texto, alinhamento, listas, recuo, links, imagens, vídeos do YouTube/Vimeo, tabelas, linha separadora, limpar formatação e edição direta do HTML.
3. Clique em **Salvar notícia**. Ela fica guardada neste navegador.
4. Clique em **Baixar noticias.csv** e envie esse arquivo ao repositório, substituindo o anterior (GitHub: *Add file → Upload files*).
5. O catálogo passa a mostrar a notícia na próxima atualização da página.

Observações:
- O botão **Copiar CSV desta notícia** (ao lado de *Salvar notícia*) copia só a linha da notícia que está no formulário, sem precisar salvá-la. Cole essa linha no fim do `noticias.csv`. Marque *incluir cabeçalho* se for criar um arquivo novo.
- O editor carrega o `noticias.csv` que está ao lado dele. Para continuar de outro computador, use **Carregar um CSV…**.
- Imagens enviadas pelo editor são embutidas no CSV e deixam o arquivo grande. Prefira colocar a imagem no repositório (ex.: `noticias/foto.jpg`) e usar o caminho.
- O HTML é limpo ao salvar e de novo ao exibir: scripts, eventos (`onclick`...), links `javascript:` e vídeos que não sejam do YouTube/Vimeo são removidos.
- Quem tiver acesso ao endereço do editor consegue abrir a página, mas só quem enviar o CSV ao repositório consegue publicar.
- Para ler as notícias de outro endereço, troque `NEWS_URL` no `index.html` ou use `?news=ENDERECO`.

## Tema de Natal

O `index.html` tem neve animada, luzinhas no cabeçalho e um botão **❄ Neve** no canto da tela para ligar e desligar (a escolha fica salva no navegador). Quem usa a configuração "reduzir movimento" do sistema começa com a neve desligada. A neve também se acumula em algumas superfícies: sobre o painel de filtros, o banner, as abas, o botão da neve e alguns cards (de revistas e de notícias). Ela vai crescendo devagar, em cerca de um a dois minutos, e some junto com a neve quando você desliga o botão. A altura final e o tempo de cada uma estão nas variáveis `--h` e `--t` do bloco "NATAL: neve acumulada" do CSS, e os cards afetados são escolhidos por `:nth-child` nesse mesmo bloco. Para remover o tema depois das festas, apague no `index.html` o bloco de CSS e o bloco de script marcados com "Tema de Natal"/"NATAL", o `<canvas id="snow">` e a `<div class="lights">`.

## Observações

- Os números ao lado de cada revista e categoria no menu de filtros se atualizam conforme os filtros marcados: cada um mostra quantas revistas apareceriam ao marcar aquela opção, respeitando país, década, busca e o outro grupo de caixas. Opções com 0 ficam esmaecidas.
- Na lista de categorias, marcar mais de uma mostra as revistas que têm qualquer uma delas (ex.: Aeromodelismo + Ferromodelismo mostra as duas categorias). Os filtros de país, década e busca continuam restringindo o resultado.
- O catálogo carrega conforme a rolagem: 12 revistas por vez, e mais 12 a cada vez que o fim da lista se aproxima. O tamanho do bloco está na constante `PAGE`, no `index.html`.
- PDFs hospedados no próprio repositório abrem no leitor sem problemas. Links de outros sites só abrem se o site permitir exibição em iframe; o botão **Abrir em nova aba** serve de alternativa.
- GitHub limita arquivos comuns a 100 MB.
