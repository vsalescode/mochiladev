# Projetos para praticar com APIs

São 11 projetos pequenos, um para cada API da aba "APIs públicas" do [MochilaDev](https://mochiladev.pages.dev/#apis). Cada guia começa com os arquivos vazios e vai até o projeto funcionando, com um teste no fim de cada passo.

API é um endereço que devolve dados em vez de uma página. Seu código pede, ela responde, e você mostra na tela do seu jeito.

## Por onde começar

A tabela vai do mais simples ao mais longo. Se você nunca usou uma API, comece pelo primeiro. Depois dele, dá para escolher pelo assunto, porque cada guia explica tudo o que usa.

| | Projeto | API | O que você treina |
|---|---|---|---|
| 1 | [Seu primeiro fetch](dog-ceo.md) | Dog CEO | Pedir dados e trocar uma imagem |
| 2 | [Formulário que preenche o endereço](viacep.md) | ViaCEP | Ler um campo e conferir o que foi digitado |
| 3 | [Conversor de moedas](frankfurter.md) | Frankfurter | Fazer contas e formatar dinheiro |
| 4 | [Quantos dias faltam para o próximo feriado](brasilapi.md) | BrasilAPI | Trabalhar com datas e listas |
| 5 | [Galeria com filtros](rick-and-morty.md) | Rick and Morty | Criar cards e filtrar |
| 6 | [Pokédex](pokeapi.md) | PokéAPI | Achar o que você quer em uma resposta grande |
| 7 | [Estante de leituras](open-library.md) | Open Library | Salvar dados no navegador |
| 8 | [App de clima](open-meteo.md) | Open-Meteo | Usar a resposta de uma chamada na seguinte |
| 9 | [Painel da cidade](ibge.md) | IBGE | Ligar uma lista à outra e ler dados aninhados |
| 10 | [CRUD de estudo](jsonplaceholder.md) | JSONPlaceholder | Criar, ler, atualizar e apagar |
| 11 | [Quiz](open-trivia.md) | Open Trivia DB | Controlar as etapas e a pontuação de um jogo |

## Preparação

Você só precisa fazer isto uma vez.

1. Instale o [VS Code](https://code.visualstudio.com). É nele que você vai escrever o código.
2. Crie uma pasta para o projeto no seu computador.
3. No VS Code, clique em Arquivo, depois em Abrir Pasta, e escolha essa pasta.
4. Passe o mouse no nome da pasta, à esquerda, e clique no ícone de novo arquivo. Digite o nome completo, com o final: `index.html`.

### Como ver a página

Abra a pasta no seu computador e dê dois cliques no `index.html`. Ele abre no navegador.

Quando mudar o código, salve com Ctrl+S (Cmd+S no Mac) e atualize a página com F5 (Cmd+R no Mac). Se a mudança não apareceu, quase sempre faltou salvar.

### Como abrir o console

O console é onde o navegador mostra os erros e o que você escreve com `console.log`. Aperte F12, ou Cmd+Option+I no Mac, e escolha a aba Console.

Na aba Rede (Network), ao lado, você vê cada pedido que a página fez. É lá também que dá para simular a falta de internet: na lista em que está escrito "Sem limitação" (No throttling), escolha "Offline".

## Como seguir um guia

- Digite o código em vez de copiar. Demora mais, mas você percebe cada parte.
- Faça o "Teste agora" antes de passar para o próximo passo. Se algo quebrar, o erro está no que você acabou de escrever.
- Travou? Veja a parte "Se der errado" e compare com o código completo, no fim do guia.

## Como publicar

Com o projeto no GitHub Pages, qualquer pessoa abre pelo link. É gratuito para repositórios públicos.

1. Crie uma conta no [GitHub](https://github.com/signup), se ainda não tiver.
2. Crie um [repositório novo](https://github.com/new), público.
3. Na página do repositório, clique em "uploading an existing file", arraste os três arquivos e confirme em "Commit changes".
4. Abra Settings e depois Pages. Em Branch, escolha `main` e clique em Save.
5. Espere um ou dois minutos e atualize a página. O link aparece no topo, no formato `https://seu-usuario.github.io/nome-do-repositorio/`.

Coloque o link no README do repositório e no seu currículo.

## Encontrou um erro?

As APIs são de outras pessoas e podem mudar. Os guias foram testados em dezembro de 2026. Se um passo não funcionar, abra uma [issue](https://github.com/vsalescode/mochiladev/issues) e diga em qual guia e em qual passo.
