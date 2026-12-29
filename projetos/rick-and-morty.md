# Galeria com filtros, com a Rick and Morty API

Você vai fazer uma galeria de personagens com busca por nome e filtro por situação: vivo, morto ou desconhecido.

![Galeria de personagens filtrada pelo nome Rick](../docs/img/projetos/rick-and-morty.jpg)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

Os filtros vão depois do `?`, separados por `&`. Abra no navegador: https://rickandmortyapi.com/api/character/?name=rick&status=alive

```json
{
  "info": { "count": 29, "pages": 2 },
  "results": [
    {
      "name": "Rick Sanchez",
      "status": "Alive",
      "species": "Human",
      "image": "https://rickandmortyapi.com/api/character/avatar/1.jpeg"
    }
  ]
}
```

Cortei alguns campos. Os personagens estão em `results`, no máximo 20 por vez, e `info.count` é o total encontrado. Quando ninguém combina com o filtro, a API responde com o erro 404.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `galeria` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Galeria Rick and Morty</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Galeria Rick and Morty</h1>
  <form id="filtros">
    <label for="nome">Nome</label>
    <input id="nome">

    <label for="situacao">Situação</label>
    <select id="situacao">
      <option value="">Todas</option>
      <option value="alive">Vivo</option>
      <option value="dead">Morto</option>
      <option value="unknown">Desconhecida</option>
    </select>

    <button id="botao">Filtrar</button>
  </form>
  <p id="aviso" role="status"></p>
  <ul id="galeria"></ul>

  <script src="script.js"></script>
</body>
</html>
```

Em cada `option`, a pessoa lê o texto em português, e o `value` guarda a palavra em inglês que a API entende.

**Teste agora:** abra o `index.html`. O formulário aparece, e a galeria ainda está vazia.

### Passo 3: busque os personagens

Coloque no `script.js`:

```js
const filtros = document.querySelector("#filtros");
const campoNome = document.querySelector("#nome");
const campoSituacao = document.querySelector("#situacao");
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const galeria = document.querySelector("#galeria");

async function buscar() {
  const resposta = await fetch("https://rickandmortyapi.com/api/character/");
  const dados = await resposta.json();
  console.log(dados.results);
}

