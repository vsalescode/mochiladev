# CRUD de estudo, com a JSONPlaceholder

CRUD é a sigla em inglês para criar, ler, atualizar e apagar. Quase todo sistema faz essas quatro coisas. Você vai treinar todas em uma lista de tarefas.

![Lista de tarefas com uma tarefa nova e outra concluída](../docs/img/projetos/jsonplaceholder.png)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

A JSONPlaceholder é uma API de treino. Ela responde como uma API de verdade, mas não salva nada: se você criar uma tarefa e atualizar a página, a tarefa some. Os textos dela são um latim sem sentido, só para preencher.

Abra no navegador: https://jsonplaceholder.typicode.com/todos?_limit=5

```json
[
  { "userId": 1, "id": 1, "title": "delectus aut autem", "completed": false }
]
```

`title` é o texto da tarefa e `completed` diz se ela foi concluída.

O que muda de uma ação para outra é o método, que diz à API o que você quer fazer:

| Ação | Método | Endereço |
|---|---|---|
| Ler | GET | `/todos` |
| Criar | POST | `/todos` |
| Atualizar | PUT | `/todos/1` |
| Apagar | DELETE | `/todos/1` |

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `tarefas` e abra no VS Code. Dentro dela, crie três arquivos vazios:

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
  <title>Tarefas</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Tarefas</h1>
  <form id="nova">
    <label for="titulo">Nova tarefa</label>
    <input id="titulo" required>
    <button>Adicionar</button>
  </form>
  <p id="aviso" role="status"></p>
  <ul id="lista"></ul>

  <script src="script.js"></script>
</body>
</html>
```

**Teste agora:** abra o `index.html`. Aparecem o campo e o botão, e a lista está vazia.

### Passo 3: leia as tarefas (GET)

Coloque no `script.js`:

```js
const formulario = document.querySelector("#nova");
const campoTitulo = document.querySelector("#titulo");
const aviso = document.querySelector("#aviso");
const lista = document.querySelector("#lista");
let tarefas = [];

async function chamar(caminho, opcoes) {
  const resposta = await fetch(`https://jsonplaceholder.typicode.com${caminho}`, opcoes);
  if (!resposta.ok) throw new Error("A API respondeu com erro");
  return resposta.json();
}

function mostrar() {
  const itens = tarefas.map((tarefa) => {
    const item = document.createElement("li");
    item.textContent = tarefa.title;
    return item;
  });
  lista.replaceChildren(...itens);
}

async function carregar() {
  tarefas = await chamar("/todos?_limit=5");
  mostrar();
}

carregar();
```

- `document.querySelector("#lista")` acha na página o elemento com aquele `id`.
- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.
- Sem dizer o método, o `fetch` usa GET.
- `tarefas` guarda a lista. A função `mostrar` desenha na página o que estiver nela, e será chamada sempre que algo mudar.

**Teste agora:** atualize a página. Aparecem cinco tarefas em latim.

### Passo 4: crie uma tarefa (POST)

Acrescente no fim do `script.js`:

```js
function comCorpo(metodo, dados) {
  return {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  };
}

