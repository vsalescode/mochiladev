# Quiz, com a Open Trivia DB

Você vai fazer um quiz de cinco perguntas, com quatro alternativas, que diz na hora se a resposta está certa e mostra a pontuação no fim.

![Pergunta do quiz com a alternativa certa em verde](../docs/img/projetos/open-trivia.png)

As perguntas dessa API são em inglês, então também serve para treinar a leitura.

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

Abra no navegador: https://opentdb.com/api.php?amount=5&type=multiple&encode=url3986

```json
{
  "response_code": 0,
  "results": [
    {
      "question": "Which%20of%20the%20following...",
      "correct_answer": "Wayne%20Rooney",
      "incorrect_answers": ["Cristiano%20Ronaldo", "Robin%20Van%20Persie", "David%20Beckham"]
    }
  ]
}
```

- `amount` é a quantidade de perguntas, e `type=multiple` pede quatro alternativas.
- `encode=url3986` troca espaços e símbolos por códigos, como `%20`. O JavaScript desfaz isso com `decodeURIComponent`.
- A certa vem separada das erradas, então você precisa misturar.
- A API aceita um pedido a cada 5 segundos. Antes disso, ela responde com o erro 429.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `quiz` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Quiz</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Quiz</h1>
  <p id="aviso" role="status">Cinco perguntas, em inglês. Vamos?</p>
  <button id="comecar">Começar</button>

  <section id="jogo" hidden>
    <p id="numero"></p>
    <h2 id="pergunta"></h2>
    <div id="alternativas"></div>
    <button id="proxima" hidden>Próxima</button>
  </section>

  <script src="script.js"></script>
</body>
</html>
```

O jogo e o botão "Próxima" começam com `hidden`, que os deixa escondidos até a hora de usar.

**Teste agora:** abra o `index.html`. Aparecem o título, a frase e o botão Começar.

### Passo 3: busque as perguntas

Coloque no `script.js`:

```js
const aviso = document.querySelector("#aviso");
const botaoComecar = document.querySelector("#comecar");
const jogo = document.querySelector("#jogo");
const numero = document.querySelector("#numero");
const pergunta = document.querySelector("#pergunta");
const alternativas = document.querySelector("#alternativas");
const botaoProxima = document.querySelector("#proxima");

let perguntas = [];
let atual = 0;
let pontos = 0;

async function comecar() {
  const resposta = await fetch("https://opentdb.com/api.php?amount=5&type=multiple&encode=url3986");
  const dados = await resposta.json();
  perguntas = dados.results;
  console.log(perguntas);
}

botaoComecar.addEventListener("click", comecar);
```

- `document.querySelector("#jogo")` acha na página o elemento com aquele `id`.
- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.
- `perguntas`, `atual` e `pontos` guardam o andamento do jogo. Usam `let` porque mudam de valor.

**Teste agora:** abra o console com F12 e clique em Começar. Aparece uma lista com cinco perguntas. Se clicar de novo em menos de 5 segundos, ela não vem.

### Passo 4: mostre a primeira pergunta

Acrescente no fim do `script.js`:

```js
function misturar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const sorteado = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[sorteado]] = [copia[sorteado], copia[i]];
  }
  return copia;
}

function mostrarPergunta() {
  const item = perguntas[atual];
  numero.textContent = `Pergunta ${atual + 1} de ${perguntas.length}`;
  pergunta.textContent = decodeURIComponent(item.question);
  botaoProxima.hidden = true;

  const opcoes = misturar([item.correct_answer, ...item.incorrect_answers]);
  const botoes = opcoes.map((opcao) => {
    const botao = document.createElement("button");
    botao.textContent = decodeURIComponent(opcao);
    botao.dataset.certa = opcao === item.correct_answer;
    botao.addEventListener("click", () => responder(botao));
    return botao;
  });
  alternativas.replaceChildren(...botoes);
}

