# App de clima, com a Open-Meteo

Você vai fazer uma página em que a pessoa digita a cidade e vê a temperatura de agora e a previsão dos próximos dias.

![Previsão do tempo para uma cidade, com cinco dias](../docs/img/projetos/open-meteo.png)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

O uso gratuito é para projetos sem fins comerciais, com até 10 mil chamadas por dia. Para estudar, sobra bastante.

## Como a API responde

A previsão pede latitude e longitude, e ninguém sabe isso de cabeça. Por isso são duas chamadas: a primeira descobre onde fica a cidade, e a segunda busca o tempo naquele lugar.

Primeira: https://geocoding-api.open-meteo.com/v1/search?name=Pacatuba&count=1&language=pt

```json
{
  "results": [
    { "name": "Pacatuba", "latitude": -3.98417, "longitude": -38.62028, "admin1": "Ceará", "country": "Brasil" }
  ]
}
```

Segunda: https://api.open-meteo.com/v1/forecast?latitude=-3.98&longitude=-38.62&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5

Nela, `current` é o tempo de agora e `daily` traz listas, uma posição por dia. O `weather_code` é um número: 0 é céu limpo, 61 é chuva fraca, e assim por diante.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `clima` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Clima</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Como está o tempo?</h1>
  <form id="busca">
    <label for="cidade">Cidade</label>
    <input id="cidade" required>
    <button id="botao">Ver o tempo</button>
  </form>
  <p id="aviso" role="status"></p>

  <section id="previsao" hidden>
    <h2 id="lugar"></h2>
    <p id="agora"></p>
    <ul id="dias"></ul>
  </section>

  <footer>Dados: <a href="https://open-meteo.com">Open-Meteo</a></footer>

  <script src="script.js"></script>
</body>
</html>
```

- A previsão começa com `hidden`, que a deixa escondida até a pessoa buscar uma cidade.
- O rodapé dá o crédito. A licença dos dados pede isso.

**Teste agora:** abra o `index.html`. Aparecem o campo, o botão e o rodapé.

### Passo 3: descubra onde fica a cidade

Coloque no `script.js`:

```js
const formulario = document.querySelector("#busca");
const campoCidade = document.querySelector("#cidade");
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const previsao = document.querySelector("#previsao");
const lugar = document.querySelector("#lugar");
const agora = document.querySelector("#agora");
const dias = document.querySelector("#dias");

async function buscarJson(endereco) {
  const resposta = await fetch(endereco);
  if (!resposta.ok) throw new Error("A API respondeu com erro");
  return resposta.json();
}

async function buscarCidade(nome) {
  const busca = new URLSearchParams({ name: nome, count: 1, language: "pt" });
  const dados = await buscarJson(`https://geocoding-api.open-meteo.com/v1/search?${busca}`);
  return dados.results?.[0];
}

async function verTempo(nome) {
  const cidade = await buscarCidade(nome);
  console.log(cidade);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nome = campoCidade.value.trim();
  if (nome) verTempo(nome);
});
```

- `document.querySelector("#cidade")` acha na página o elemento com aquele `id`.
- O evento `submit` acontece quando a pessoa clica no botão ou aperta Enter. O `preventDefault()` impede a página de recarregar.
- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.
- `buscarJson` junta essas partes em uma função só, porque você vai usar duas vezes.
- `URLSearchParams` monta a parte do endereço que vem depois do `?` e cuida de espaços e acentos.
- `dados.results?.[0]` pega a primeira cidade e não dá erro se a lista não vier.

**Teste agora:** abra o console com F12 e busque `Fortaleza`. Aparece um objeto com `latitude` e `longitude`.

### Passo 4: busque a previsão

Acrescente no fim do `script.js`:

```js
function buscarPrevisao(cidade) {
  const busca = new URLSearchParams({
    latitude: cidade.latitude,
    longitude: cidade.longitude,
    current: "temperature_2m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: 5
  });
  return buscarJson(`https://api.open-meteo.com/v1/forecast?${busca}`);
}
```

E troque a função `verTempo`:

```js
async function verTempo(nome) {
  const cidade = await buscarCidade(nome);
  const tempo = await buscarPrevisao(cidade);
  console.log(tempo);
}
```

A segunda chamada só começa depois da primeira, porque precisa da latitude e da longitude que ela trouxe.

**Teste agora:** busque a cidade de novo. O console mostra um objeto com `current` e `daily`.

### Passo 5: mostre na página

Acrescente no fim do `script.js`:

```js
function descrever(codigo) {
  if (codigo === 0) return "céu limpo";
  if (codigo <= 2) return "algumas nuvens";
  if (codigo === 3) return "nublado";
  if (codigo <= 48) return "neblina";
  if (codigo <= 57) return "garoa";
  if (codigo <= 67) return "chuva";
  if (codigo <= 77) return "neve";
  if (codigo <= 82) return "pancadas de chuva";
  if (codigo <= 86) return "neve";
  return "tempestade";
}

