# Estante de leituras, com a Open Library

Você vai fazer uma página para procurar livros e guardar os que quer ler. A estante continua lá quando a pessoa fecha o navegador.

![Resultados da busca por Dom Casmurro e a estante com um livro guardado](../docs/img/projetos/open-library.jpg)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

Abra no navegador: https://openlibrary.org/search.json?q=dom+casmurro&limit=2&fields=key,title,author_name,cover_i

```json
{
  "numFound": 88,
  "docs": [
    {
      "key": "/works/OL1003040W",
      "title": "Dom Casmurro",
      "author_name": ["Machado de Assis"],
      "cover_i": 647501
    }
  ]
}
```

- `q` é o que você procura, `limit` é a quantidade máxima e `fields` escolhe os campos da resposta.
- `key` identifica o livro. Não existem dois com o mesmo valor.
- `cover_i` é o número da capa, que fica em `https://covers.openlibrary.org/b/id/647501-M.jpg`. Alguns livros não têm capa nem autor.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `estante` e abra no VS Code. Dentro dela, crie três arquivos vazios:

- `index.html`, com o que aparece na página
- `style.css`, com as cores e os tamanhos
- `script.js`, com o que a página faz

**Teste agora:** os três arquivos aparecem na lista à esquerda do VS Code.

### Passo 2: monte a página

Coloque no `index.html`:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Estante de leituras</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Estante de leituras</h1>
  <form id="busca">
    <label for="termo">Livro ou autor</label>
    <input id="termo" required>
    <button id="botao">Buscar</button>
  </form>
  <p id="aviso" role="status"></p>
  <ul id="resultados"></ul>

  <h2>Minha estante</h2>
  <p id="vazia">Nenhum livro ainda. Busque um e clique em Guardar.</p>
  <ul id="estante"></ul>

  <script src="script.js"></script>
</body>
</html>
```

São duas listas: uma para os resultados da busca e outra para os livros guardados.

**Teste agora:** abra o `index.html`. Aparecem a busca e a estante vazia.

### Passo 3: busque os livros

Coloque no `script.js`:

```js
const formulario = document.querySelector("#busca");
const campoTermo = document.querySelector("#termo");
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const listaResultados = document.querySelector("#resultados");
const listaEstante = document.querySelector("#estante");
const avisoVazia = document.querySelector("#vazia");

async function buscar(termo) {
  const busca = new URLSearchParams({ q: termo, limit: 6, fields: "key,title,author_name,cover_i" });
  const resposta = await fetch(`https://openlibrary.org/search.json?${busca}`);
  const dados = await resposta.json();
  console.log(dados.docs);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const termo = campoTermo.value.trim();
  if (termo) buscar(termo);
});
```

- `document.querySelector("#termo")` acha na página o elemento com aquele `id`.
- O evento `submit` acontece quando a pessoa clica em Buscar ou aperta Enter. O `preventDefault()` impede a página de recarregar.
- `URLSearchParams` monta a parte do endereço que vem depois do `?` e cuida de espaços e acentos.
- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.

**Teste agora:** abra o console com F12 e busque `dom casmurro`. Aparece uma lista com até 6 livros.

### Passo 4: mostre os resultados

Acrescente no fim do `script.js`:

```js
function criarItem(livro, textoBotao, aoClicar) {
  const item = document.createElement("li");

  const capa = document.createElement("img");
  capa.alt = "";
  if (livro.cover_i) capa.src = `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg`;

  const titulo = document.createElement("strong");
  titulo.textContent = livro.title;

  const autor = document.createElement("span");
  autor.textContent = livro.author_name?.[0] ?? "Autor não informado";

  const acao = document.createElement("button");
  acao.textContent = textoBotao;
  acao.setAttribute("aria-label", `${textoBotao} ${livro.title}`);
  acao.addEventListener("click", aoClicar);

  item.append(capa, titulo, autor, acao);
  return item;
}

function guardar(livro) {
  console.log("Guardar", livro.title);
}
```

E troque a função `buscar`:

```js
async function buscar(termo) {
  const busca = new URLSearchParams({ q: termo, limit: 6, fields: "key,title,author_name,cover_i" });
  const resposta = await fetch(`https://openlibrary.org/search.json?${busca}`);
  const dados = await resposta.json();
  const itens = dados.docs.map((livro) => criarItem(livro, "Guardar", () => guardar(livro)));
  listaResultados.replaceChildren(...itens);
}
```

- `criarItem` monta um livro com capa, título, autor e botão. A estante vai usar a mesma função, com outro texto no botão.
- `livro.author_name?.[0]` pega o primeiro autor, e não dá erro se o livro não tiver nenhum.
- O `aria-label` diz ao leitor de tela qual livro aquele botão guarda.
- `replaceChildren` troca os resultados antigos pelos novos.

**Teste agora:** busque de novo. Os livros aparecem, e clicar em Guardar escreve o título no console.

### Passo 5: guarde na estante

Troque a função `guardar`:

```js
function guardar(livro) {
  if (estante.some((guardado) => guardado.key === livro.key)) {
    aviso.textContent = `"${livro.title}" já está na estante.`;
    return;
  }
  estante.push(livro);
  aviso.textContent = `"${livro.title}" foi para a estante.`;
  mostrarEstante();
}
```

E acrescente no fim do `script.js`:

```js
let estante = [];