function responder(botao) {
  console.log("Certa?", botao.dataset.certa);
}
```

E troque a função `comecar`:

```js
async function comecar() {
  const resposta = await fetch("https://opentdb.com/api.php?amount=5&type=multiple&encode=url3986");
  const dados = await resposta.json();
  perguntas = dados.results;
  atual = 0;
  pontos = 0;
  botaoComecar.hidden = true;
  jogo.hidden = false;
  mostrarPergunta();
}
```

- `misturar` passa pela lista de trás para a frente e troca cada item com outro sorteado. Sem ela, a certa seria sempre a primeira.
- `dataset.certa` guarda no próprio botão se ele é o certo.
- `atual + 1` aparece na tela porque as listas começam no zero.

**Teste agora:** clique em Começar. Aparece uma pergunta com quatro botões. Clique em cada um: só um deles escreve `true` no console.

### Passo 5: corrija a resposta

Troque a função `responder`:

```js
function responder(botao) {
  const acertou = botao.dataset.certa === "true";
  if (acertou) pontos++;
  aviso.textContent = acertou ? "Certa!" : "Errada. A certa está em verde.";

  for (const opcao of alternativas.children) {
    opcao.disabled = true;
    if (opcao.dataset.certa === "true") opcao.classList.add("certa");
  }
  if (!acertou) botao.classList.add("errada");

  botaoProxima.hidden = false;
}
```

E coloque as cores no `style.css`:

```css
.certa { background: #17663a; }
.errada { background: #a3262a; }
```

- O que fica em `dataset` vira texto, por isso a comparação é com `"true"`, entre aspas.
- `pontos++` soma 1.
- Os botões são desligados para ninguém responder duas vezes.

**Teste agora:** responda. A certa fica verde, a sua fica vermelha se você errou, e o botão Próxima aparece.

### Passo 6: passe para a próxima e mostre o resultado

Acrescente no fim do `script.js`:

```js
function avancar() {
  atual++;
  if (atual < perguntas.length) {
    aviso.textContent = "";
    mostrarPergunta();
    return;
  }
  jogo.hidden = true;
  aviso.textContent = `Fim! Você acertou ${pontos} de ${perguntas.length}.`;
  botaoComecar.textContent = "Jogar de novo";
  botaoComecar.hidden = false;
}

botaoProxima.addEventListener("click", avancar);
```

Enquanto houver pergunta, a função mostra a próxima. Quando acaba, ela esconde o jogo e mostra a pontuação.

**Teste agora:** jogue até o fim. A pontuação aparece, e "Jogar de novo" traz outras perguntas.

### Passo 7: trate os erros

Troque a função `comecar` pela versão final:

```js
async function comecar() {
  botaoComecar.disabled = true;
  aviso.textContent = "Buscando as perguntas...";

  try {
    const resposta = await fetch("https://opentdb.com/api.php?amount=5&type=multiple&encode=url3986");

    if (resposta.status === 429) {
      aviso.textContent = "A API pede um intervalo entre os jogos. Espere 5 segundos e tente de novo.";
      return;
    }

    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    if (dados.results.length === 0) throw new Error("A API não mandou perguntas");

    perguntas = dados.results;
    atual = 0;
    pontos = 0;
    aviso.textContent = "";
    botaoComecar.hidden = true;
    jogo.hidden = false;
    mostrarPergunta();
  } catch {
    aviso.textContent = "Não consegui buscar as perguntas. Confira sua internet e tente de novo.";
  } finally {
    botaoComecar.disabled = false;
  }
}
```

- O JavaScript tenta rodar o que está no `try`. Se algo falhar, ele pula para o `catch`, e a página mostra o aviso em vez de ficar parada.
- `resposta.ok` é falso quando a API responde com erro. O `throw` manda esse caso para o `catch` também.
- O `finally` roda nos dois casos e libera o botão de novo.

**Teste agora:** clique em Começar, atualize a página e clique de novo bem rápido. Aparece o aviso dos 5 segundos.

### Passo 8: arrume o visual

Troque tudo que está no `style.css` por isto:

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

section { padding: 1.25rem; background: #fff; border-radius: 12px; }
#numero { margin: 0; }
section h2 { margin-top: 0.25rem; }
#alternativas { display: grid; gap: 0.6rem; margin-bottom: 1rem; }

#alternativas button { color: #1f2430; text-align: left; background: #eef1fb; }
#alternativas button:disabled { opacity: 1; }
#alternativas .certa { color: #fff; background: #17663a; }
#alternativas .errada { color: #fff; background: #a3262a; }
```

**Teste agora:** jogue mais uma vez. As alternativas ficam uma embaixo da outra, e as cores aparecem depois da resposta.

## Se der errado

- O texto aparece com `%20` ou `%3F`: faltou o `decodeURIComponent`.
- "Cannot read properties of undefined" logo ao começar: provavelmente a API respondeu 429, porque houve dois pedidos em menos de 5 segundos. O passo 7 trata isso.
- A certa é sempre a primeira: confira se `mostrarPergunta` usa a função `misturar`.

## Está pronto quando

- [ ] As alternativas mudam de ordem
- [ ] Só dá para responder uma vez
- [ ] A pontuação final está certa
- [ ] Dá para jogar de novo

## Para continuar

- Deixe a pessoa escolher a dificuldade, com `&difficulty=easy`, `medium` ou `hard`.
- Deixe escolher o assunto. A lista está em `https://opentdb.com/api_category.php`.
- Guarde o recorde no navegador, com `localStorage`.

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
  <title>Quiz</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Quiz</h1>
  <p id="aviso" role="status">Cinco perguntas, em inglês. Vamos?</p>
  <button id="comecar">Começar</button>

  <section id="jogo" hidden>
    <p id="numero"></p>
    <h2 id="pergunta"></h2>
    <div id="alternativas"></div>
    <button id="proxima" hidden>Próxima</button>
  </section>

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

section { padding: 1.25rem; background: #fff; border-radius: 12px; }
#numero { margin: 0; }
section h2 { margin-top: 0.25rem; }
#alternativas { display: grid; gap: 0.6rem; margin-bottom: 1rem; }

#alternativas button { color: #1f2430; text-align: left; background: #eef1fb; }
#alternativas button:disabled { opacity: 1; }
#alternativas .certa { color: #fff; background: #17663a; }
#alternativas .errada { color: #fff; background: #a3262a; }
```

`script.js`

```js
const aviso = document.querySelector("#aviso");
const botaoComecar = document.querySelector("#comecar");
const jogo = document.querySelector("#jogo");
const numero = document.querySelector("#numero");
const pergunta = document.querySelector("#pergunta");
const alternativas = document.querySelector("#alternativas");
const botaoProxima = document.querySelector("#proxima");

let perguntas = [];
let atual = 0;
let pontos = 0;

async function comecar() {
  botaoComecar.disabled = true;
  aviso.textContent = "Buscando as perguntas...";

  try {
    const resposta = await fetch("https://opentdb.com/api.php?amount=5&type=multiple&encode=url3986");

    if (resposta.status === 429) {
      aviso.textContent = "A API pede um intervalo entre os jogos. Espere 5 segundos e tente de novo.";
      return;
    }

    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    if (dados.results.length === 0) throw new Error("A API não mandou perguntas");

    perguntas = dados.results;
    atual = 0;
    pontos = 0;
    aviso.textContent = "";
    botaoComecar.hidden = true;
    jogo.hidden = false;
    mostrarPergunta();
  } catch {
    aviso.textContent = "Não consegui buscar as perguntas. Confira sua internet e tente de novo.";
  } finally {
    botaoComecar.disabled = false;
  }
}

botaoComecar.addEventListener("click", comecar);

function misturar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const sorteado = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[sorteado]] = [copia[sorteado], copia[i]];
  }
  return copia;
}