async function criar(titulo) {
  const criada = await chamar("/todos", comCorpo("POST", { title: titulo, completed: false, userId: 1 }));
  tarefas.unshift({ ...criada, nova: true });
  mostrar();
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const titulo = campoTitulo.value.trim();
  if (!titulo) return;
  criar(titulo);
  campoTitulo.value = "";
});
```

- No POST, os dados vão no `body`. O `JSON.stringify` transforma o objeto em texto, e o `Content-Type` avisa que esse texto é JSON.
- A API devolve a tarefa com um `id`. O `unshift` coloca ela no começo da lista.
- A marca `nova: true` é nossa. Ela lembra que essa tarefa só existe na página, e o próximo passo usa isso.
- O `preventDefault()` impede o formulário de recarregar a página.

**Teste agora:** adicione "Estudar fetch". A tarefa aparece no topo. No F12, abra a aba Rede (Network), adicione outra e clique em `todos` para ver o pedido POST e a resposta 201, que quer dizer "criado".

### Passo 5: conclua uma tarefa (PUT)

Acrescente no fim do `script.js`:

```js
async function alternar(tarefa) {
  const mudada = { ...tarefa, completed: !tarefa.completed };
  if (!tarefa.nova) await chamar(`/todos/${tarefa.id}`, comCorpo("PUT", mudada));
  tarefa.completed = mudada.completed;
  mostrar();
}
```

E troque a função `mostrar`:

```js
function mostrar() {
  const itens = tarefas.map((tarefa) => {
    const item = document.createElement("li");

    const marca = document.createElement("input");
    marca.type = "checkbox";
    marca.checked = tarefa.completed;
    marca.addEventListener("change", () => alternar(tarefa));

    const texto = document.createElement("label");
    texto.append(marca, tarefa.title);

    item.append(texto);
    return item;
  });
  lista.replaceChildren(...itens);
}
```

- `{ ...tarefa, completed: !tarefa.completed }` copia a tarefa e inverte só o `completed`. O `!` troca verdadeiro por falso e falso por verdadeiro.
- O número da tarefa vai no endereço, para a API saber qual atualizar.
- A API não guardou as tarefas novas, então responderia 404 para elas. Por isso o `if (!tarefa.nova)`. Em uma API de verdade, essa parte não existe.

**Teste agora:** marque uma tarefa em latim e veja o pedido PUT na aba Rede. Marque a que você criou: ela muda na página, sem pedido.

### Passo 6: apague uma tarefa (DELETE)

Acrescente no fim do `script.js`:

```js
async function apagar(tarefa) {
  if (!tarefa.nova) await chamar(`/todos/${tarefa.id}`, { method: "DELETE" });
  tarefas = tarefas.filter((outra) => outra !== tarefa);
  mostrar();
}
```

E troque a função `mostrar` de novo, agora com o botão:

```js
function mostrar() {
  const itens = tarefas.map((tarefa) => {
    const item = document.createElement("li");

    const marca = document.createElement("input");
    marca.type = "checkbox";
    marca.checked = tarefa.completed;
    marca.addEventListener("change", () => alternar(tarefa));

    const texto = document.createElement("label");
    texto.append(marca, tarefa.title);

    const botao = document.createElement("button");
    botao.textContent = "Apagar";
    botao.setAttribute("aria-label", `Apagar ${tarefa.title}`);
    botao.addEventListener("click", () => apagar(tarefa));

    item.append(texto, botao);
    return item;
  });
  lista.replaceChildren(...itens);
}
```

- O DELETE não precisa de `body`: o endereço já diz qual tarefa apagar.
- `filter` cria uma lista nova sem a tarefa apagada.
- O `aria-label` diz ao leitor de tela qual tarefa aquele botão apaga.

**Teste agora:** apague uma tarefa. Ela some da lista, e o pedido DELETE aparece na aba Rede.

### Passo 7: avise quando der erro

As quatro ações podem falhar, então vale criar uma função para todas. Acrescente no fim do `script.js`:

```js
async function tentar(acao) {
  aviso.textContent = "Um instante...";
  try {
    await acao();
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não deu certo. Confira sua internet e tente de novo.";
    mostrar();
  }
}
```

Agora use `tentar` nos quatro lugares que chamam a API:

| Onde está | Troque por |
|---|---|
| `carregar();`, sozinho em uma linha | `tentar(carregar);` |
| `criar(titulo);`, no fim do formulário | `tentar(() => criar(titulo));` |
| `() => alternar(tarefa)`, na função `mostrar` | `() => tentar(() => alternar(tarefa))` |
| `() => apagar(tarefa)`, na função `mostrar` | `() => tentar(() => apagar(tarefa))` |

- `tentar` recebe uma função e roda ela dentro do `try`. Se algo falhar, o `catch` mostra o aviso.
- O `mostrar()` dentro do `catch` desenha a lista de novo. Assim, uma caixa marcada sem internet volta a ficar desmarcada.

**Teste agora:** na aba Rede, escolha "Offline" e marque uma tarefa em latim. O aviso aparece e a caixa volta ao que era.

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

form input { flex: 1; min-width: 12rem; }
ul { padding: 0; list-style: none; }

li {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  padding: 0.75rem;
  background: #fff;
  border-radius: 8px;
}

li input { width: 1.1rem; height: 1.1rem; margin-right: 0.6rem; vertical-align: middle; }
li button { background: #a3262a; border-color: #a3262a; }
li:has(input:checked) label { text-decoration: line-through; }
```

`li:has(input:checked)` quer dizer "o item que tem uma caixa marcada dentro". É ele que risca o texto.

