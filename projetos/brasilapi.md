# Quantos dias faltam para o próximo feriado, com a BrasilAPI

Você vai fazer uma página que mostra o próximo feriado nacional, quantos dias faltam e a lista dos seguintes.

![Página com a contagem de dias até o próximo feriado e a lista dos seguintes](../docs/img/projetos/brasilapi.png)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

O ano vai no fim do endereço. Abra no navegador: https://brasilapi.com.br/api/feriados/v1/2027

```json
[
  { "date": "2027-01-01", "name": "Confraternização mundial", "type": "national", "weekday": "sexta-feira" },
  { "date": "2027-02-08", "name": "Carnaval", "type": "national", "weekday": "segunda-feira" }
]
```

Os colchetes indicam uma lista, e cada item entre chaves é um feriado. A lista vem na ordem do calendário.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `feriados` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Próximo feriado</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Próximo feriado</h1>
  <p id="contagem" role="status">Buscando...</p>
  <h2>Depois dele</h2>
  <ul id="lista"></ul>

  <script src="script.js"></script>
</body>
</html>
```

A lista está vazia porque o JavaScript vai criar os itens com o que a API responder.

**Teste agora:** abra o `index.html`. Aparecem os títulos e a palavra "Buscando...".

### Passo 3: busque os feriados do ano

Coloque no `script.js`:

```js
const contagem = document.querySelector("#contagem");
const lista = document.querySelector("#lista");

async function buscarFeriados(ano) {
  const resposta = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`);
  if (!resposta.ok) throw new Error("A API respondeu com erro");
  return resposta.json();
}

async function iniciar() {
  const ano = new Date().getFullYear();
  const feriados = await buscarFeriados(ano);
  console.log(feriados);
}

iniciar();
```

- `document.querySelector("#lista")` acha na página o elemento com aquele `id`.
- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.
- `new Date()` é o momento atual, e `getFullYear()` tira só o ano dele.
- `resposta.ok` é falso quando a API responde com erro. O `throw` interrompe a função nesse caso.

**Teste agora:** atualize a página e abra o console com F12. Aparece a lista de feriados deste ano.

### Passo 4: calcule quantos dias faltam

Acrescente no fim do `script.js`:

```js
function diasAte(data) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const dia = new Date(`${data}T00:00:00`);
  return Math.round((dia - hoje) / (1000 * 60 * 60 * 24));
}
```

E troque a função `iniciar`:

```js
async function iniciar() {
  const ano = new Date().getFullYear();
  const feriados = await buscarFeriados(ano);
  for (const feriado of feriados) {
    console.log(feriado.name, diasAte(feriado.date));
  }
}
```

- Subtrair duas datas dá a diferença em milissegundos. A divisão transforma em dias.
- `setHours(0, 0, 0, 0)` volta para a meia-noite. Sem isso, a hora atual entraria na conta.
- O `T00:00:00` faz o navegador usar o horário do seu computador. Só com `2027-01-01`, ele usaria o horário de Londres, e no Brasil a data cairia no dia anterior.

**Teste agora:** o console mostra cada feriado com um número. Os que já passaram têm número negativo.

### Passo 5: mostre o próximo feriado e a lista

Acrescente no fim do `script.js`:

```js
function escreverData(feriado) {
  const [ano, mes, dia] = feriado.date.split("-");
  return `${dia}/${mes}/${ano}, ${feriado.weekday}`;
}

function mostrar(feriados) {
  const [proximo, ...outros] = feriados;
  const dias = diasAte(proximo.date);

  if (dias === 0) contagem.textContent = `Hoje é feriado: ${proximo.name}!`;
  else if (dias === 1) contagem.textContent = `Falta 1 dia para ${proximo.name} (${escreverData(proximo)}).`;
  else contagem.textContent = `Faltam ${dias} dias para ${proximo.name} (${escreverData(proximo)}).`;

  for (const feriado of outros) {
    const item = document.createElement("li");
    item.textContent = `${feriado.name}: ${escreverData(feriado)}`;
    lista.append(item);
  }
}
```

E troque a função `iniciar`:

```js
async function iniciar() {
  const ano = new Date().getFullYear();
  const desteAno = await buscarFeriados(ano);
  const doProximo = await buscarFeriados(ano + 1);
  const futuros = [...desteAno, ...doProximo].filter((feriado) => diasAte(feriado.date) >= 0);
  mostrar(futuros.slice(0, 8));
}
```

- O `filter` deixa passar só os feriados com zero dias ou mais, ou seja, os que ainda não passaram.
- A página busca também o ano seguinte. Depois do Natal não sobra nenhum feriado no ano, e a lista ficaria vazia.
- `slice(0, 8)` fica com os oito primeiros.
- `[proximo, ...outros]` separa o primeiro item do resto da lista.
- `createElement` cria um item novo, e `append` coloca ele na página.

**Teste agora:** a página mostra a contagem e mais sete feriados embaixo.

### Passo 6: avise quando der erro

Troque a função `iniciar` pela versão final:

```js
async function iniciar() {
  try {
    const ano = new Date().getFullYear();
    const desteAno = await buscarFeriados(ano);
    const doProximo = await buscarFeriados(ano + 1);
    const futuros = [...desteAno, ...doProximo].filter((feriado) => diasAte(feriado.date) >= 0);
    mostrar(futuros.slice(0, 8));
  } catch {
    contagem.textContent = "Não consegui buscar os feriados. Confira sua internet e atualize a página.";
  }
}
```

O JavaScript tenta rodar o `try`. Se a internet cair ou a API responder com erro, ele pula para o `catch` e mostra o aviso.

**Teste agora:** troque `feriados/v1` por `feriadoz/v1` no endereço e atualize a página. O aviso aparece. Depois desfaça a troca.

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

#contagem {
  padding: 1.25rem;
  font-size: 1.4rem;
  font-weight: 700;
  color: #fff;
  background: #17663a;
  border-radius: 12px;
}

