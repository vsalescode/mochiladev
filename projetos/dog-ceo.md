# Seu primeiro fetch, com a Dog CEO

Você vai fazer uma página com um botão. A cada clique, ela pede uma foto de cachorro para a API e mostra na tela. É o menor projeto da lista, e o que você aprende aqui aparece em todos os outros.

![Página com o botão Ver um cachorro e uma foto embaixo](../docs/img/projetos/dog-ceo.jpg)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

Abra este endereço no navegador: https://dog.ceo/api/breeds/image/random

A resposta é parecida com esta:

```json
{
  "message": "https://images.dog.ceo/breeds/kuvasz/n02104029_1988.jpg",
  "status": "success"
}
```

O endereço da foto está em `message`. Atualize a página e ele muda.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `cachorros` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Cachorro da vez</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Cachorro da vez</h1>
  <button id="botao">Ver um cachorro</button>
  <p id="aviso" role="status"></p>
  <img id="foto" alt="Foto de um cachorro" hidden>

  <script src="script.js"></script>
</body>
</html>
```

- Cada `id` é um nome que o JavaScript vai usar para achar aquele elemento.
- A foto começa com `hidden`, que a deixa escondida, porque ainda não existe foto para mostrar.
- O parágrafo `aviso` está vazio e vai servir para as mensagens.

**Teste agora:** abra o `index.html` no navegador. O título e o botão aparecem, e o botão ainda não faz nada.

### Passo 3: faça o botão responder

Coloque no `script.js`:

```js
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const foto = document.querySelector("#foto");

function buscarCachorro() {
  console.log("Clicou!");
}

botao.addEventListener("click", buscarCachorro);
```

- `document.querySelector("#botao")` procura na página o elemento com o `id` igual a `botao`.
- `addEventListener` avisa o navegador: quando houver um clique neste botão, rode a função `buscarCachorro`.

**Teste agora:** atualize a página, abra o console com F12 e clique no botão. Aparece "Clicou!".

### Passo 4: peça uma foto para a API

Troque a função `buscarCachorro` inteira por esta:

```js
async function buscarCachorro() {
  const resposta = await fetch("https://dog.ceo/api/breeds/image/random");
  const dados = await resposta.json();
  console.log(dados);
}
```

- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.

**Teste agora:** clique no botão e olhe o console. Aparece um objeto com `message` e `status`, igual ao que você viu no navegador.

### Passo 5: mostre a foto

Troque a função de novo:

```js
async function buscarCachorro() {
  const resposta = await fetch("https://dog.ceo/api/breeds/image/random");
  const dados = await resposta.json();
  foto.src = dados.message;
  foto.hidden = false;
}
```

`foto.src` é o endereço da imagem. Quando ele muda, o navegador baixa e mostra a foto nova.

**Teste agora:** cada clique mostra outro cachorro.

### Passo 6: avise quando der erro

A internet pode cair no meio do caminho. Troque a função pela versão final:

```js
async function buscarCachorro() {
  botao.disabled = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch("https://dog.ceo/api/breeds/image/random");
    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    foto.src = dados.message;
    foto.hidden = false;
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não consegui buscar a foto. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}
```

- O JavaScript tenta rodar o que está no `try`. Se algo falhar, ele pula para o `catch`, e a página mostra o aviso em vez de ficar parada.
- `resposta.ok` é falso quando a API responde com erro. O `throw` manda esse caso para o `catch` também.
- O `finally` roda nos dois casos e libera o botão de novo.

**Teste agora:** no F12, abra a aba Rede (Network), troque "Sem limitação" (No throttling) por "Offline" e clique no botão. O aviso de erro aparece. Volte para "Sem limitação" e clique de novo: a foto carrega.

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

img {
  max-width: 100%;
  max-height: 70vh;
  border-radius: 12px;
}
```

**Teste agora:** atualize a página e diminua a janela. A foto encolhe junto e não passa da borda.

## Se der errado

- O botão não faz nada: veja se há uma mensagem em vermelho no console. Quase sempre é um nome digitado diferente entre o `id` do HTML e o `querySelector`.
- "Cannot read properties of null": o JavaScript não achou o elemento. Confira o `id` e se a linha do `<script>` está no fim do `body`.
- A foto demora: algumas são grandes. O texto "Buscando..." some quando o endereço chega, e a imagem pode levar mais um instante.

## Está pronto quando

- [ ] Cada clique traz uma foto
- [ ] O botão fica desligado enquanto busca
- [ ] Sem internet, aparece um aviso na página
- [ ] A foto cabe na tela do celular

## Para continuar

- Mostre a raça. Ela está dentro do endereço da foto, depois de `/breeds/`.
- Coloque uma lista para escolher a raça, com `https://dog.ceo/api/breeds/list/all`.
- Guarde as fotos favoritas em uma galeria.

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
  <title>Cachorro da vez</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Cachorro da vez</h1>
  <button id="botao">Ver um cachorro</button>
  <p id="aviso" role="status"></p>
  <img id="foto" alt="Foto de um cachorro" hidden>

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

img {
  max-width: 100%;
  max-height: 70vh;
  border-radius: 12px;
}
```

`script.js`

```js
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const foto = document.querySelector("#foto");

async function buscarCachorro() {
  botao.disabled = true;
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch("https://dog.ceo/api/breeds/image/random");
    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    foto.src = dados.message;
    foto.hidden = false;
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não consegui buscar a foto. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}

botao.addEventListener("click", buscarCachorro);
```

</details>

Documentação oficial: https://dog.ceo/dog-api
