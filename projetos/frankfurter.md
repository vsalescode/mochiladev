# Conversor de moedas, com a Frankfurter

Você vai fazer uma página em que a pessoa digita um valor, escolhe duas moedas e vê quanto dá, com a data da cotação.

![Conversor mostrando 100 dólares em reais](../docs/img/projetos/frankfurter.png)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

Abra no navegador: https://api.frankfurter.dev/v2/rates?base=USD&quotes=BRL

```json
[
  { "date": "2026-12-28", "base": "USD", "quote": "BRL", "rate": 5.6597 }
]
```

`base` é a moeda que você tem, `quote` é a que você quer e `rate` diz quanto vale 1 unidade. Neste exemplo, 1 dólar valia 5,6597 reais.

A resposta vem entre colchetes porque é uma lista, mesmo com um item só.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `conversor` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Conversor de moedas</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Conversor de moedas</h1>
  <form id="formulario">
    <label for="valor">Valor</label>
    <input id="valor" type="number" min="0.01" step="0.01" value="100" required>

    <label for="de">De</label>
    <select id="de">
      <option value="USD">Dólar americano</option>
      <option value="BRL">Real</option>
      <option value="EUR">Euro</option>
      <option value="GBP">Libra esterlina</option>
      <option value="ARS">Peso argentino</option>
      <option value="JPY">Iene</option>
    </select>

    <label for="para">Para</label>
    <select id="para">
      <option value="BRL">Real</option>
      <option value="USD">Dólar americano</option>
      <option value="EUR">Euro</option>
      <option value="GBP">Libra esterlina</option>
      <option value="ARS">Peso argentino</option>
      <option value="JPY">Iene</option>
    </select>

    <button id="botao">Converter</button>
  </form>
  <p id="resultado" role="status"></p>
  <p id="data"></p>

  <script src="script.js"></script>
</body>
</html>
```

- Em cada `option`, a pessoa lê o nome da moeda, e o código usa o `value`, que é a sigla que a API entende.
- `type="number"`, `min` e `required` fazem o navegador recusar letras, zero e campo vazio.

**Teste agora:** abra o `index.html`. Dá para digitar um valor e escolher as moedas.

### Passo 3: leia o que a pessoa escolheu

Coloque no `script.js`:

```js
const formulario = document.querySelector("#formulario");
const campoValor = document.querySelector("#valor");
const campoDe = document.querySelector("#de");
const campoPara = document.querySelector("#para");
const botao = document.querySelector("#botao");
const resultado = document.querySelector("#resultado");
const data = document.querySelector("#data");

function converter(evento) {
  evento.preventDefault();
  console.log(campoValor.value, campoDe.value, campoPara.value);
}