function remover(livro) {
  estante = estante.filter((guardado) => guardado.key !== livro.key);
  mostrarEstante();
}

function mostrarEstante() {
  const itens = estante.map((livro) => criarItem(livro, "Remover", () => remover(livro)));
  listaEstante.replaceChildren(...itens);
  avisoVazia.hidden = estante.length > 0;
}
```

- `estante` é a lista dos livros guardados. Toda vez que ela muda, `mostrarEstante` desenha a lista de novo.
- `some` responde se já existe um livro com aquela `key`, para não guardar repetido.
- `filter` cria uma lista nova sem o livro removido.

**Teste agora:** guarde dois livros e remova um. Atualize a página: a estante some, porque ainda não foi salva.

### Passo 6: salve no navegador

Acrescente no fim do `script.js`:

```js
function salvar() {
  localStorage.setItem("estante", JSON.stringify(estante));
}

function carregar() {
  estante = JSON.parse(localStorage.getItem("estante") ?? "[]");
  mostrarEstante();
}

carregar();
```

E chame `salvar` quando a estante mudar. Troque estas duas funções:

```js
function guardar(livro) {
  if (estante.some((guardado) => guardado.key === livro.key)) {
    aviso.textContent = `"${livro.title}" já está na estante.`;
    return;
  }
  estante.push(livro);
  aviso.textContent = `"${livro.title}" foi para a estante.`;
  salvar();
  mostrarEstante();
}
```

```js
function remover(livro) {
  estante = estante.filter((guardado) => guardado.key !== livro.key);
  salvar();
  mostrarEstante();
}
```

- O `localStorage` guarda textos no navegador, e eles continuam lá depois de fechar a página.
- Como ele só aceita texto, `JSON.stringify` transforma a lista em texto e `JSON.parse` faz o caminho de volta.
- Na primeira visita não há nada salvo, e o `?? "[]"` começa com uma lista vazia.

**Teste agora:** guarde um livro e atualize a página. Ele continua na estante.

### Passo 7: trate a busca vazia e os erros

Troque a função `buscar` pela versão final:

```js
async function buscar(termo) {
  const busca = new URLSearchParams({ q: termo, limit: 6, fields: "key,title,author_name,cover_i" });
  botao.disabled = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(`https://openlibrary.org/search.json?${busca}`);
    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    const itens = dados.docs.map((livro) => criarItem(livro, "Guardar", () => guardar(livro)));
    listaResultados.replaceChildren(...itens);
    aviso.textContent = itens.length ? "" : "Nenhum livro encontrado.";
  } catch {
    aviso.textContent = "Não consegui buscar os livros. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}
```

- O JavaScript tenta rodar o que está no `try`. Se algo falhar, ele pula para o `catch`, e a página mostra o aviso em vez de ficar parada.
- `resposta.ok` é falso quando a API responde com erro. O `throw` manda esse caso para o `catch` também.
- O `finally` roda nos dois casos e libera o botão de novo.

**Teste agora:** busque `zzzzqqqq` e veja "Nenhum livro encontrado". Depois, na aba Rede (Network) do F12, escolha "Offline" e busque um livro que você ainda não buscou. O navegador guarda algumas respostas recentes, e uma busca repetida poderia funcionar.

### Passo 8: arrume o visual

Coloque no `style.css`:

```css
* { box-sizing: border-box; }
[hidden] { display: none; }

body {
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1f2430;
  background: #f6f4ee;
}

button, input, select {
  padding: 0.6rem 0.8rem;
  font: inherit;
  border: 1px solid #7a8090;
  border-radius: 6px;
}

button {
  color: #fff;
  background: #1f4fd8;
  border-color: #1f4fd8;
  cursor: pointer;
}

button:disabled { opacity: 0.6; cursor: default; }

form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  gap: 1rem;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.75rem;
  background: #fff;
  border-radius: 12px;
}

