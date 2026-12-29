# MochilaDev

[![CI](https://github.com/vsalescode/mochiladev/actions/workflows/ci.yml/badge.svg)](https://github.com/vsalescode/mochiladev/actions/workflows/ci.yml)

Site que mostra os benefícios gratuitos que uma matrícula libera para quem estuda programação e sugere trilhas de estudo para usar esses benefícios. A maior parte vem do [GitHub Student Developer Pack](https://education.github.com/pack).

São 87 benefícios em português, com o que é, o que você ganha, quem pode e o link para resgatar. Você responde sua idade e seu curso, e a lista fica só com o que serve para você.

Veja no ar em **https://mochiladev.pages.dev**.

![Demonstração: o número de benefícios muda com a idade e o curso, um benefício é marcado como resgatado e uma trilha é iniciada](docs/img/demo.gif)

<details>
<summary>Mais telas</summary>

![Tela inicial com as perguntas de idade e curso](docs/img/inicio.png)

![Benefícios já resgatados no tema escuro, com os dias que faltam para cada um vencer](docs/img/resgatados-escuro.png)

![Trilha de Front-end com dois passos concluídos](docs/img/trilha.png)

![Trilha completa, com a imagem e o texto para o LinkedIn](docs/img/trilha-completa.png)

![Ajuda para ter o Pack aprovado, com os motivos de recusa](docs/img/ajuda-pack.png)

<img src="docs/img/celular.png" alt="Tela inicial no celular" width="320">

</details>

## O que dá para fazer

- Buscar um benefício pelo nome ou filtrar por categoria
- Marcar o que já resgatou e ver quantos dias faltam para vencer
- Criar um lembrete no Google Agenda ou baixar um arquivo `.ics` para outra agenda
- Seguir uma das 8 trilhas: Primeiro passo, Front-end, Back-end (com 7 linguagens), Dados, Nuvem, DevOps, Mobile e Internet das coisas
- Compartilhar no LinkedIn quando terminar uma trilha, com uma imagem gerada na hora
- Ver o que enviar para o Pack ser aprovado e o que fazer se o pedido for recusado
- Escolher entre 11 APIs públicas e fazer um projeto com cada uma, seguindo os [guias passo a passo](projetos/README.md)

O site não tem login nem servidor. As respostas, os resgates e o progresso ficam salvos no navegador da pessoa.

## Stack

| Parte | Tecnologia |
|---|---|
| Interface | React 19 e TypeScript |
| Build | Vite, com tudo reunido em um único `index.html` |
| Estilo | CSS puro, com tema claro e escuro conforme o sistema |
| Animações | View Transitions API e Web Animations API |
| Fonte | Archivo, servida junto com o site |
| Testes | Vitest e Playwright |
| CI | GitHub Actions |

## Estrutura

```
src/
  dados.ts        todo o conteúdo: benefícios, trilhas, APIs e textos
  tipos.ts        formato dos dados
  figurinhas.ts   benefícios prontos para a tela, com número e link
  perfil.ts       o que serve para cada idade e curso
  resgates.ts     datas de ativação e contagem dos prazos
  lembrete.ts     link do Google Agenda e arquivo .ics
  progresso.ts    passos concluídos nas trilhas
  guardado.ts     leitura e gravação no navegador
  movimento.ts    animações
  imagemAlbum.ts  imagem da trilha completa
  componentes/    partes da tela
  *.test.ts       testes dos dados, do perfil e dos prazos
e2e/              testes no navegador
projetos/         guias passo a passo dos 11 projetos com APIs
public/capa.png   imagem de prévia do link
docs/img/         imagens deste README e dos guias
```

## Como rodar localmente

Você precisa do Node.js 22.12 ou mais recente.

```bash
git clone https://github.com/vsalescode/mochiladev.git
cd mochiladev
npm install
npm run dev
```

Para gerar a versão final, rode `npm run build`. O `dist/index.html` abre com dois cliques, sem servidor.

## Testes

```bash
npm test                                      # dados, perfil e prazos
npx playwright install chromium --only-shell  # só na primeira vez
npm run build
npm run test:e2e                              # o site no navegador
```

O GitHub Actions confere os tipos e roda o build e todos os testes a cada push na `main` e em cada pull request.

## Publicação

O site é estático. No Cloudflare Pages ligado ao repositório, use o comando `npm run build`, a pasta de saída `dist` e as variáveis `NODE_VERSION`, com `26`, e `SITE_URL`, com o endereço do site. A prévia do link no WhatsApp e no LinkedIn depende da `SITE_URL`.

## Como corrigir ou incluir um benefício

Os benefícios ficam em [src/dados.ts](src/dados.ts), e o comentário no começo do arquivo explica cada campo. As trilhas citam os benefícios pelo `id`, e o build falha se uma delas citar um que não existe.

As regras foram conferidas em dezembro de 2026 e podem mudar. Se encontrar algo desatualizado, abra uma [issue](https://github.com/vsalescode/mochiladev/issues) com o link da página oficial.

O MochilaDev é um projeto independente, sem ligação com o GitHub nem com as empresas citadas.

## Autor

João Victor, de Pacatuba (CE). [GitHub](https://github.com/vsalescode) e [LinkedIn](https://linkedin.com/in/vsalescode).

## Licença

[MIT](LICENSE). A fonte Archivo usa a [SIL Open Font License](src/fontes/OFL.txt).
