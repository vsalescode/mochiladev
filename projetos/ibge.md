# Painel da cidade, com a API do IBGE

Você vai fazer uma página em que a pessoa escolhe o estado e a cidade e vê a população, a área e quantos habitantes há por quilômetro quadrado.

![Painel com os números de Pacatuba, no Ceará](../docs/img/projetos/ibge.png)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

São três endereços. Abra cada um no navegador para ver.

Estados: https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome

```json
[{ "id": 23, "sigla": "CE", "nome": "Ceará" }]
```

Cidades de um estado, com o número dele no meio do endereço: https://servicodados.ibge.gov.br/api/v1/localidades/estados/23/municipios

```json
[{ "id": 2309706, "nome": "Pacatuba" }]
```

População de uma cidade: <https://servicodados.ibge.gov.br/api/v3/agregados/6579/periodos/-1/variaveis/9324?localidades=N6[2309706]>

```json
[
  {
    "variavel": "População residente estimada",
    "resultados": [
      { "series": [{ "serie": { "2026": "87219" } }] }
    ]
  }
]
```

Cortei os campos que você não vai usar. No último endereço, 6579 é a tabela, 9324 é a informação dentro dela, `-1` pede o ano mais recente e `N6` quer dizer município. Para a área, a tabela é 4714 e a informação é 6318.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `painel` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Painel da cidade</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Painel da cidade</h1>
  <label for="estado">Estado</label>
  <select id="estado" disabled></select>

  <label for="cidade">Cidade</label>
  <select id="cidade" disabled></select>

  <p id="aviso" role="status"></p>

  <section id="painel" hidden>
    <h2 id="nome"></h2>
    <dl>
      <dt>População</dt>
      <dd id="populacao"></dd>
      <dt>Área</dt>
      <dd id="area"></dd>
      <dt>Habitantes por km²</dt>
      <dd id="densidade"></dd>
    </dl>
  </section>

  <script src="script.js"></script>
</body>
</html>
```

- As duas listas começam com `disabled`, que as deixa desligadas, porque ainda não têm opções.
- `dl` é uma lista de nomes e valores: o `dt` é o nome e o `dd` é o valor.

**Teste agora:** abra o `index.html`. As duas listas aparecem vazias e desligadas.

### Passo 3: carregue os estados

Coloque no `script.js`:

```js
const listaEstados = document.querySelector("#estado");
const listaCidades = document.querySelector("#cidade");
const aviso = document.querySelector("#aviso");
const painel = document.querySelector("#painel");
const API = "https://servicodados.ibge.gov.br/api";

async function buscarJson(endereco) {
  const resposta = await fetch(endereco);
  if (!resposta.ok) throw new Error("A API respondeu com erro");
  return resposta.json();
}

function preencherLista(lista, itens) {
  lista.replaceChildren(new Option("Escolha", ""));
  for (const item of itens) lista.append(new Option(item.nome, item.id));
  lista.disabled = false;
}

async function carregarEstados() {
  const estados = await buscarJson(`${API}/v1/localidades/estados?orderBy=nome`);
  preencherLista(listaEstados, estados);
}

carregarEstados();
```

- `document.querySelector("#estado")` acha na página o elemento com aquele `id`.
- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.
- `new Option(texto, valor)` cria uma opção. A pessoa lê o nome, e o código usa o número do IBGE.

**Teste agora:** atualize a página. A primeira lista tem os 26 estados e o Distrito Federal.

### Passo 4: carregue as cidades do estado

Acrescente no fim do `script.js`:

```js
async function carregarCidades() {
  painel.hidden = true;
  listaCidades.replaceChildren();
  listaCidades.disabled = true;
  if (!listaEstados.value) return;

  const cidades = await buscarJson(`${API}/v1/localidades/estados/${listaEstados.value}/municipios?orderBy=nome`);
  preencherLista(listaCidades, cidades);
}

listaEstados.addEventListener("change", carregarCidades);
```

- O evento `change` acontece quando a pessoa escolhe outra opção.
- A função começa limpando a lista de cidades. Sem isso, as cidades do estado anterior ficariam na tela durante a busca.

**Teste agora:** escolha Ceará. A segunda lista liga e mostra as cidades. Troque o estado, e elas mudam.

### Passo 5: busque a população

Esta é a versão mínima do painel, com um número só. Acrescente no fim do `script.js`:

```js
async function buscarNumero(tabela, variavel, cidade) {
  const dados = await buscarJson(`${API}/v3/agregados/${tabela}/periodos/-1/variaveis/${variavel}?localidades=N6[${cidade}]`);
  const serie = dados[0].resultados[0].series[0].serie;
  const [ano, valor] = Object.entries(serie)[0];
  return { ano, valor: Number(valor) };
}

