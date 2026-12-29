# Formulário que preenche o endereço, com a ViaCEP

Você vai fazer o formulário que quase toda loja virtual tem: a pessoa digita o CEP, e a rua, o bairro, a cidade e o estado aparecem preenchidos.

![Formulário de endereço preenchido a partir do CEP 01001-000](../docs/img/projetos/viacep.png)

## O que você vai usar

- Um navegador, como Chrome, Edge ou Firefox
- O [VS Code](https://code.visualstudio.com), para escrever o código
- HTML, CSS e JavaScript, sem instalar mais nada

A API é gratuita e não pede cadastro nem chave. Se você nunca criou uma página, leia antes a [preparação](README.md#preparação), que mostra como criar os arquivos, abrir a página e usar o console.

## Como a API responde

O CEP vai no meio do endereço, só com números. Abra no navegador: https://viacep.com.br/ws/01001000/json/

```json
{
  "cep": "01001-000",
  "logradouro": "Praça da Sé",
  "bairro": "Sé",
  "localidade": "São Paulo",
  "uf": "SP"
}
```

Cortei alguns campos para caber aqui. Repare que a rua se chama `logradouro` e a cidade se chama `localidade`.

Quando o CEP não existe, a resposta é outra: `{ "erro": "true" }`.

## Passo a passo

### Passo 1: crie os arquivos

Crie uma pasta chamada `endereco` e abra no VS Code. Dentro dela, crie três arquivos vazios:

- `index.html`, com o que aparece na página
- `style.css`, com as cores e os tamanhos
- `script.js`, com o que a página faz

**Teste agora:** os três arquivos aparecem na lista à esquerda do VS Code.

### Passo 2: monte o formulário

Coloque no `index.html`:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Endereço pelo CEP</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Endereço de entrega</h1>
  <form>
    <label for="cep">CEP</label>
    <input id="cep" inputmode="numeric" maxlength="9" placeholder="00000-000">
    <p id="aviso" role="status"></p>

    <label for="rua">Rua</label>
    <input id="rua">

    <label for="numero">Número</label>
    <input id="numero">

    <label for="bairro">Bairro</label>
    <input id="bairro">

    <label for="cidade">Cidade</label>
    <input id="cidade">

    <label for="uf">Estado</label>
    <input id="uf" maxlength="2">
  </form>

  <script src="script.js"></script>
</body>
</html>
```

- O `for` do `label` tem o mesmo nome do `id` do campo. Assim, clicar no texto "CEP" já leva para o campo certo.
- `inputmode="numeric"` abre o teclado de números no celular.

**Teste agora:** abra o `index.html`. Os seis campos aparecem, e clicar no nome de um deles coloca o cursor dentro dele.

### Passo 3: leia o CEP digitado

Coloque no `script.js`:

```js
const campoCep = document.querySelector("#cep");
const campoRua = document.querySelector("#rua");
const campoNumero = document.querySelector("#numero");
const campoBairro = document.querySelector("#bairro");
const campoCidade = document.querySelector("#cidade");
const campoUf = document.querySelector("#uf");
const aviso = document.querySelector("#aviso");

function lerCep() {
  return campoCep.value.replace(/\D/g, "");
}

function buscarEndereco(cep) {
  console.log("Vou buscar o CEP", cep);
}

campoCep.addEventListener("input", () => {
  const cep = lerCep();
  aviso.textContent = "";
  if (cep.length === 8) buscarEndereco(cep);
});
```

- `document.querySelector("#cep")` acha na página o elemento com aquele `id`.
- `replace(/\D/g, "")` apaga tudo que não é número. Com isso, `01001-000` e `01001000` funcionam igual.
- O evento `input` acontece a cada tecla. A busca só começa quando há 8 números.

**Teste agora:** abra o console com F12 e digite `01001-000`. A mensagem aparece só quando você digita o último número.

### Passo 4: busque o endereço

Troque a função `buscarEndereco` inteira por esta:

```js
async function buscarEndereco(cep) {
  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const dados = await resposta.json();
  console.log(dados);
}
```

- `fetch` faz um pedido para um endereço da internet, como o navegador faz quando você abre um site.
- A resposta demora um pouco. O `await` espera ela chegar, e só funciona dentro de uma função marcada com `async`.
- A API responde em JSON, um formato de texto para guardar dados. O `resposta.json()` transforma esse texto em um objeto do JavaScript.
- As crases com `${cep}` colocam o CEP digitado no meio do endereço.

**Teste agora:** digite o CEP de novo. O console mostra um objeto com `logradouro`, `bairro` e os outros dados.

### Passo 5: preencha os campos

Acrescente no fim do `script.js`:

```js
function preencher(dados) {
  campoRua.value = dados.logradouro ?? "";
  campoBairro.value = dados.bairro ?? "";
  campoCidade.value = dados.localidade ?? "";
  campoUf.value = dados.uf ?? "";
}
```

E troque a função `buscarEndereco` para usar a função nova:

```js
async function buscarEndereco(cep) {
  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const dados = await resposta.json();
  preencher(dados);
  campoNumero.focus();
}
```

- `?? ""` quer dizer "se não veio nada, use um texto vazio".
- O `focus()` leva o cursor para o número, que é o que a pessoa ainda precisa digitar.

**Teste agora:** digite `01001-000`. A rua vira "Praça da Sé" e o cursor pula para o número.

### Passo 6: trate o CEP errado e a falta de internet

Troque a função `buscarEndereco` pela versão final:

```js
async function buscarEndereco(cep) {
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    if (lerCep() !== cep) return;

    if (dados.erro) {
      preencher({});
      aviso.textContent = "CEP não encontrado. Confira os números.";
      return;
    }

    preencher(dados);
    aviso.textContent = "";
    campoNumero.focus();
  } catch {
    if (lerCep() !== cep) return;
    aviso.textContent = "Não consegui buscar o CEP. Preencha o endereço à mão ou tente de novo.";
  }
}
```

- O JavaScript tenta rodar o `try`. Se algo falhar, ele pula para o `catch`, e a página mostra o aviso.
- `dados.erro` cobre o CEP que não existe. `preencher({})` limpa os campos, para não sobrar o endereço anterior.
- `if (lerCep() !== cep) return;` descarta uma resposta atrasada, caso a pessoa já tenha mudado o CEP.

**Teste agora:** digite `99999-999` e veja o aviso de CEP não encontrado. Depois, na aba Rede (Network) do F12, escolha "Offline" e digite `20040-002`. O outro aviso aparece. Use um CEP que você ainda não buscou, porque o navegador guarda as respostas recentes e mostraria a antiga.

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
input { width: 100%; }
#aviso { margin: 0; min-height: 1.5rem; }
```

O `min-height` guarda o espaço do aviso, e o formulário não pula quando a mensagem aparece.

**Teste agora:** atualize a página. Os campos ficam alinhados, um embaixo do outro.

## Se der errado

- A rua e o bairro ficaram vazios: alguns CEPs valem para a cidade inteira, e a API só sabe a cidade e o estado. Por isso os campos continuam abertos para digitar.
- Erro 400 no console: o CEP foi enviado com menos ou mais de 8 números. Confira a função `lerCep`.
- Nada acontece ao digitar: veja no console se há uma mensagem em vermelho e compare os `id` do HTML com os do JavaScript.

## Está pronto quando

- [ ] O CEP funciona com e sem traço
- [ ] O endereço aparece sozinho, sem botão
- [ ] Um CEP que não existe mostra um aviso e limpa os campos
- [ ] Dá para preencher tudo à mão se a API falhar

## Para continuar

- Coloque o traço sozinho enquanto a pessoa digita o CEP.
- Crie um botão "Salvar" e mostre o endereço completo embaixo do formulário.
- Faça a busca ao contrário. A ViaCEP também encontra o CEP pelo estado, cidade e rua.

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
  <title>Endereço pelo CEP</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Endereço de entrega</h1>
  <form>
    <label for="cep">CEP</label>
    <input id="cep" inputmode="numeric" maxlength="9" placeholder="00000-000">
    <p id="aviso" role="status"></p>

    <label for="rua">Rua</label>
    <input id="rua">

    <label for="numero">Número</label>
    <input id="numero">

    <label for="bairro">Bairro</label>
    <input id="bairro">

    <label for="cidade">Cidade</label>
    <input id="cidade">

    <label for="uf">Estado</label>
    <input id="uf" maxlength="2">
  </form>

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
input { width: 100%; }
#aviso { margin: 0; min-height: 1.5rem; }
```

`script.js`

```js
const campoCep = document.querySelector("#cep");
const campoRua = document.querySelector("#rua");
const campoNumero = document.querySelector("#numero");
const campoBairro = document.querySelector("#bairro");
const campoCidade = document.querySelector("#cidade");
const campoUf = document.querySelector("#uf");
const aviso = document.querySelector("#aviso");

function lerCep() {
  return campoCep.value.replace(/\D/g, "");
}

async function buscarEndereco(cep) {
  aviso.textContent = "Buscando...";

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!resposta.ok) throw new Error("A API respondeu com erro");
    const dados = await resposta.json();
    if (lerCep() !== cep) return;

    if (dados.erro) {
      preencher({});
      aviso.textContent = "CEP não encontrado. Confira os números.";
      return;
    }

    preencher(dados);
    aviso.textContent = "";
    campoNumero.focus();
  } catch {
    if (lerCep() !== cep) return;
    aviso.textContent = "Não consegui buscar o CEP. Preencha o endereço à mão ou tente de novo.";
  }
}

campoCep.addEventListener("input", () => {
  const cep = lerCep();
  aviso.textContent = "";
  if (cep.length === 8) buscarEndereco(cep);
});

function preencher(dados) {
  campoRua.value = dados.logradouro ?? "";
  campoBairro.value = dados.bairro ?? "";
  campoCidade.value = dados.localidade ?? "";
  campoUf.value = dados.uf ?? "";
}
```

</details>

Documentação oficial: https://viacep.com.br
