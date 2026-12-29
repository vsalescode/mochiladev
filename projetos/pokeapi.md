# Pokédex, com a PokéAPI

Você vai fazer uma Pokédex: a pessoa digita o nome ou o número de um Pokémon e vê a imagem, os tipos, a altura, o peso e os atributos.

![Pokédex mostrando o Pikachu](../docs/img/projetos/pokeapi.png)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

O nome ou o número vai no fim do endereço. Abra no navegador: https://pokeapi.co/api/v2/pokemon/pikachu

A resposta é enorme. Estas são as partes que você vai usar:

```json
{
  "id": 25,
  "name": "pikachu",
  "height": 4,
  "weight": 60,
  "types": [{ "type": { "name": "electric" } }],
  "stats": [{ "base_stat": 35, "stat": { "name": "hp" } }],
  "sprites": { "other": { "official-artwork": { "front_default": "https://..." } } }
}
```

A altura vem em decímetros e o peso, em hectogramas. Dividindo por 10, você tem metros e quilos: o Pikachu mede 0,4 m e pesa 6 kg. Os textos vêm em inglês.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `pokedex` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Pokédex</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Pokédex</h1>
  <form id="busca">
    <label for="nome">Nome ou número</label>
    <input id="nome" placeholder="pikachu" autocapitalize="none" required>
    <button id="botao">Buscar</button>
  </form>
  <p id="aviso" role="status"></p>

  <article id="ficha" hidden>
    <img id="imagem" alt="">
    <h2 id="titulo"></h2>
    <p id="tipos"></p>
    <p id="medidas"></p>
    <ul id="atributos"></ul>
  </article>

  <script src="script.js"></script>
</body>
</html>
```

- A ficha começa com `hidden`, que a deixa escondida até existir um Pokémon para mostrar.
- `required` impede a busca com o campo vazio.

**Teste agora:** abra o `index.html`. Aparecem só o título, o campo e o botão.

### Passo 3: leia o que foi digitado

Coloque no `script.js`:

```js
const formulario = document.querySelector("#busca");
const campoNome = document.querySelector("#nome");
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const ficha = document.querySelector("#ficha");
const imagem = document.querySelector("#imagem");
const titulo = document.querySelector("#titulo");
const tipos = document.querySelector("#tipos");
const medidas = document.querySelector("#medidas");
const atributos = document.querySelector("#atributos");

function buscar(nome) {
  console.log("Vou buscar", nome);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nome = campoNome.value.trim().toLowerCase();
  if (nome) buscar(nome);
});
```

- `document.querySelector("#nome")` acha na página o elemento com aquele `id`.
- O evento `submit` acontece quando a pessoa clica em Buscar ou aperta Enter. O `preventDefault()` impede a página de recarregar.
- `trim()` tira os espaços das pontas e `toLowerCase()` deixa tudo minúsculo, porque a API só conhece `pikachu`, com letra minúscula.

**Teste agora:** abra o console com F12, digite `Pikachu` e clique em Buscar. Aparece "Vou buscar pikachu".

### Passo 4: busque na API

Troque a função `buscar` inteira por esta:

```js
async function buscar(nome) {
  const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`);
  const pokemon = await resposta.json();
  console.log(pokemon);
}
```

- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.
- As crases com `${...}` colocam o nome dentro do endereço. O `encodeURIComponent` cuida de espaços e símbolos que quebrariam o endereço.

**Teste agora:** busque `pikachu`. No console, clique na setinha do objeto e procure `name`, `types` e `stats`.

### Passo 5: mostre a ficha

Acrescente no fim do `script.js`:

```js
function mostrar(pokemon) {
  imagem.src = pokemon.sprites.other["official-artwork"].front_default ?? "";
  titulo.textContent = `#${pokemon.id} ${pokemon.name}`;
  tipos.textContent = pokemon.types.map((item) => item.type.name).join(" e ");

  const altura = (pokemon.height / 10).toLocaleString("pt-BR");
  const peso = (pokemon.weight / 10).toLocaleString("pt-BR");
  medidas.textContent = `${altura} m e ${peso} kg`;

  const itens = pokemon.stats.map((item) => {
    const linha = document.createElement("li");
    linha.textContent = `${item.stat.name}: ${item.base_stat}`;
    return linha;
  });
  atributos.replaceChildren(...itens);

  ficha.hidden = false;
}
```

E troque a função `buscar`:

```js
async function buscar(nome) {
  const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`);
  const pokemon = await resposta.json();
  mostrar(pokemon);
}
```

- Cada ponto entra um nível no objeto: `item.type.name` é o `name` que está dentro de `type`. Em `official-artwork` há um traço, por isso ele vai entre colchetes e aspas.
- `map` passa por cada tipo e fica só com o nome. O `join` junta tudo em um texto.
- `createElement` cria uma linha para cada atributo, e `replaceChildren` troca as linhas antigas pelas novas.

**Teste agora:** busque `pikachu` e depois `6`. A ficha muda para o charizard.

### Passo 6: trate nome errado e falta de internet

Troque a função `buscar` pela versão final:

```js
async function buscar(nome) {
  botao.disabled = true;
  ficha.hidden = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`);

    if (resposta.status === 404) {
      aviso.textContent = "Não achei esse Pokémon. Confira o nome.";
      return;
    }

    if (!resposta.ok) throw new Error("A API respondeu com erro");
    mostrar(await resposta.json());
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não consegui buscar. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}
```

- O JavaScript tenta rodar o que está no `try`. Se algo falhar, ele pula para o `catch`, e a página mostra o aviso em vez de ficar parada.
- `resposta.ok` é falso quando a API responde com erro. O `throw` manda esse caso para o `catch` também.
- O `finally` roda nos dois casos e libera o botão de novo.
- O 404 quer dizer "não encontrado" e tem um aviso só dele, porque a pessoa precisa corrigir o nome.

**Teste agora:** busque `pikachuu` e veja o aviso. Depois, na aba Rede (Network) do F12, escolha "Offline" e busque `bulbasaur`. Use um nome que você ainda não buscou, porque o navegador guarda as respostas recentes e mostraria a antiga.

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

article {
  padding: 1.25rem;
  text-align: center;
  background: #fff;
  border-radius: 12px;
}

article img { width: 14rem; max-width: 100%; aspect-ratio: 1; }
article h2 { margin: 0; text-transform: capitalize; }
article p { margin: 0.25rem 0; }

ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

li { padding: 0.4rem; background: #eef1fb; border-radius: 6px; }
```