ul { padding: 0; list-style: none; }
li { padding: 0.6rem 0; border-bottom: 1px solid #c9c5b8; }
```

**Teste agora:** atualize a página. A contagem fica em um quadro verde, e os feriados, em linhas separadas.

## Se der errado

- A data aparece um dia antes: faltou o `T00:00:00` na função `diasAte`.
- "Cannot access before initialization": alguma `const` ficou abaixo da linha que usa ela. Deixe as duas primeiras linhas no topo do arquivo.
- O feriado da sua cidade não está na lista: este endereço só traz os nacionais.
- Carnaval e Corpus Christi aparecem como nacionais na API, mas são ponto facultativo. Nem todo mundo folga.

## Está pronto quando

- [ ] O número de dias bate com o calendário
- [ ] Os feriados que já passaram não aparecem
- [ ] As datas estão no formato brasileiro
- [ ] A página avisa quando a API falha

## Para continuar

- Destaque os feriados que caem na sexta ou na segunda.
- Coloque um campo para escolher o ano.
- Conte também os dias para uma data sua, como o aniversário ou o fim do semestre.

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
  <title>Próximo feriado</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Próximo feriado</h1>
  <p id="contagem" role="status">Buscando...</p>
  <h2>Depois dele</h2>
  <ul id="lista"></ul>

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

#contagem {
  padding: 1.25rem;
  font-size: 1.4rem;
  font-weight: 700;
  color: #fff;
  background: #17663a;
  border-radius: 12px;
}

ul { padding: 0; list-style: none; }
li { padding: 0.6rem 0; border-bottom: 1px solid #c9c5b8; }
```

`script.js`

```js
const contagem = document.querySelector("#contagem");
const lista = document.querySelector("#lista");

async function buscarFeriados(ano) {
  const resposta = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`);
  if (!resposta.ok) throw new Error("A API respondeu com erro");
  return resposta.json();
}

async function iniciar() {
  try {
    const ano = new Date().getFullYear();
    const desteAno = await buscarFeriados(ano);
    const doProximo = await buscarFeriados(ano + 1);
    const futuros = [...desteAno, ...doProximo].filter((feriado) => diasAte(feriado.date) >= 0);
    mostrar(futuros.slice(0, 8));
  } catch {
    contagem.textContent = "Não consegui buscar os feriados. Confira sua internet e atualize a página.";
  }
}

iniciar();

function diasAte(data) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const dia = new Date(`${data}T00:00:00`);
  return Math.round((dia - hoje) / (1000 * 60 * 60 * 24));
}

function escreverData(feriado) {
  const [ano, mes, dia] = feriado.date.split("-");
  return `${dia}/${mes}/${ano}, ${feriado.weekday}`;
}

function mostrar(feriados) {
  const [proximo, ...outros] = feriados;
  const dias = diasAte(proximo.date);

  if (dias === 0) contagem.textContent = `Hoje é feriado: ${proximo.name}!`;
  else if (dias === 1) contagem.textContent = `Falta 1 dia para ${proximo.name} (${escreverData(proximo)}).`;
  else contagem.textContent = `Faltam ${dias} dias para ${proximo.name} (${escreverData(proximo)}).`;

  for (const feriado of outros) {
    const item = document.createElement("li");
    item.textContent = `${feriado.name}: ${escreverData(feriado)}`;
    lista.append(item);
  }
}
```

</details>

Documentação oficial: https://brasilapi.com.br/docs