async function mostrarCidade() {
  if (!listaCidades.value) return;
  const populacao = await buscarNumero(6579, 9324, listaCidades.value);
  console.log(populacao);
}

listaCidades.addEventListener("change", mostrarCidade);
```

- O número está bem no fundo da resposta. Cada `[0]` pega o primeiro item de uma lista, e cada ponto entra em um campo.
- O ano é o nome do campo, como em `{ "2026": "87219" }`, e muda com o tempo. `Object.entries` devolve o nome e o valor sem você precisar saber o ano.
- O valor vem como texto, e `Number` transforma em número.

**Teste agora:** abra o console com F12 e escolha uma cidade. Aparece um objeto com `ano` e `valor`.

### Passo 6: complete o painel

Acrescente no fim do `script.js`:

```js
function escrever(id, texto) {
  document.querySelector(id).textContent = texto;
}

function formatar(numero, final = "") {
  if (Number.isNaN(numero)) return "Sem dado";
  return numero.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + final;
}
```

E troque a função `mostrarCidade`:

```js
async function mostrarCidade() {
  painel.hidden = true;
  if (!listaCidades.value) return;
  const populacao = await buscarNumero(6579, 9324, listaCidades.value);
  const area = await buscarNumero(4714, 6318, listaCidades.value);

  escrever("#nome", listaCidades.selectedOptions[0].text);
  escrever("#populacao", formatar(populacao.valor, ` (${populacao.ano})`));
  escrever("#area", formatar(area.valor, ` km² (${area.ano})`));
  escrever("#densidade", formatar(populacao.valor / area.valor));
  painel.hidden = false;
}
```

- `formatar` escreve o número do jeito brasileiro, com no máximo uma casa depois da vírgula, e junta o texto final, como `km²` e o ano.
- A última linha do painel não vem da API. É uma conta: a população dividida pela área.
- Quando o IBGE não tem um número, ele manda `"..."`. `Number("...")` vira `NaN`, que quer dizer "não é um número", e a página mostra "Sem dado".

**Teste agora:** escolha Ceará e Pacatuba. Os três números aparecem. Depois escolha Mato Grosso e Boa Esperança do Norte: a cidade é nova, e a área aparece como "Sem dado".

### Passo 7: avise enquanto busca e quando der erro

As três buscas precisam do mesmo cuidado, então vale criar uma função para isso. Acrescente no fim do `script.js`:

```js
async function comAviso(tarefa) {
  aviso.textContent = "Buscando...";
  listaEstados.disabled = true;
  listaCidades.disabled = true;

  try {
    await tarefa();
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não consegui buscar os dados. Confira sua internet e tente de novo.";
  } finally {
    listaEstados.disabled = listaEstados.options.length === 0;
    listaCidades.disabled = listaCidades.options.length === 0;
  }
}
```

Agora use a função nova nos três lugares. Procure estas linhas no `script.js`:

```js
carregarEstados();
listaEstados.addEventListener("change", carregarCidades);
listaCidades.addEventListener("change", mostrarCidade);
```

Elas estão separadas pelo arquivo. Apague as três e coloque no fim:

```js
listaEstados.addEventListener("change", () => comAviso(carregarCidades));
listaCidades.addEventListener("change", () => comAviso(mostrarCidade));
comAviso(carregarEstados);
```

- `comAviso` recebe uma função e roda ela dentro do `try`. Se algo falhar, o `catch` mostra o aviso.
- As listas ficam desligadas durante a busca. Assim ninguém troca de cidade no meio e vê números misturados.
- O `finally` roda sempre e liga de novo as listas que têm opções.

**Teste agora:** troque de cidade e veja o "Buscando..." aparecer. Na aba Rede (Network) do F12, escolha "Offline" e escolha uma cidade que você ainda não abriu, porque o navegador guarda as respostas recentes. O aviso de erro aparece.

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

label { display: block; margin-top: 0.8rem; font-weight: 600; }
select { width: 100%; background: #fff; }

section { padding: 1.25rem; background: #fff; border-radius: 12px; }
section h2 { margin: 0; }
dl { margin-bottom: 0; }
dt { margin-top: 0.8rem; }
dd { margin: 0; font-size: 1.5rem; font-weight: 700; }
```

**Teste agora:** atualize a página e escolha uma cidade. Os números aparecem grandes, em um cartão branco.

## Se der errado