**Teste agora:** atualize a página e marque uma tarefa. O texto fica riscado.

## Se der errado

- A tarefa nova some ao atualizar a página: é assim mesmo. A API finge que salvou.
- Toda tarefa nova tem o `id` 201: também é normal. A API tem 200 tarefas e responde sempre como se a sua fosse a próxima.
- "carregar is not a function" ou algo parecido no passo 7: confira se você escreveu `tentar(carregar)`, sem parênteses depois de `carregar`. Com parênteses, a função roda antes da hora.

## Está pronto quando

- [ ] A lista carrega ao abrir a página
- [ ] Dá para criar, concluir e apagar
- [ ] Os quatro métodos aparecem na aba Rede
- [ ] Sem internet, a página avisa e não perde a lista

## Para continuar

- Deixe a pessoa mudar o texto de uma tarefa.
- Crie filtros para ver todas, só as abertas ou só as concluídas.
- Troque a JSONPlaceholder por uma API sua, que salve de verdade. As quatro ações continuam iguais.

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
  <title>Tarefas</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Tarefas</h1>
  <form id="nova">
    <label for="titulo">Nova tarefa</label>
    <input id="titulo" required>
    <button>Adicionar</button>
  </form>
  <p id="aviso" role="status"></p>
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

form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
}

form input { flex: 1; min-width: 12rem; }
ul { padding: 0; list-style: none; }

li {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  padding: 0.75rem;
  background: #fff;
  border-radius: 8px;
}

li input { width: 1.1rem; height: 1.1rem; margin-right: 0.6rem; vertical-align: middle; }
li button { background: #a3262a; border-color: #a3262a; }
li:has(input:checked) label { text-decoration: line-through; }
```

`script.js`

```js
const formulario = document.querySelector("#nova");
const campoTitulo = document.querySelector("#titulo");
const aviso = document.querySelector("#aviso");
const lista = document.querySelector("#lista");
let tarefas = [];

async function chamar(caminho, opcoes) {
  const resposta = await fetch(`https://jsonplaceholder.typicode.com${caminho}`, opcoes);
  if (!resposta.ok) throw new Error("A API respondeu com erro");
  return resposta.json();
}

function mostrar() {
  const itens = tarefas.map((tarefa) => {
    const item = document.createElement("li");

    const marca = document.createElement("input");
    marca.type = "checkbox";
    marca.checked = tarefa.completed;
    marca.addEventListener("change", () => tentar(() => alternar(tarefa)));

    const texto = document.createElement("label");
    texto.append(marca, tarefa.title);

    const botao = document.createElement("button");
    botao.textContent = "Apagar";
    botao.setAttribute("aria-label", `Apagar ${tarefa.title}`);
    botao.addEventListener("click", () => tentar(() => apagar(tarefa)));

    item.append(texto, botao);
    return item;
  });
  lista.replaceChildren(...itens);
}

async function carregar() {
  tarefas = await chamar("/todos?_limit=5");
  mostrar();
}

tentar(carregar);

function comCorpo(metodo, dados) {
  return {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  };
}

async function criar(titulo) {
  const criada = await chamar("/todos", comCorpo("POST", { title: titulo, completed: false, userId: 1 }));
  tarefas.unshift({ ...criada, nova: true });
  mostrar();
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const titulo = campoTitulo.value.trim();
  if (!titulo) return;
  tentar(() => criar(titulo));
  campoTitulo.value = "";
});

async function alternar(tarefa) {
  const mudada = { ...tarefa, completed: !tarefa.completed };
  if (!tarefa.nova) await chamar(`/todos/${tarefa.id}`, comCorpo("PUT", mudada));
  tarefa.completed = mudada.completed;
  mostrar();
}

async function apagar(tarefa) {
  if (!tarefa.nova) await chamar(`/todos/${tarefa.id}`, { method: "DELETE" });
  tarefas = tarefas.filter((outra) => outra !== tarefa);
  mostrar();
}

async function tentar(acao) {
  aviso.textContent = "Um instante...";
  try {
    await acao();
    aviso.textContent = "";
  } catch {
    aviso.textContent = "Não deu certo. Confira sua internet e tente de novo.";
    mostrar();
  }
}
```

</details>

Documentação oficial: https://jsonplaceholder.typicode.com/guide