formulario.addEventListener("submit", converter);
```

- `document.querySelector("#valor")` acha na página o elemento com aquele `id`.
- O evento `submit` acontece quando a pessoa clica no botão ou aperta Enter.
- Um formulário recarrega a página ao ser enviado. O `preventDefault()` impede isso.

**Teste agora:** abra o console com F12 e clique em Converter. Aparece `100 USD BRL`.

### Passo 4: busque a cotação

Troque a função `converter` inteira por esta:

```js
async function converter(evento) {
  evento.preventDefault();
  const de = campoDe.value;
  const para = campoPara.value;

  const resposta = await fetch(`https://api.frankfurter.dev/v2/rates?base=${de}&quotes=${para}`);
  const lista = await resposta.json();
  console.log(lista[0]);
}
```

- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.
- As crases com `${de}` colocam a moeda escolhida dentro do endereço.
- `lista[0]` pega o primeiro item. Em JavaScript, a contagem das listas começa no zero.

**Teste agora:** clique em Converter. O console mostra a data, as moedas e o `rate`.

### Passo 5: faça a conta e mostre o resultado

Acrescente no fim do `script.js`:

```js
function formatar(valor, moeda) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: moeda });
}
```

E troque a função `converter`:

```js
async function converter(evento) {
  evento.preventDefault();
  const valor = Number(campoValor.value);
  const de = campoDe.value;
  const para = campoPara.value;

  const resposta = await fetch(`https://api.frankfurter.dev/v2/rates?base=${de}&quotes=${para}`);
  const lista = await resposta.json();
  const cotacao = lista[0];

  resultado.textContent = `${formatar(valor, de)} = ${formatar(valor * cotacao.rate, para)}`;
  data.textContent = `Cotação de ${cotacao.date.split("-").reverse().join("/")}`;
}
```

- O que vem de um campo é sempre texto. `Number` transforma em número para a conta dar certo.
- `toLocaleString` escreve o valor do jeito brasileiro, com o símbolo da moeda e a vírgula no lugar certo.
- A data chega como `2026-12-28`. O `split` separa pelos traços, o `reverse` inverte a ordem e o `join` junta com barras: `28/12/2026`.

**Teste agora:** converta 100 dólares para real. O resultado aparece embaixo do botão, com a data.

### Passo 6: trate moedas iguais e erros

Troque a função `converter` pela versão final:

```js
async function converter(evento) {
  evento.preventDefault();
  const valor = Number(campoValor.value);
  const de = campoDe.value;
  const para = campoPara.value;
  data.textContent = "";

  if (de === para) {
    resultado.textContent = "Escolha duas moedas diferentes.";
    return;
  }

  botao.disabled = true;
  resultado.textContent = "Buscando a cotação...";

  try {
    const resposta = await fetch(`https://api.frankfurter.dev/v2/rates?base=${de}&quotes=${para}`);
    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const lista = await resposta.json();
    const cotacao = lista[0];

    resultado.textContent = `${formatar(valor, de)} = ${formatar(valor * cotacao.rate, para)}`;
    data.textContent = `Cotação de ${cotacao.date.split("-").reverse().join("/")}`;
  } catch {
    resultado.textContent = "Não consegui buscar a cotação. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}
```

- O JavaScript tenta rodar o que está no `try`. Se algo falhar, ele pula para o `catch`, e a página mostra o aviso em vez de ficar parada.
- `resposta.ok` é falso quando a API responde com erro. O `throw` manda esse caso para o `catch` também.
- O `finally` roda nos dois casos e libera o botão de novo.

**Teste agora:** escolha Real nos dois lados e clique em Converter: a página pede moedas diferentes. Depois, na aba Rede (Network) do F12, escolha "Offline" e converta de Euro para Libra. O aviso de erro aparece. Use um par de moedas que você ainda não usou, porque o navegador guarda as respostas recentes e mostraria a antiga.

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
  display: grid;
  gap: 0.4rem;
}

label { margin-top: 0.6rem; font-weight: 600; }
button { margin-top: 1rem; }
#resultado { margin-bottom: 0; font-size: 1.4rem; font-weight: 700; }
#data { margin-top: 0; }
```

**Teste agora:** atualize a página e faça uma conversão. O resultado aparece em destaque.

## Se der errado

- O resultado mostra `NaN`: a conta usou algo que não é número. Confira o `Number(campoValor.value)`.
- A página recarrega ao clicar: falta o `evento.preventDefault()`.
- O valor é diferente do banco ou da casa de câmbio: a API dá uma cotação de referência. Quem vende moeda cobra taxas por cima.

## Está pronto quando

- [ ] A conversão funciona nos dois sentidos
- [ ] O valor aparece com o símbolo da moeda e a data da cotação
- [ ] Moedas iguais mostram um aviso
- [ ] Sem internet, a página avisa

## Para continuar

- Crie um botão que inverte as duas moedas.
- Acrescente outras moedas. A lista está em `https://api.frankfurter.dev/v2/currencies`.
- Mostre o mesmo valor em várias moedas de uma vez, com `quotes=BRL,EUR,GBP`.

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
  <title>Conversor de moedas</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Conversor de moedas</h1>
  <form id="formulario">
    <label for="valor">Valor</label>
    <input id="valor" type="number" min="0.01" step="0.01" value="100" required>

    <label for="de">De</label>
    <select id="de">
      <option value="USD">Dólar americano</option>
      <option value="BRL">Real</option>
      <option value="EUR">Euro</option>
      <option value="GBP">Libra esterlina</option>
      <option value="ARS">Peso argentino</option>
      <option value="JPY">Iene</option>
    </select>

    <label for="para">Para</label>
    <select id="para">
      <option value="BRL">Real</option>
      <option value="USD">Dólar americano</option>
      <option value="EUR">Euro</option>
      <option value="GBP">Libra esterlina</option>
      <option value="ARS">Peso argentino</option>
      <option value="JPY">Iene</option>
    </select>

    <button id="botao">Converter</button>
  </form>
  <p id="resultado" role="status"></p>
  <p id="data"></p>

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
  display: grid;
  gap: 0.4rem;
}

label { margin-top: 0.6rem; font-weight: 600; }
button { margin-top: 1rem; }
#resultado { margin-bottom: 0; font-size: 1.4rem; font-weight: 700; }
#data { margin-top: 0; }
```

`script.js`

```js
const formulario = document.querySelector("#formulario");
const campoValor = document.querySelector("#valor");
const campoDe = document.querySelector("#de");
const campoPara = document.querySelector("#para");
const botao = document.querySelector("#botao");
const resultado = document.querySelector("#resultado");
const data = document.querySelector("#data");

async function converter(evento) {
  evento.preventDefault();
  const valor = Number(campoValor.value);
  const de = campoDe.value;
  const para = campoPara.value;
  data.textContent = "";

  if (de === para) {
    resultado.textContent = "Escolha duas moedas diferentes.";
    return;
  }

  botao.disabled = true;
  resultado.textContent = "Buscando a cotação...";

  try {
    const resposta = await fetch(`https://api.frankfurter.dev/v2/rates?base=${de}&quotes=${para}`);
    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const lista = await resposta.json();
    const cotacao = lista[0];

    resultado.textContent = `${formatar(valor, de)} = ${formatar(valor * cotacao.rate, para)}`;
    data.textContent = `Cotação de ${cotacao.date.split("-").reverse().join("/")}`;
  } catch {
    resultado.textContent = "Não consegui buscar a cotação. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}

formulario.addEventListener("submit", converter);

function formatar(valor, moeda) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: moeda });
}
```

</details>

Documentação oficial: https://frankfurter.dev