li img { height: 11rem; object-fit: contain; background: #e9e6dc; }
li img:not([src]) { visibility: hidden; }
li button { margin-top: auto; }
```

`li img:not([src])` esconde a imagem dos livros sem capa, mas mantém o espaço, e os cartões ficam alinhados.

**Teste agora:** atualize a página. Os resultados e a estante aparecem em cartões.

## Se der errado

- A busca demora: essa API é mais lenta que as outras em alguns momentos. O "Buscando..." mostra que a página está trabalhando.
- O mesmo título aparece várias vezes: são cadastros diferentes na Open Library, cada um com sua `key`.
- "Cannot access 'estante' before initialization": o `carregar();` precisa ficar na última linha do arquivo.
- Quer começar de novo: no F12, abra Aplicativo (Application), Armazenamento local (Local storage) e apague `estante`.

## Está pronto quando

- [ ] A busca funciona por título e por autor
- [ ] O mesmo livro não entra duas vezes
- [ ] A estante continua depois de atualizar a página
- [ ] Livro sem capa ou sem autor não quebra a página

## Para continuar

- Separe a estante em "Quero ler", "Lendo" e "Lido".
- Deixe a pessoa dar uma nota para cada livro.
- Mostre quantos livros há na estante.

## Código completo

<details>
<summary>Ver os três arquivos prontos</summary>

`index.html`

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Estante de leituras</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Estante de leituras</h1>
  <form id="busca">
    <label for="termo">Livro ou autor</label>
    <input id="termo" required>
    <button id="botao">Buscar</button>
  </form>
  <p id="aviso" role="status"></p>
  <ul id="resultados"></ul>

  <h2>Minha estante</h2>
  <p id="vazia">Nenhum livro ainda. Busque um e clique em Guardar.</p>
  <ul id="estante"></ul>

  <script src="script.js"></script>
</body>
</html>
```

`style.css`

```css
* { box-sizing: border-box; }
[hidden] { display: none; }

body {
  max-width: 40rem;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1f2430;
  background: #f6f4ee;
}

button, input, select {
  padding: 0.6rem 0.8rem;
  font: inherit;
  border: 1px solid #7a8090;
  border-radius: 6px;
}

button {
  color: #fff;
  background: #1f4fd8;
  border-color: #1f4fd8;
  cursor: pointer;
}

button:disabled { opacity: 0.6; cursor: default; }

form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
}

ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  gap: 1rem;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.75rem;
  background: #fff;
  border-radius: 12px;
}

li img { height: 11rem; object-fit: contain; background: #e9e6dc; }
li img:not([src]) { visibility: hidden; }
li button { margin-top: auto; }
```

`script.js`

```js
const formulario = document.querySelector("#busca");
const campoTermo = document.querySelector("#termo");
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const listaResultados = document.querySelector("#resultados");
const listaEstante = document.querySelector("#estante");
const avisoVazia = document.querySelector("#vazia");

async function buscar(termo) {
  const busca = new URLSearchParams({ q: termo, limit: 6, fields: "key,title,author_name,cover_i" });
  botao.disabled = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(`https://openlibrary.org/search.json?${busca}`);
    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    const itens = dados.docs.map((livro) => criarItem(livro, "Guardar", () => guardar(livro)));
    listaResultados.replaceChildren(...itens);
    aviso.textContent = itens.length ? "" : "Nenhum livro encontrado.";
  } catch {
    aviso.textContent = "Não consegui buscar os livros. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const termo = campoTermo.value.trim();
  if (termo) buscar(termo);
});

function criarItem(livro, textoBotao, aoClicar) {
  const item = document.createElement("li");

  const capa = document.createElement("img");
  capa.alt = "";
  if (livro.cover_i) capa.src = `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg`;

  const titulo = document.createElement("strong");
  titulo.textContent = livro.title;

  const autor = document.createElement("span");
  autor.textContent = livro.author_name?.[0] ?? "Autor não informado";

  const acao = document.createElement("button");
  acao.textContent = textoBotao;
  acao.setAttribute("aria-label", `${textoBotao} ${livro.title}`);
  acao.addEventListener("click", aoClicar);

  item.append(capa, titulo, autor, acao);
  return item;
}

function guardar(livro) {
  if (estante.some((guardado) => guardado.key === livro.key)) {
    aviso.textContent = `"${livro.title}" já está na estante.`;
    return;
  }
  estante.push(livro);
  aviso.textContent = `"${livro.title}" foi para a estante.`;
  salvar();
  mostrarEstante();
}

let estante = [];

function remover(livro) {
  estante = estante.filter((guardado) => guardado.key !== livro.key);
  salvar();
  mostrarEstante();
}

function mostrarEstante() {
  const itens = estante.map((livro) => criarItem(livro, "Remover", () => remover(livro)));
  listaEstante.replaceChildren(...itens);
  avisoVazia.hidden = estante.length > 0;
}

function salvar() {
  localStorage.setItem("estante", JSON.stringify(estante));
}

function carregar() {
  estante = JSON.parse(localStorage.getItem("estante") ?? "[]");
  mostrarEstante();
}

carregar();
```

</details>

Documentação oficial: https://openlibrary.org/developers/api