**Teste agora:** atualize a página e busque de novo. A ficha aparece em um cartão branco, com os atributos em colunas.

## Se der errado

- "Cannot read properties of undefined": algum nome do caminho está errado. Compare com o objeto que o passo 4 mostrou no console.
- Alguns Pokémon não são achados pelo nome comum: os que têm várias formas usam nomes compostos, como `deoxys-normal`. Busque pelo número.
- A imagem não aparece: poucos Pokémon não têm essa arte. A ficha continua funcionando.

## Está pronto quando

- [ ] A busca funciona por nome e por número
- [ ] Letra maiúscula não atrapalha
- [ ] Altura e peso estão em metros e quilos
- [ ] Um nome errado mostra um aviso

## Para continuar

- Traduza os tipos e os atributos com um objeto, como `{ electric: "elétrico" }`.
- Crie botões "Anterior" e "Próximo", usando o número.
- Mostre os atributos em barras, com o elemento `<meter>`.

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
  <title>Pokédex</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Pokédex</h1>
  <form id="busca">
    <label for="nome">Nome ou número</label>
    <input id="nome" placeholder="pikachu" autocapitalize="none" required>
    <button id="botao">Buscar</button>
  </form>
  <p id="aviso" role="status"></p>

  <article id="ficha" hidden>
    <img id="imagem" alt="">
    <h2 id="titulo"></h2>
    <p id="tipos"></p>
    <p id="medidas"></p>
    <ul id="atributos"></ul>
  </article>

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

article {
  padding: 1.25rem;
  text-align: center;
  background: #fff;
  border-radius: 12px;
}

article img { width: 14rem; max-width: 100%; aspect-ratio: 1; }
article h2 { margin: 0; text-transform: capitalize; }
article p { margin: 0.25rem 0; }

ul {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

li { padding: 0.4rem; background: #eef1fb; border-radius: 6px; }
```

`script.js`

```js
const formulario = document.querySelector("#busca");
const campoNome = document.querySelector("#nome");
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const ficha = document.querySelector("#ficha");
const imagem = document.querySelector("#imagem");
const titulo = document.querySelector("#titulo");
const tipos = document.querySelector("#tipos");
const medidas = document.querySelector("#medidas");
const atributos = document.querySelector("#atributos");

async function buscar(nome) {
  botao.disabled = true;
  ficha.hidden = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nome)}`);

    if (resposta.status === 404) {
      aviso.textContent = "Não achei esse Pokémon. Confira o nome.";
      return;
    }

    if (!resposta.ok) throw new Error("A API respondeu com erro");
    mostrar(await resposta.json());
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não consegui buscar. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nome = campoNome.value.trim().toLowerCase();
  if (nome) buscar(nome);
});

function mostrar(pokemon) {
  imagem.src = pokemon.sprites.other["official-artwork"].front_default ?? "";
  titulo.textContent = `#${pokemon.id} ${pokemon.name}`;
  tipos.textContent = pokemon.types.map((item) => item.type.name).join(" e ");

  const altura = (pokemon.height / 10).toLocaleString("pt-BR");
  const peso = (pokemon.weight / 10).toLocaleString("pt-BR");
  medidas.textContent = `${altura} m e ${peso} kg`;

  const itens = pokemon.stats.map((item) => {
    const linha = document.createElement("li");
    linha.textContent = `${item.stat.name}: ${item.base_stat}`;
    return linha;
  });
  atributos.replaceChildren(...itens);

  ficha.hidden = false;
}
```

</details>

Documentação oficial: https://pokeapi.co/v2/