function mostrarPergunta() {
  const item = perguntas[atual];
  numero.textContent = `Pergunta ${atual + 1} de ${perguntas.length}`;
  pergunta.textContent = decodeURIComponent(item.question);
  botaoProxima.hidden = true;

  const opcoes = misturar([item.correct_answer, ...item.incorrect_answers]);
  const botoes = opcoes.map((opcao) => {
    const botao = document.createElement("button");
    botao.textContent = decodeURIComponent(opcao);
    botao.dataset.certa = opcao === item.correct_answer;
    botao.addEventListener("click", () => responder(botao));
    return botao;
  });
  alternativas.replaceChildren(...botoes);
}

function responder(botao) {
  const acertou = botao.dataset.certa === "true";
  if (acertou) pontos++;
  aviso.textContent = acertou ? "Certa!" : "Errada. A certa está em verde.";

  for (const opcao of alternativas.children) {
    opcao.disabled = true;
    if (opcao.dataset.certa === "true") opcao.classList.add("certa");
  }
  if (!acertou) botao.classList.add("errada");

  botaoProxima.hidden = false;
}

function avancar() {
  atual++;
  if (atual < perguntas.length) {
    aviso.textContent = "";
    mostrarPergunta();
    return;
  }
  jogo.hidden = true;
  aviso.textContent = `Fim! Você acertou ${pontos} de ${perguntas.length}.`;
  botaoComecar.textContent = "Jogar de novo";
  botaoComecar.hidden = false;
}

botaoProxima.addEventListener("click", avancar);
```

</details>

Documentação oficial: https://opentdb.com/api_config.php