buscar();
```

- `document.querySelector("#galeria")` acha na página o elemento com aquele `id`.
- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.

**Teste agora:** atualize a página e abra o console com F12. Aparece uma lista com 20 personagens.

### Passo 4: mostre os cards

Acrescente no fim do `script.js`:

```js
function criarCard(personagem) {
  const card = document.createElement("li");

  const imagem = document.createElement("img");
  imagem.loading = "lazy";
  imagem.src = personagem.image;
  imagem.alt = "";

  const nome = document.createElement("h2");
  nome.textContent = personagem.name;

  const detalhes = document.createElement("p");
  detalhes.textContent = `${personagem.species}, ${personagem.status}`;

  card.append(imagem, nome, detalhes);
  return card;
}
```

E troque a função `buscar`:

```js
async function buscar() {
  const resposta = await fetch("https://rickandmortyapi.com/api/character/");
  const dados = await resposta.json();
  galeria.replaceChildren(...dados.results.map(criarCard));
}
```

- `createElement` cria um elemento novo, e `append` coloca um dentro do outro.
- `map(criarCard)` roda a função para cada personagem e devolve uma lista de cards.
- `replaceChildren` tira os cards antigos e coloca os novos.
- `loading = "lazy"` deixa para baixar cada foto só quando ela estiver perto de aparecer na tela. São 20 por busca, e a API limita os pedidos.
- O `alt` da imagem fica vazio porque o nome já está escrito logo abaixo.

**Teste agora:** a página mostra 20 personagens com foto, nome e espécie.

### Passo 5: ligue os filtros

Troque a função `buscar`:

```js
async function buscar() {
  const busca = new URLSearchParams({ name: campoNome.value.trim(), status: campoSituacao.value });
  const resposta = await fetch(`https://rickandmortyapi.com/api/character/?${busca}`);
  const dados = await resposta.json();
  galeria.replaceChildren(...dados.results.map(criarCard));
}
```

E acrescente no fim do `script.js`:

```js
filtros.addEventListener("submit", (evento) => {
  evento.preventDefault();
  buscar();
});
```

- `URLSearchParams` monta a parte do endereço que vem depois do `?` e cuida de espaços e acentos.
- O evento `submit` acontece quando a pessoa clica em Filtrar ou aperta Enter. O `preventDefault()` impede a página de recarregar.

**Teste agora:** digite `rick`, escolha "Vivo" e clique em Filtrar. A galeria muda.

### Passo 6: trate a busca vazia e os erros

Procure por `zzzz`. A página não muda, e o console mostra um erro, porque a API respondeu 404 e não mandou `results`. Troque a função `buscar` pela versão final:

```js
async function buscar() {
  const busca = new URLSearchParams({ name: campoNome.value.trim(), status: campoSituacao.value });
  botao.disabled = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(`https://rickandmortyapi.com/api/character/?${busca}`);

    if (resposta.status === 404) {
      galeria.replaceChildren();
      aviso.textContent = "Nenhum personagem com esse filtro.";
      return;
    }

    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    galeria.replaceChildren(...dados.results.map(criarCard));
    aviso.textContent = `Mostrando ${dados.results.length} de ${dados.info.count}.`;
  } catch {
    aviso.textContent = "Não consegui buscar os personagens. Confira sua internet, espere um pouco e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}
```

- O JavaScript tenta rodar o que está no `try`. Se algo falhar, ele pula para o `catch`, e a página mostra o aviso em vez de ficar parada.
- `resposta.ok` é falso quando a API responde com erro. O `throw` manda esse caso para o `catch` também.
- O `finally` roda nos dois casos e libera o botão de novo.

**Teste agora:** procure por `zzzz` de novo e veja "Nenhum personagem com esse filtro". Depois, na aba Rede (Network) do F12, escolha "Offline" e procure por `summer` para ver o outro aviso. Use um nome que você ainda não buscou, porque o navegador guarda as respostas recentes e mostraria a antiga.

### Passo 7: arrume o visual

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
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 1rem;
  padding: 0;
  list-style: none;
}

li { overflow: hidden; background: #fff; border-radius: 12px; }
li img { display: block; width: 100%; aspect-ratio: 1; }
li h2 { margin: 0.6rem 0.75rem 0; font-size: 1rem; }
li p { margin: 0 0.75rem 0.75rem; font-size: 0.9rem; }
```

`auto-fill` com `minmax` coloca na linha quantos cards couberem. No celular ficam dois, e na tela grande, mais.

**Teste agora:** diminua a janela. O número de colunas muda sozinho.

## Se der errado

- "Cannot read properties of undefined (reading 'map')": a API não mandou `results`. Veja se você já está na versão do passo 6.
- O console mostra 429 ou "blocked by CORS policy": você fez muitos pedidos em pouco tempo, e as fotos também contam. Espere um minuto e atualize a página.
- O filtro não muda nada: confira se os `value` das opções estão em inglês.
- Só aparecem 20: é o limite por página da API. A primeira sugestão abaixo resolve.

## Está pronto quando

- [ ] A galeria abre com personagens
- [ ] Nome e situação funcionam juntos
- [ ] Uma busca sem resultado mostra um aviso
- [ ] Os cards se ajeitam no celular

## Para continuar

- Crie um botão "Ver mais", que busca a próxima página. O endereço dela vem em `info.next`.
- Traduza a espécie e a situação.
- Ao clicar em um card, mostre a origem e o número de episódios.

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
  <title>Galeria Rick and Morty</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Galeria Rick and Morty</h1>
  <form id="filtros">
    <label for="nome">Nome</label>
    <input id="nome">

    <label for="situacao">Situação</label>
    <select id="situacao">
      <option value="">Todas</option>
      <option value="alive">Vivo</option>
      <option value="dead">Morto</option>
      <option value="unknown">Desconhecida</option>
    </select>

    <button id="botao">Filtrar</button>
  </form>
  <p id="aviso" role="status"></p>
  <ul id="galeria"></ul>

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
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 1rem;
  padding: 0;
  list-style: none;
}

li { overflow: hidden; background: #fff; border-radius: 12px; }
li img { display: block; width: 100%; aspect-ratio: 1; }
li h2 { margin: 0.6rem 0.75rem 0; font-size: 1rem; }
li p { margin: 0 0.75rem 0.75rem; font-size: 0.9rem; }
```

`script.js`

```js
const filtros = document.querySelector("#filtros");
const campoNome = document.querySelector("#nome");
const campoSituacao = document.querySelector("#situacao");
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const galeria = document.querySelector("#galeria");

async function buscar() {
  const busca = new URLSearchParams({ name: campoNome.value.trim(), status: campoSituacao.value });
  botao.disabled = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(`https://rickandmortyapi.com/api/character/?${busca}`);

    if (resposta.status === 404) {
      galeria.replaceChildren();
      aviso.textContent = "Nenhum personagem com esse filtro.";
      return;
    }

    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    galeria.replaceChildren(...dados.results.map(criarCard));
    aviso.textContent = `Mostrando ${dados.results.length} de ${dados.info.count}.`;
  } catch {
    aviso.textContent = "Não consegui buscar os personagens. Confira sua internet, espere um pouco e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}

buscar();

function criarCard(personagem) {
  const card = document.createElement("li");

  const imagem = document.createElement("img");
  imagem.loading = "lazy";
  imagem.src = personagem.image;
  imagem.alt = "";

  const nome = document.createElement("h2");
  nome.textContent = personagem.name;

  const detalhes = document.createElement("p");
  detalhes.textContent = `${personagem.species}, ${personagem.status}`;

  card.append(imagem, nome, detalhes);
  return card;
}

filtros.addEventListener("submit", (evento) => {
  evento.preventDefault();
  buscar();
});
```

</details>

Documentação oficial: https://rickandmortyapi.com/documentation