- "Cannot read properties of undefined": o caminho até o número está errado. Abra o endereço da população no navegador e siga os níveis um por um.
- Tudo é buscado duas vezes: alguma das três linhas antigas do passo 7 ficou no arquivo.
- A população e a área são de anos diferentes: cada tabela é atualizada em uma data. Por isso o painel mostra o ano ao lado.

## Está pronto quando

- [ ] As cidades mudam quando o estado muda
- [ ] A população e a área aparecem com o ano
- [ ] Uma cidade sem dado mostra "Sem dado"
- [ ] Sem internet, a página avisa

## Para continuar

- Compare duas cidades lado a lado.
- Mostre a região e a microrregião, que já vêm na resposta das cidades.
- Procure outras tabelas em https://servicodados.ibge.gov.br/api/docs/agregados e acrescente mais um número.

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
  <title>Painel da cidade</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Painel da cidade</h1>
  <label for="estado">Estado</label>
  <select id="estado" disabled></select>

  <label for="cidade">Cidade</label>
  <select id="cidade" disabled></select>

  <p id="aviso" role="status"></p>

  <section id="painel" hidden>
    <h2 id="nome"></h2>
    <dl>
      <dt>População</dt>
      <dd id="populacao"></dd>
      <dt>Área</dt>
      <dd id="area"></dd>
      <dt>Habitantes por km²</dt>
      <dd id="densidade"></dd>
    </dl>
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

label { display: block; margin-top: 0.8rem; font-weight: 600; }
select { width: 100%; background: #fff; }

section { padding: 1.25rem; background: #fff; border-radius: 12px; }
section h2 { margin: 0; }
dl { margin-bottom: 0; }
dt { margin-top: 0.8rem; }
dd { margin: 0; font-size: 1.5rem; font-weight: 700; }
```

`script.js`

```js
const listaEstados = document.querySelector("#estado");
const listaCidades = document.querySelector("#cidade");
const aviso = document.querySelector("#aviso");
const painel = document.querySelector("#painel");
const API = "https://servicodados.ibge.gov.br/api";

async function buscarJson(endereco) {
  const resposta = await fetch(endereco);
  if (!resposta.ok) throw new Error("A API respondeu com erro");
  return resposta.json();
}

function preencherLista(lista, itens) {
  lista.replaceChildren(new Option("Escolha", ""));
  for (const item of itens) lista.append(new Option(item.nome, item.id));
  lista.disabled = false;
}

async function carregarEstados() {
  const estados = await buscarJson(`${API}/v1/localidades/estados?orderBy=nome`);
  preencherLista(listaEstados, estados);
}

async function carregarCidades() {
  painel.hidden = true;
  listaCidades.replaceChildren();
  listaCidades.disabled = true;
  if (!listaEstados.value) return;

  const cidades = await buscarJson(`${API}/v1/localidades/estados/${listaEstados.value}/municipios?orderBy=nome`);
  preencherLista(listaCidades, cidades);
}

async function buscarNumero(tabela, variavel, cidade) {
  const dados = await buscarJson(`${API}/v3/agregados/${tabela}/periodos/-1/variaveis/${variavel}?localidades=N6[${cidade}]`);
  const serie = dados[0].resultados[0].series[0].serie;
  const [ano, valor] = Object.entries(serie)[0];
  return { ano, valor: Number(valor) };
}

async function mostrarCidade() {
  painel.hidden = true;
  if (!listaCidades.value) return;
  const populacao = await buscarNumero(6579, 9324, listaCidades.value);
  const area = await buscarNumero(4714, 6318, listaCidades.value);

  escrever("#nome", listaCidades.selectedOptions[0].text);
  escrever("#populacao", formatar(populacao.valor, ` (${populacao.ano})`));
  escrever("#area", formatar(area.valor, ` km² (${area.ano})`));
  escrever("#densidade", formatar(populacao.valor / area.valor));
  painel.hidden = false;
}

function escrever(id, texto) {
  document.querySelector(id).textContent = texto;
}

function formatar(numero, final = "") {
  if (Number.isNaN(numero)) return "Sem dado";
  return numero.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + final;
}

async function comAviso(tarefa) {
  aviso.textContent = "Buscando...";
  listaEstados.disabled = true;
  listaCidades.disabled = true;

  try {
    await tarefa();
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não consegui buscar os dados. Confira sua internet e tente de novo.";
  } finally {
    listaEstados.disabled = listaEstados.options.length === 0;
    listaCidades.disabled = listaCidades.options.length === 0;
  }
}

listaEstados.addEventListener("change", () => comAviso(carregarCidades));
listaCidades.addEventListener("change", () => comAviso(mostrarCidade));
comAviso(carregarEstados);
```

</details>

Documentação oficial: https://servicodados.ibge.gov.br/api/docs