function mostrar(cidade, tempo) {
  lugar.textContent = [cidade.name, cidade.admin1, cidade.country].filter(Boolean).join(", ");
  agora.textContent = `${Math.round(tempo.current.temperature_2m)} °C, ${descrever(tempo.current.weather_code)}`;

  const itens = tempo.daily.time.map((data, i) => {
    const dia = new Date(`${data}T00:00:00`).toLocaleDateString("pt-BR", { weekday: "long" });
    const minima = Math.round(tempo.daily.temperature_2m_min[i]);
    const maxima = Math.round(tempo.daily.temperature_2m_max[i]);
    const item = document.createElement("li");
    item.textContent = `${dia}: ${minima} a ${maxima} °C, ${descrever(tempo.daily.weather_code[i])}`;
    return item;
  });
  dias.replaceChildren(...itens);

  previsao.hidden = false;
}
```

E troque a função `verTempo`:

```js
async function verTempo(nome) {
  const cidade = await buscarCidade(nome);
  const tempo = await buscarPrevisao(cidade);
  mostrar(cidade, tempo);
}
```

- `descrever` testa os códigos do menor para o maior e para no primeiro que serve.
- `filter(Boolean)` tira o que estiver vazio, porque algumas cidades não têm estado na resposta.
- Em `daily`, a posição `i` é o mesmo dia em todas as listas. Por isso dá para pegar a data de uma e a temperatura de outra.
- O `T00:00:00` evita que a data caia no dia anterior no horário do Brasil.

**Teste agora:** busque `Fortaleza`. Aparecem a temperatura e cinco dias de previsão.

### Passo 6: trate cidade errada e falta de internet

Troque a função `verTempo` pela versão final:

```js
async function verTempo(nome) {
  botao.disabled = true;
  previsao.hidden = true;
  aviso.textContent = "Buscando...";

  try {
    const cidade = await buscarCidade(nome);
    if (!cidade) {
      aviso.textContent = "Não achei essa cidade. Confira o nome.";
      return;
    }
    const tempo = await buscarPrevisao(cidade);
    mostrar(cidade, tempo);
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não consegui buscar o tempo. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}
```

- O JavaScript tenta rodar o `try`. Se uma das duas chamadas falhar, ele pula para o `catch` e mostra o aviso.
- O `finally` roda sempre e libera o botão de novo.

**Teste agora:** busque `zzzzqq` e veja o aviso. Depois, na aba Rede (Network) do F12, escolha "Offline" e busque `Recife`. Use uma cidade que você ainda não buscou, porque o navegador guarda as respostas recentes e mostraria a antiga.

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

section {
  padding: 1.25rem;
  color: #fff;
  background: #1b4b82;
  border-radius: 12px;
}

section h2 { margin: 0; font-size: 1.1rem; }
#agora { margin: 0.25rem 0 1rem; font-size: 1.8rem; font-weight: 700; }
ul { margin: 0; padding: 0; list-style: none; }
li { padding: 0.5rem 0; border-top: 1px solid #ffffff55; }
footer { margin-top: 1.5rem; font-size: 0.9rem; }
```

**Teste agora:** atualize a página e busque uma cidade. A previsão aparece em um quadro azul.

## Se der errado

- Apareceu uma cidade de outro estado: há nomes repetidos, e a página usa o primeiro resultado. A primeira sugestão abaixo resolve.
- "Cannot read properties of undefined (reading 'latitude')": a cidade não foi encontrada. O passo 6 trata esse caso.
- Erro 400: algum nome da lista `current` ou `daily` está escrito errado. A resposta da API diz qual.

## Está pronto quando

- [ ] A cidade aparece com o estado e o país
- [ ] A temperatura e os cinco dias aparecem
- [ ] Uma cidade que não existe mostra um aviso
- [ ] O crédito da Open-Meteo está na página

## Para continuar

- Peça `count: 5` e deixe a pessoa escolher entre as cidades com o mesmo nome.
- Mostre um desenho para cada tipo de tempo.
- Acrescente a chance de chuva, com `precipitation_probability_max` na lista `daily`.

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
  <title>Clima</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Como está o tempo?</h1>
  <form id="busca">
    <label for="cidade">Cidade</label>
    <input id="cidade" required>
    <button id="botao">Ver o tempo</button>
  </form>
  <p id="aviso" role="status"></p>

  <section id="previsao" hidden>
    <h2 id="lugar"></h2>
    <p id="agora"></p>
    <ul id="dias"></ul>
  </section>

  <footer>Dados: <a href="https://open-meteo.com">Open-Meteo</a></footer>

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

section {
  padding: 1.25rem;
  color: #fff;
  background: #1b4b82;
  border-radius: 12px;
}

section h2 { margin: 0; font-size: 1.1rem; }
#agora { margin: 0.25rem 0 1rem; font-size: 1.8rem; font-weight: 700; }
ul { margin: 0; padding: 0; list-style: none; }
li { padding: 0.5rem 0; border-top: 1px solid #ffffff55; }
footer { margin-top: 1.5rem; font-size: 0.9rem; }
```

`script.js`

```js
const formulario = document.querySelector("#busca");
const campoCidade = document.querySelector("#cidade");
const botao = document.querySelector("#botao");
const aviso = document.querySelector("#aviso");
const previsao = document.querySelector("#previsao");
const lugar = document.querySelector("#lugar");
const agora = document.querySelector("#agora");
const dias = document.querySelector("#dias");

async function buscarJson(endereco) {
  const resposta = await fetch(endereco);
  if (!resposta.ok) throw new Error("A API respondeu com erro");
  return resposta.json();
}

async function buscarCidade(nome) {
  const busca = new URLSearchParams({ name: nome, count: 1, language: "pt" });
  const dados = await buscarJson(`https://geocoding-api.open-meteo.com/v1/search?${busca}`);
  return dados.results?.[0];
}

async function verTempo(nome) {
  botao.disabled = true;
  previsao.hidden = true;
  aviso.textContent = "Buscando...";

  try {
    const cidade = await buscarCidade(nome);
    if (!cidade) {
      aviso.textContent = "Não achei essa cidade. Confira o nome.";
      return;
    }
    const tempo = await buscarPrevisao(cidade);
    mostrar(cidade, tempo);
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não consegui buscar o tempo. Confira sua internet e tente de novo.";
  } finally {
    botao.disabled = false;
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nome = campoCidade.value.trim();
  if (nome) verTempo(nome);
});

function buscarPrevisao(cidade) {
  const busca = new URLSearchParams({
    latitude: cidade.latitude,
    longitude: cidade.longitude,
    current: "temperature_2m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: 5
  });
  return buscarJson(`https://api.open-meteo.com/v1/forecast?${busca}`);
}

function descrever(codigo) {
  if (codigo === 0) return "céu limpo";
  if (codigo <= 2) return "algumas nuvens";
  if (codigo === 3) return "nublado";
  if (codigo <= 48) return "neblina";
  if (codigo <= 57) return "garoa";
  if (codigo <= 67) return "chuva";
  if (codigo <= 77) return "neve";
  if (codigo <= 82) return "pancadas de chuva";
  if (codigo <= 86) return "neve";
  return "tempestade";
}

function mostrar(cidade, tempo) {
  lugar.textContent = [cidade.name, cidade.admin1, cidade.country].filter(Boolean).join(", ");
  agora.textContent = `${Math.round(tempo.current.temperature_2m)} °C, ${descrever(tempo.current.weather_code)}`;

  const itens = tempo.daily.time.map((data, i) => {
    const dia = new Date(`${data}T00:00:00`).toLocaleDateString("pt-BR", { weekday: "long" });
    const minima = Math.round(tempo.daily.temperature_2m_min[i]);
    const maxima = Math.round(tempo.daily.temperature_2m_max[i]);
    const item = document.createElement("li");
    item.textContent = `${dia}: ${minima} a ${maxima} °C, ${descrever(tempo.daily.weather_code[i])}`;
    return item;
  });
  dias.replaceChildren(...itens);

  previsao.hidden = false;
}
```

</details>

Documentação oficial: https://open-meteo.com/en/docs
