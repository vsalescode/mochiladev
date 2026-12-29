/* Todo o conteúdo do site fica aqui.

   Para incluir um benefício, acrescente um objeto em "beneficios":
     id         único, usado nas trilhas e no endereço (#beneficio-id)
     nome       nome da ferramenta
     categoria  id de uma das "categorias"
     programa   id de um dos "programas"; dele vêm quem, precisa e link
     oQueE      o que é, em uma frase
     ganha      o que o estudante recebe
     prazo      resumo curto da duração ou do valor
     oferta     endereço da oferta na página do Pack: "heroku" leva a education.github.com/pack#heroku
     resgate    código do botão de resgate dessa oferta: "zyte" usa "scrapinghub-student".
                Só preencha com o código visto na página do Pack; ele nem sempre segue o nome.
     quem, precisa, link   opcionais: substituem o texto do programa
     duracao    só quando há prazo contado a partir da ativação: { meses: 6 } ou { dias: 7 }
     renova     true quando dá para renovar depois desse prazo
     idade      "13-17" ou "18+", só quando a oferta tem esse limite
     cursos     quais cursos dão direito. Sem isso, valem médio, técnico e superior
   O número da figurinha é a posição na lista.
   O TypeScript acusa erro se uma trilha citar um id que não existe. */

import type { Api, Beneficio, Categoria, IdCurso, IdIdade, PassoInicial, Programa, Trilha } from "./tipos";

export const categorias: Categoria[] = [
  { id: "ferramentas", nome: "Ferramentas" },
  { id: "nuvem", nome: "Domínios, hospedagem e nuvem" },
  { id: "monitoramento", nome: "Monitoramento e analytics" },
  { id: "cursos", nome: "Cursos e certificações" },
  { id: "produtividade", nome: "Produtividade, design e segurança" }
];

export const programas: Record<Beneficio["programa"], Programa> = {
  pack: {
    quem: "Estudante com 13 anos ou mais e matrícula verificada no GitHub Education.",
    precisa: "GitHub Student Developer Pack aprovado.",
    link: "https://education.github.com/pack"
  },
  proprio: {
    quem: "Estudante com matrícula ativa.",
    precisa: "Comprovar a matrícula na página oficial.",
    link: "https://education.github.com/pack"
  },
  aberto: {
    quem: "Qualquer pessoa. Não é exclusivo de estudante.",
    precisa: "Nada além de baixar.",
    link: "https://education.github.com/pack"
  }
};

export const beneficios = [
  /* Ferramentas */
  { id: "student-pack", nome: "GitHub Student Developer Pack", categoria: "ferramentas", programa: "pack", prazo: "Comece aqui", oQueE: "Pacote do GitHub que reúne ofertas de dezenas de empresas para estudantes.", ganha: "Acesso às ofertas do Pack listadas neste site.", quem: "13 anos ou mais, com matrícula em curso que dá diploma: ensino médio, técnico ou superior.", precisa: "Conta pessoal no GitHub e prova de matrícula com data: carteirinha, grade, histórico ou declaração. Pode ser exigido e-mail acadêmico.", regras: "https://docs.github.com/en/education/about-github-education/github-education-for-students/apply-to-github-education-as-a-student" },
  { id: "github-pro", nome: "GitHub Pro", categoria: "ferramentas", programa: "pack", oferta: "github", resgate: "github-student-pro", prazo: "Enquanto estudar", oQueE: "Plano pago do GitHub, onde ficam os seus projetos e o histórico do código.", ganha: "GitHub Pro grátis enquanto for estudante." },
  { id: "codespaces", nome: "GitHub Codespaces", categoria: "ferramentas", programa: "pack", oferta: "github-codespaces", resgate: "github-codespaces", prazo: "Enquanto estudar", oQueE: "Ambiente de programação pronto, na nuvem.", ganha: "Acesso no nível Pro enquanto for estudante." },
  { id: "copilot", nome: "GitHub Copilot Student", categoria: "ferramentas", programa: "pack", oferta: "github-copilot", resgate: "copilot-student", prazo: "Cota de IA", oQueE: "Assistente de IA que sugere código enquanto você digita.", ganha: "Autocomplete ilimitado e uma cota de créditos de IA. Os cadastros podem abrir em etapas." },
  { id: "jetbrains", nome: "JetBrains", categoria: "ferramentas", programa: "proprio", prazo: "Renova todo ano", duracao: { meses: 12 }, renova: true, oQueE: "Editores completos, como IntelliJ IDEA, PyCharm, WebStorm, Rider, GoLand, RubyMine e PhpStorm.", ganha: "Assinatura gratuita das IDEs, renovada uma vez por ano.", quem: "Estudante de instituição reconhecida, em curso com mais de 1 ano de duração.", precisa: "Comprovar a matrícula. A oferta também aparece no GitHub Student Developer Pack.", link: "https://jetbrains.com/student" },
  { id: "vscode", nome: "Visual Studio Code", categoria: "ferramentas", programa: "pack", oferta: "student-vscode", resgate: "vscode-student", prazo: "Pacotes prontos", oQueE: "Editor de código da Microsoft.", ganha: "Pacotes com o que você precisa para começar em Java, Python ou .NET." },
  { id: "dev-essentials", nome: "Visual Studio Dev Essentials", categoria: "ferramentas", programa: "pack", oferta: "microsoftvisualstudio", resgate: "microsoftvisualstudio-student", prazo: "Grátis", oQueE: "Programa da Microsoft com ferramentas, serviços de nuvem e treinamento.", ganha: "Visual Studio Community, treinamento e serviços do Azure." },
  { id: "github-desktop", nome: "GitHub Desktop", categoria: "ferramentas", programa: "aberto", prazo: "Para todos", cursos: ["medio", "tecnico", "superior", "livre"], oQueE: "Aplicativo para usar Git e GitHub sem digitar comandos.", ganha: "Programa gratuito para qualquer pessoa.", link: "https://desktop.github.com/", aberto: true },
  { id: "gitkraken", nome: "GitKraken", categoria: "ferramentas", programa: "pack", oferta: "gitkraken", resgate: "gitkraken-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Programa que mostra o histórico do Git de forma visual.", ganha: "6 meses grátis e depois até 80% de desconto no plano Pro." },
  { id: "gitlens", nome: "GitLens", categoria: "ferramentas", programa: "pack", oferta: "gitlens", resgate: "gitlens-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Extensão do VS Code que mostra quem mudou cada linha e quando.", ganha: "6 meses grátis e depois até 80% de desconto no plano Pro." },
  { id: "tower", nome: "Tower", categoria: "ferramentas", programa: "pack", oferta: "tower", resgate: "tower-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Programa de Git para Mac e Windows.", ganha: "6 meses de Tower Pro e depois 70% de desconto, por até 4 anos." },
  { id: "termius", nome: "Termius", categoria: "ferramentas", programa: "pack", oferta: "termius", resgate: "termius-student", prazo: "Enquanto estudar", oQueE: "Aplicativo para acessar servidores à distância, no computador e no celular.", ganha: "Recursos Pro e Team enquanto for estudante." },
  { id: "workingcopy", nome: "WorkingCopy", categoria: "ferramentas", programa: "pack", oferta: "workingcopy", resgate: "workingcopy-student", prazo: "Enquanto estudar", oQueE: "Git no iPhone e no iPad.", ganha: "Todos os recursos Pro enquanto for estudante." },
  { id: "bootstrap-studio", nome: "Bootstrap Studio", categoria: "ferramentas", programa: "pack", oferta: "bootstrapstudio", resgate: "bootstrapstudio-student", prazo: "Enquanto estudar", oQueE: "Programa para montar sites responsivos com Bootstrap.", ganha: "Licença gratuita enquanto for estudante." },
  { id: "xojo", nome: "Xojo", categoria: "ferramentas", programa: "pack", oferta: "xojo", resgate: "xojo-student", prazo: "Enquanto estudar", oQueE: "Ferramenta para criar apps de computador, celular, web e Raspberry Pi.", ganha: "Licença Pro enquanto for estudante." },
  { id: "popsql", nome: "PopSQL", categoria: "ferramentas", programa: "pack", oferta: "popsql", resgate: "popsql-student", prazo: "Enquanto estudar", oQueE: "Editor para escrever consultas SQL e ver os resultados em gráficos.", ganha: "Assinatura Premium enquanto for estudante." },
  { id: "sqlgate", nome: "SQLGate", categoria: "ferramentas", programa: "pack", oferta: "sqlgate", resgate: "sqlgate-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Programa para trabalhar com vários bancos de dados SQL.", ganha: "A maioria dos recursos da assinatura Standard por 1 ano." },
  { id: "poeditor", nome: "POEditor", categoria: "ferramentas", programa: "pack", oferta: "poeditor", resgate: "poeditor-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Plataforma para traduzir sites e aplicativos.", ganha: "Plano Plus por 1 ano." },
  { id: "polypane", nome: "Polypane", categoria: "ferramentas", programa: "pack", oferta: "polypane", resgate: "polypane-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Navegador feito para quem desenvolve sites.", ganha: "Plano individual por 1 ano." },
  { id: "requestly", nome: "Requestly", categoria: "ferramentas", programa: "pack", oferta: "requestly", resgate: "requestly-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Ferramenta para interceptar, alterar e simular requisições HTTP.", ganha: "Plano Professional por 1 ano." },
  { id: "browserstack", nome: "BrowserStack", categoria: "ferramentas", programa: "pack", oferta: "browserstack", resgate: "browserstack-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Testa sites em navegadores e celulares reais, pela internet.", ganha: "Plano Automate Mobile por 1 ano, para 1 pessoa e 1 teste por vez. É voltado a testes automatizados." },
  { id: "lambdatest", nome: "LambdaTest", categoria: "ferramentas", programa: "pack", oferta: "lambdatest", resgate: "lambdatest-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Testa sites em navegadores e sistemas reais, pela internet.", ganha: "Plano Live por 1 ano, para testar manualmente." },
  { id: "testmail", nome: "Testmail", categoria: "ferramentas", programa: "pack", oferta: "testmail", resgate: "testmail-student", prazo: "Enquanto estudar", oQueE: "Cria endereços de e-mail para testar os envios do seu projeto.", ganha: "Plano Essential enquanto for estudante." },
  { id: "blackfire", nome: "Blackfire", categoria: "ferramentas", programa: "pack", oferta: "blackfire", resgate: "blackfire-student", prazo: "Plano Developer", oQueE: "Mede o desempenho do código e aponta o que está lento.", ganha: "Assinatura Developer gratuita para estudantes." },
  { id: "codescene", nome: "CodeScene", categoria: "ferramentas", programa: "pack", oferta: "codescene", resgate: "codescene-student", prazo: "Conta estudante", oQueE: "Analisa a qualidade do código e sugere melhorias.", ganha: "Conta Student para analisar repositórios privados do GitHub." },
  { id: "deepnote", nome: "Deepnote", categoria: "ferramentas", programa: "pack", oferta: "deepnote", resgate: "deepnote-student", prazo: "Enquanto estudar", oQueE: "Caderno de dados na nuvem, compatível com Jupyter.", ganha: "Plano Team enquanto for estudante." },
  { id: "todiagram", nome: "ToDiagram", categoria: "ferramentas", programa: "pack", oferta: "todiagram", resgate: "todiagram-student", prazo: "Plano Pro", oQueE: "Transforma JSON, YAML, CSV e XML em diagramas editáveis.", ganha: "Plano Pro, com até 10 documentos na nuvem. Não inclui o assistente de IA." },
  { id: "camber", nome: "Camber", categoria: "ferramentas", programa: "pack", oferta: "cambercloud", resgate: "camber-student", prazo: "Enquanto estudar", oQueE: "Agente de programação para dados e trabalho científico.", ganha: "Plano Student enquanto estiver matriculado." },
  { id: "deepscan", nome: "DeepScan", categoria: "ferramentas", programa: "pack", oferta: "deepscan", resgate: "deepscan-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Encontra problemas em código JavaScript.", ganha: "6 meses de uso grátis." },
  { id: "vaadin", nome: "Vaadin", categoria: "ferramentas", programa: "pack", oferta: "vaadin", resgate: "vaadin-student", prazo: "Licença Pro", oQueE: "Framework Java de código aberto para criar aplicações web.", ganha: "Assinatura Pro gratuita, com componentes e ferramentas comerciais." },
  { id: "travis-ci", nome: "Travis CI", categoria: "ferramentas", programa: "pack", oferta: "travis", resgate: "travis-student", prazo: "Enquanto estudar", oQueE: "Roda testes sozinho a cada mudança no código.", ganha: "Builds privados grátis enquanto for estudante." },
  { id: "imgbot", nome: "Imgbot", categoria: "ferramentas", programa: "pack", oferta: "imgbot", resgate: "imgbot-student", prazo: "Enquanto estudar", oQueE: "App do GitHub que reduz o tamanho das imagens do projeto.", ganha: "Otimização em projetos públicos e privados enquanto for estudante." },
  { id: "codecov", nome: "Codecov", categoria: "ferramentas", programa: "pack", oferta: "codecov", resgate: "codecov-student", prazo: "Grátis", oQueE: "Mostra quanto do código é coberto por testes.", ganha: "Uso gratuito em repositórios públicos e privados." },

  /* Domínios, hospedagem e nuvem */
  { id: "namecheap", nome: "Namecheap", categoria: "nuvem", programa: "pack", oferta: "namecheap", resgate: "namecheap-domain-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Empresa que registra endereços de sites.", ganha: "Um domínio .me e um certificado SSL por 1 ano." },
  { id: "name-com", nome: "Name.com", categoria: "nuvem", programa: "pack", oferta: "namecom", resgate: "namecom-student", prazo: "1 domínio", oQueE: "Empresa que registra endereços de sites.", ganha: "Um domínio gratuito entre as mais de 25 terminações participantes, como .live, .studio, .app e .dev." },
  { id: "tech", nome: ".TECH", categoria: "nuvem", programa: "pack", oferta: "tech", resgate: "tech-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Terminação de domínio voltada à tecnologia.", ganha: "Um domínio .tech padrão por 1 ano." },
  { id: "github-pages", nome: "GitHub Pages", categoria: "nuvem", programa: "pack", oferta: "github-pages", resgate: "ghpages-student", prazo: "Grátis", oQueE: "Publica sites estáticos direto de um repositório do GitHub.", ganha: "Um site por conta e sites de projeto ilimitados." },
  { id: "azure", nome: "Azure for Students", categoria: "nuvem", programa: "proprio", prazo: "US$ 100", duracao: { meses: 12 }, renova: true, idade: "18+", cursos: ["superior"], oQueE: "Nuvem da Microsoft, com servidores, bancos de dados e outros serviços.", ganha: "US$ 100 em créditos por 12 meses, sem cartão e com renovação.", quem: "18 anos ou mais. A página exige graduação em tempo integral; quem faz EAD pode não passar.", precisa: "Comprovar a matrícula. A oferta também aparece no GitHub Student Developer Pack.", link: "https://azure.microsoft.com/en-us/free/students" },
  { id: "azure-13-17", nome: "Azure (13 a 17 anos)", categoria: "nuvem", programa: "pack", oferta: "microsoft-azure-13-17", resgate: "microsoft-azure-student-13", prazo: "Sem cartão", idade: "13-17", oQueE: "Versão da nuvem da Microsoft para menores de 18.", ganha: "App Services, Functions, Notification Hubs, MySQL in-app, Application Insights e Azure DevOps.", quem: "Estudante de 13 a 17 anos.", alternativa: "azure" },
  { id: "heroku", nome: "Heroku", categoria: "nuvem", programa: "pack", oferta: "heroku", resgate: "heroku-student", prazo: "24 meses", duracao: { meses: 24 }, oQueE: "Plataforma para colocar aplicações no ar.", ganha: "US$ 13 por mês em créditos durante 24 meses." },
  { id: "mongodb", nome: "MongoDB", categoria: "nuvem", programa: "pack", oferta: "mongodb", resgate: "mongodb-student", prazo: "US$ 50", oQueE: "Banco de dados que guarda informações em documentos.", ganha: "US$ 50 em créditos do Atlas, cursos e uma certificação gratuita." },
  { id: "appwrite", nome: "Appwrite", categoria: "nuvem", programa: "pack", oferta: "appwrite", resgate: "appwrite-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Back-end pronto, com login, banco de dados e hospedagem.", ganha: "Plano Education por 6 meses, com 2 projetos." },
  { id: "localstack", nome: "LocalStack", categoria: "nuvem", programa: "pack", oferta: "localstack", resgate: "localstack-student", prazo: "Licença grátis", oQueE: "Simula os serviços da AWS no seu computador.", ganha: "Licença gratuita do emulador da AWS." },
  { id: "arduino", nome: "Arduino", categoria: "nuvem", programa: "pack", oferta: "arduino", resgate: "arduino-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Placas e programas para criar projetos de eletrônica.", ganha: "Arduino Cloud por 6 meses e desconto em produtos selecionados." },
  { id: "adafruit", nome: "Adafruit", categoria: "nuvem", programa: "pack", oferta: "adafruit", resgate: "adafruit", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Empresa de eletrônica educacional de código aberto.", ganha: "Adafruit IO+ por 1 ano e desconto em produtos selecionados." },
  { id: "carto", nome: "CARTO", categoria: "nuvem", programa: "pack", oferta: "cartodb", resgate: "cartodb-student", prazo: "2 anos", duracao: { meses: 24 }, oQueE: "Plataforma para criar mapas e analisar dados de localização.", ganha: "Conta com mais armazenamento e recursos premium por 2 anos." },
  { id: "zyte", nome: "Zyte", categoria: "nuvem", programa: "pack", oferta: "scrapinghub", resgate: "scrapinghub-student", prazo: "Sem prazo", oQueE: "Nuvem para rodar programas que coletam dados de sites.", ganha: "1 unidade do Scrapy Cloud grátis para sempre." },
  { id: "blockchair", nome: "Blockchair", categoria: "nuvem", programa: "pack", oferta: "blockchair", resgate: "blockchair-student", prazo: "100 mil consultas", oQueE: "API com dados de blockchains.", ganha: "100.000 requisições gratuitas." },
  { id: "stripe", nome: "Stripe", categoria: "nuvem", programa: "pack", oferta: "stripe", resgate: "stripe-student", prazo: "US$ 25", oQueE: "Serviço para receber pagamentos em sites e aplicativos.", ganha: "US$ 25 em créditos para abater taxas." },

  /* Monitoramento e analytics */
  { id: "datadog", nome: "Datadog", categoria: "monitoramento", programa: "pack", oferta: "datadog", resgate: "datadog-student", prazo: "2 anos", duracao: { meses: 24 }, oQueE: "Acompanha servidores e aplicações na nuvem.", ganha: "Conta Pro, com 10 servidores, por 2 anos." },
  { id: "new-relic", nome: "New Relic", categoria: "monitoramento", programa: "pack", oferta: "newrelic", resgate: "newrelic-student", prazo: "Enquanto estudar", oQueE: "Mostra como a sua aplicação está se comportando.", ganha: "Uso gratuito enquanto for estudante." },
  { id: "sentry", nome: "Sentry", categoria: "monitoramento", programa: "pack", oferta: "sentry", resgate: "sentry-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Avisa quando a aplicação dá erro e mostra onde.", ganha: "50 mil erros, 100 mil transações e recursos Team por 1 ano, com renovação." },
  { id: "honeybadger", nome: "Honeybadger", categoria: "monitoramento", programa: "pack", oferta: "honeybadger", resgate: "honeybadger-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Avisa sobre erros e quedas da aplicação.", ganha: "Conta Small por 1 ano." },
  { id: "doppler", nome: "Doppler", categoria: "monitoramento", programa: "pack", oferta: "doppler", resgate: "doppler-student", prazo: "Enquanto estudar", oQueE: "Guarda senhas e chaves de API fora do código.", ganha: "Assinatura Team enquanto for estudante." },
  { id: "clerk", nome: "Clerk", categoria: "monitoramento", programa: "pack", oferta: "clerk", resgate: "clerk-student", prazo: "Enquanto estudar", oQueE: "Login e cadastro de usuários prontos para usar no projeto.", ganha: "Plano Pro enquanto for estudante." },
  { id: "devcycle", nome: "DevCycle", categoria: "monitoramento", programa: "pack", oferta: "devcycle", resgate: "devcycle", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Liga e desliga funções do app sem publicar de novo.", ganha: "Plano Starter por 1 ano." },
  { id: "configcat", nome: "ConfigCat", categoria: "monitoramento", programa: "pack", oferta: "configcat", resgate: "configcat-student", prazo: "Grátis", oQueE: "Liga e desliga funções do app sem publicar de novo.", ganha: "1.000 feature flags e usuários ilimitados." },
  { id: "simpleanalytics", nome: "SimpleAnalytics", categoria: "monitoramento", programa: "pack", oferta: "simpleanalytics", resgate: "simpleanalytics-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Conta visitas ao site respeitando a privacidade.", ganha: "Plano Starter por 1 ano, com 100 mil visualizações por mês." },
  { id: "appfigures", nome: "Appfigures", categoria: "monitoramento", programa: "pack", oferta: "appfigures", resgate: "appfigures-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Mostra o desempenho de aplicativos nas lojas.", ganha: "Relatórios de analytics e desempenho por 1 ano." },
  { id: "pageclip", nome: "Pageclip", categoria: "monitoramento", programa: "pack", oferta: "pageclip", resgate: "pageclip-student", prazo: "Enquanto estudar", oQueE: "Recebe os formulários de sites estáticos.", ganha: "Plano básico enquanto for estudante." },

  /* Cursos e certificações */
  { id: "datacamp", nome: "DataCamp", categoria: "cursos", programa: "pack", oferta: "datacamp", resgate: "datacamp-student", prazo: "3 meses", duracao: { meses: 3 }, oQueE: "Cursos de programação e dados.", ganha: "3 meses de acesso." },
  { id: "boot-dev", nome: "Boot.dev", categoria: "cursos", programa: "pack", oferta: "boot-dev", resgate: "bootdev-student", prazo: "3 meses", duracao: { meses: 3 }, oQueE: "Cursos de back-end em formato de jogo, com Python, Go e TypeScript.", ganha: "3 meses de assinatura completa." },
  { id: "frontend-masters", nome: "Frontend Masters", categoria: "cursos", programa: "pack", oferta: "frontendmasters", resgate: "frontendmasters-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Cursos de JavaScript, Node.js e front-end.", ganha: "6 meses de acesso a todos os cursos e workshops." },
  { id: "educative", nome: "Educative", categoria: "cursos", programa: "pack", oferta: "educative", resgate: "educative-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Cursos em texto com exercícios no navegador.", ganha: "6 meses de acesso a mais de 70 cursos e 30% de desconto na assinatura." },
  { id: "gorails", nome: "GoRails", categoria: "cursos", programa: "pack", oferta: "gorails", resgate: "gorails-student", prazo: "12 meses", duracao: { meses: 12 }, oQueE: "Aulas de Ruby, Rails e JavaScript.", ganha: "Todos os vídeos e aulas por 12 meses." },
  { id: "symfonycasts", nome: "SymfonyCasts", categoria: "cursos", programa: "pack", oferta: "symfonycasts", resgate: "symfonycasts-student", prazo: "3 meses", duracao: { meses: 3 }, oQueE: "Vídeos e desafios de PHP e Symfony.", ganha: "3 meses de assinatura." },
  { id: "scrimba", nome: "Scrimba", categoria: "cursos", programa: "pack", oferta: "scrimba", resgate: "scrimba-student", prazo: "1 mês", duracao: { meses: 1 }, oQueE: "Aulas interativas em que você edita o código do professor.", ganha: "1 mês de acesso aos cursos Pro." },
  { id: "codedex", nome: "Codédex", categoria: "cursos", programa: "pack", oferta: "codedex", resgate: "codedex-student", prazo: "1 mês", duracao: { meses: 1 }, oQueE: "Cursos para iniciantes em Python, HTML, CSS, JavaScript e Git.", ganha: "1 mês do Codédex Club." },
  { id: "interviewcake", nome: "InterviewCake", categoria: "cursos", programa: "pack", oferta: "interviewcake", resgate: "interviewcake-student", prazo: "1 semana", duracao: { dias: 7 }, oQueE: "Preparação para entrevistas técnicas.", ganha: "Curso completo por 1 semana." },
  { id: "algoexpert", nome: "AlgoExpert", categoria: "cursos", programa: "pack", oferta: "algoexpert", resgate: "algoexpert-student", prazo: "20 questões", oQueE: "Questões de algoritmos para treinar entrevistas.", ganha: "20 questões gratuitas e 10% de desconto nos produtos." },
  { id: "github-foundations", nome: "GitHub Foundations", categoria: "cursos", programa: "pack", prazo: "Consulte o estoque", oQueE: "Certificação que comprova o básico de Git e GitHub. O DataCamp tem a trilha de preparação.", ganha: "Exame gratuito com voucher, enquanto houver estoque.", precisa: "GitHub Student Developer Pack aprovado. Antes de estudar para a prova, consulte no Pack se ainda há voucher disponível.", link: "https://education.github.com/experiences/foundations_certificate" },
  { id: "campus-experts", nome: "GitHub Campus Experts", categoria: "cursos", programa: "pack", oferta: "github-campus-experts", resgate: "github-campus-experts", prazo: "Por inscrição", oQueE: "Programa que treina estudantes para criar comunidades de tecnologia na instituição.", ganha: "Direito de se inscrever no programa enquanto for estudante." },
  { id: "aws-student-rewards", nome: "AWS Student Rewards", categoria: "cursos", programa: "proprio", prazo: "Até 21 badges", idade: "18+", cursos: ["superior"], oQueE: "Programa da AWS que dá prêmios conforme você estuda e ganha badges.", ganha: "12 meses de Skill Builder Premium; US$ 10 em créditos com 7 badges; mais US$ 20 com 14; voucher de US$ 100 para uma certificação Foundational com 21.", quem: "18 anos ou mais, no ensino superior.", precisa: "Verificação de estudante pela SheerID.", link: "https://builder.aws.com/content/3I1qkUtKhwU6K1VaGkfYRwtbz3o/introducing-student-rewards-on-aws-builder-center" },
  { id: "aws-educate", nome: "AWS Educate", categoria: "cursos", programa: "proprio", prazo: "Grátis", cursos: ["medio", "tecnico", "superior", "livre"], oQueE: "Cursos e laboratórios para começar em nuvem.", ganha: "Cursos, laboratórios e badges de estudo.", quem: "13 anos ou mais.", precisa: "Só um e-mail.", link: "https://aws.amazon.com/pt/education/awseducate/" },

  /* Produtividade, design e segurança */
  { id: "notion", nome: "Notion", categoria: "produtividade", programa: "pack", oferta: "notion", resgate: "notion-student", prazo: "Plano Education", oQueE: "Caderno digital para anotações, tarefas e projetos.", ganha: "Plano Education com respostas extras de IA." },
  { id: "notion-templates", nome: "Notion Template Collection", categoria: "produtividade", programa: "pack", oferta: "notion-templates", resgate: "notion-templates-student", prazo: "Modelos", oQueE: "Coleção de páginas prontas para usar no Notion.", ganha: "Modelos para curso, hackathon e portfólio." },
  { id: "microsoft-365", nome: "Microsoft 365", categoria: "produtividade", programa: "pack", oferta: "microsoft-365", resgate: "m365-student", prazo: "Grátis ou desconto", oQueE: "Word, Excel, PowerPoint e outros aplicativos.", ganha: "Acesso grátis ou com desconto, com 1 TB na nuvem." },
  { id: "figma", nome: "Figma for Education", categoria: "produtividade", programa: "proprio", prazo: "1 ano por vez", duracao: { meses: 12 }, renova: true, oQueE: "Ferramenta para desenhar telas e protótipos.", ganha: "Plano Professional, liberado por 1 ano de cada vez.", precisa: "Verificação de estudante pela SheerID.", link: "https://www.figma.com/education/students/" },
  { id: "visme", nome: "Visme", categoria: "produtividade", programa: "pack", oferta: "visme", resgate: "visme-student", prazo: "3 meses", duracao: { meses: 3 }, oQueE: "Cria apresentações, gráficos e vídeos curtos.", ganha: "Plano Starter por 3 meses." },
  { id: "icons8", nome: "Icons8", categoria: "produtividade", programa: "pack", oferta: "icons8", resgate: "icons8-student", prazo: "3 meses", duracao: { meses: 3 }, oQueE: "Biblioteca de ícones, ilustrações, fotos e músicas.", ganha: "3 meses de assinatura." },
  { id: "iconscout", nome: "IconScout", categoria: "produtividade", programa: "pack", oferta: "iconscout", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Biblioteca de ícones, ilustrações, 3D e animações.", ganha: "60 ícones premium por mês durante 1 ano." },
  { id: "themeisle", nome: "Themeisle", categoria: "produtividade", programa: "pack", oferta: "themeisle", resgate: "themeisle-student", prazo: "1 ano", duracao: { meses: 12 }, oQueE: "Temas para sites em WordPress.", ganha: "Tema Neve Agency por 1 ano." },
  { id: "pomodone", nome: "PomoDone", categoria: "produtividade", programa: "pack", oferta: "pomodone", resgate: "pomodone-student", prazo: "2 anos", duracao: { meses: 24 }, oQueE: "Cronômetro para estudar em blocos com a técnica Pomodoro.", ganha: "Plano Lite por 2 anos." },
  { id: "hazeover", nome: "HazeOver", categoria: "produtividade", programa: "pack", oferta: "hazeover", resgate: "hazeover-student", prazo: "Só para Mac", oQueE: "Escurece as outras janelas para você manter o foco.", ganha: "Licença gratuita do aplicativo para Mac." },
  { id: "1password", nome: "1Password", categoria: "produtividade", programa: "pack", oferta: "1password", prazo: "2 anos", duracao: { meses: 24 }, oQueE: "Gerenciador de senhas.", ganha: "2 anos grátis, com o 1Password Developer Tools." },
  { id: "dashlane", nome: "Dashlane", categoria: "produtividade", programa: "pack", oferta: "dashlane", resgate: "dashlane-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Gerenciador de senhas.", ganha: "Plano Premium por 6 meses." },
  { id: "astrasecurity", nome: "AstraSecurity", categoria: "produtividade", programa: "pack", oferta: "astra", resgate: "astra-student", prazo: "6 meses", duracao: { meses: 6 }, oQueE: "Proteção para o seu site.", ganha: "Firewall e verificação de malware por 6 meses." }
] as const satisfies readonly Beneficio[];

export type IdBeneficio = (typeof beneficios)[number]["id"];

/* {total} no título é trocado pela quantidade de benefícios de estudante, contada na lista acima. */
export const site: { titulo: string; tituloUm: string; frase: string; destaque: IdBeneficio; fileira: IdBeneficio[]; aviso: string } = {
  titulo: "Sua matrícula vale até {total} benefícios.",
  tituloUm: "Por enquanto, você pode pegar {total} benefício.",
  frase: "Tem ferramenta, curso e hospedagem para quem estuda programação. Diga sua idade e seu curso para ver o que dá para pegar.",
  destaque: "student-pack",
  fileira: ["jetbrains", "copilot", "heroku", "datadog", "frontend-masters", "figma"],
  aviso: "Regras conferidas em dezembro de 2026. Confirme na página oficial antes de resgatar."
};

export const comecar: PassoInicial<IdBeneficio>[] = [
  { titulo: "Separe o comprovante de matrícula", texto: "Vale carteirinha, grade, histórico ou declaração. Só precisa ter data." },
  { titulo: "Peça o GitHub Student Developer Pack", texto: "É ele que libera a maior parte dos benefícios.", beneficio: "student-pack", ajuda: "Como ter o Pack aprovado" },
  { titulo: "Pegue a licença JetBrains", texto: "São editores completos para a linguagem que você escolher.", beneficio: "jetbrains" },
  { titulo: "Entre no AWS Student Rewards", texto: "Só se você tem 18 anos ou mais e está no ensino superior.", beneficio: "aws-student-rewards" },
  { titulo: "Ative o resto só quando for usar", texto: "Muitos prazos são curtos e costumam contar a partir da ativação. Espere chegar no passo da trilha." }
];

/* Aparece no lugar da lista acima para quem faz curso livre, que não dá direito ao Pack. */
export const comecarCursoLivre: PassoInicial<IdBeneficio>[] = [
  { titulo: "Veja se a sua escola participa do GitHub Campus Program", texto: "Curso livre e bootcamp só dão direito ao Pack quando a escola participa.", link: "https://education.github.com/schools" },
  { titulo: "Entre no AWS Educate", texto: "Tem cursos e laboratórios de nuvem e pede só um e-mail.", beneficio: "aws-educate" },
  { titulo: "Use as trilhas como roteiro", texto: "Dá para estudar na mesma ordem, mesmo sem os benefícios." }
];

/* As duas perguntas do topo. */
export const perguntas: { idade: string; idades: { id: IdIdade; nome: string }[]; curso: string; cursos: { id: IdCurso; nome: string }[] } = {
  idade: "Sua idade",
  idades: [
    { id: "13-17", nome: "13 a 17 anos" },
    { id: "18+", nome: "18 ou mais" }
  ],
  curso: "Seu curso",
  cursos: [
    { id: "medio", nome: "Ensino médio" },
    { id: "tecnico", nome: "Técnico" },
    { id: "superior", nome: "Faculdade" },
    { id: "livre", nome: "Curso livre" }
  ]
};

/* Tirado da documentação do GitHub: as duas páginas citadas em "links". */
export const ajudaPack = {
  titulo: "Como ter o Pack aprovado",
  intro: "O GitHub confere sua matrícula antes de liberar o Pack. Com estes cuidados, você evita as recusas mais comuns.",
  antes: [
    "Use a sua conta pessoal do GitHub, e só uma. Ter duas contas atrapalha o pedido.",
    "Se a escola dá e-mail acadêmico, adicione e confirme esse e-mail na conta antes de pedir. Escreva em minúsculas e sem o sinal de\u00a0+.",
    "Tire uma foto nítida da carteirinha, da grade, do histórico ou da declaração de matrícula.",
    "Confira se aparece pelo menos uma data na foto. É ela que mostra que você estuda lá agora."
  ],
  tituloRecusa: "Foi recusado? Veja o motivo",
  recusas: [
    { motivo: "O documento não ficou claro", fazer: "Peça de novo com uma imagem nítida, que mostre pelo menos uma data e que você está matriculado agora." },
    { motivo: "O e-mail da escola não foi reconhecido", fazer: "Peça de novo com um documento que tenha data. Se o endereço da escola não for aceito, escreva ao suporte com o nome completo da escola, o site e o final do e-mail, depois do @." },
    { motivo: "Pediram um e-mail acadêmico", fazer: "Acontece quando outros alunos da sua escola foram aprovados com ele. Peça o seu na secretaria. Se a escola não oferece, envie uma página do site dela ou uma carta em papel timbrado que explique isso." },
    { motivo: "O e-mail já foi usado em outra conta", fazer: "O mesmo e-mail acadêmico não vale para duas contas. Junte as contas e fique com a que já tem o benefício." },
    { motivo: "O curso não dá direito", fazer: "Curso livre e bootcamp só valem se a escola participar do GitHub Campus Program. Também não vale para quem termina o curso neste período letivo." }
  ],
  links: {
    pedir: "https://github.com/settings/education/benefits",
    ajuda: "https://docs.github.com/en/education/about-github-education/github-education-for-students/solving-problems-with-your-github-education-access",
    suporte: "https://support.github.com/contact/education"
  }
};

/* A primeira trilha da lista aparece em destaque, como o começo de todos. */
export const escolhaTrilha = {
  inicio: "Comece por aqui",
  areas: "Depois, escolha uma área",
  duvida: "Na dúvida, vá de Front-end. Você vê o resultado rápido, e a base serve para Mobile e para parte do Back-end.",
};

export const trilhas: Trilha<IdBeneficio>[] = [
  {
    id: "primeiro-passo", nome: "Primeiro passo", resumo: "Verifique sua matrícula, aprenda Git e tente a certificação. Serve para qualquer área.",
    passos: [
      { id: "pack", beneficios: ["student-pack"], fazer: "Verificar a matrícula.", resultado: "Ofertas liberadas" },
      { id: "git", beneficios: ["github-pro"], fazer: "Aprender commits, branches e pull requests.", resultado: "Primeiros repositórios" },
      { id: "exame", beneficios: ["github-foundations", "datacamp"], fazer: "Consultar se há voucher, estudar no DataCamp e fazer o exame.", resultado: "Certificação" }
    ]
  },
  {
    id: "front-end", nome: "Front-end", resumo: "Quero criar sites e ver o resultado na tela.",
    passos: [
      { id: "base", beneficios: ["frontend-masters"], fazer: "Estudar HTML, CSS, JavaScript e um framework.", resultado: "Primeiras páginas" },
      { id: "telas", beneficios: ["figma"], fazer: "Desenhar as telas.", resultado: "Protótipo" },
      { id: "publicar", beneficios: ["github-pages"], fazer: "Publicar o site.", resultado: "Site no ar" },
      { id: "dominio", beneficios: ["namecheap"], fazer: "Apontar o domínio .me para o site.", resultado: "Endereço próprio" },
      { id: "dispositivos", beneficios: ["browserstack", "lambdatest"], fazer: "Testar em celulares e navegadores.", resultado: "Site responsivo" }
    ]
  },
  {
    id: "back-end", nome: "Back-end", resumo: "Quero entender o que acontece por trás dos sites e aplicativos.",
    linguagens: [
      { id: "java", nome: "Java", beneficios: ["datacamp", "vaadin", "jetbrains"], fazer: "Estudar Java e praticar com o Vaadin, usando o IntelliJ IDEA." },
      { id: "python", nome: "Python", beneficios: ["datacamp", "boot-dev", "jetbrains"], fazer: "Estudar Python e praticar no PyCharm." },
      { id: "javascript", nome: "JavaScript/Node", beneficios: ["scrimba", "frontend-masters", "jetbrains", "vscode"], fazer: "Estudar JavaScript e Node, usando o WebStorm ou o VS Code." },
      { id: "csharp", nome: "C#/.NET", beneficios: ["dev-essentials", "jetbrains"], fazer: "Estudar C# e .NET, usando o Rider ou o Visual Studio." },
      { id: "go", nome: "Go", beneficios: ["boot-dev", "jetbrains"], fazer: "Estudar Go e praticar no GoLand." },
      { id: "ruby", nome: "Ruby", beneficios: ["gorails", "jetbrains"], fazer: "Estudar Ruby e praticar no RubyMine." },
      { id: "php", nome: "PHP", beneficios: ["symfonycasts", "jetbrains"], fazer: "Estudar PHP e praticar no PhpStorm." }
    ],
    resultadoLinguagem: "Base da linguagem",
    passos: [
      { id: "sql", beneficios: ["popsql", "sqlgate"], fazer: "Praticar SQL.", resultado: "Base de banco de dados" },
      { id: "banco", beneficios: ["mongodb"], fazer: "Criar uma API com banco de dados.", resultado: "API funcionando" },
      { id: "login", beneficios: ["appwrite", "clerk"], fazer: "Adicionar login.", resultado: "API com usuários" },
      { id: "testes", beneficios: ["requestly", "testmail"], fazer: "Testar requisições e e-mails.", resultado: "API testada" },
      { id: "pagamento", beneficios: ["stripe"], fazer: "Integrar um pagamento de teste.", resultado: "Projeto mais completo" },
      { id: "chaves", beneficios: ["doppler"], fazer: "Guardar as chaves fora do código.", resultado: "Projeto seguro" },
      { id: "deploy", beneficios: ["heroku"], fazer: "Fazer o deploy, ou seja, colocar o projeto na internet.", resultado: "API no ar" },
      { id: "erros", beneficios: ["sentry", "honeybadger", "blackfire"], fazer: "Achar erros e lentidão.", resultado: "API monitorada" },
      { id: "dominio", beneficios: ["tech"], fazer: "Apontar o domínio para o projeto.", resultado: "Endereço próprio" }
    ]
  },
  {
    id: "dados", nome: "Dados", resumo: "Gosto de números e de descobrir padrões.",
    passos: [
      { id: "python", beneficios: ["datacamp", "jetbrains"], fazer: "Estudar Python para dados e praticar no PyCharm.", resultado: "Base de Python" },
      { id: "sql", beneficios: ["popsql", "sqlgate"], fazer: "Praticar SQL com perguntas reais sobre os dados.", resultado: "Consultas prontas" },
      { id: "analise", beneficios: ["deepnote"], fazer: "Limpar e analisar uma base pública em um caderno de dados.", resultado: "Primeira análise" },
      { id: "coleta", beneficios: ["zyte"], fazer: "Coletar dados de um site que permita isso.", resultado: "Base de dados própria" },
      { id: "banco", beneficios: ["mongodb"], fazer: "Guardar e consultar os dados coletados.", resultado: "Dados organizados" },
      { id: "mapa", beneficios: ["carto"], fazer: "Mostrar dados de localização em um mapa.", resultado: "Mapa interativo" },
      { id: "apresentar", beneficios: ["visme"], fazer: "Contar o que você descobriu com gráficos.", resultado: "Apresentação da análise" },
      { id: "portfolio", beneficios: ["github-pages"], fazer: "Publicar o projeto, explicando cada decisão.", resultado: "Projeto no portfólio" }
    ]
  },
  {
    id: "nuvem", nome: "Nuvem (AWS)", resumo: "Quero saber onde os sistemas ficam hospedados e como não caem.",
    passos: [
      { id: "introducao", beneficios: ["aws-educate"], fazer: "Fazer os cursos e laboratórios de introdução à nuvem.", resultado: "Base de nuvem" },
      { id: "linux", beneficios: ["termius"], fazer: "Praticar Linux e acesso a servidores pelo terminal.", resultado: "Base de servidores" },
      { id: "simular", beneficios: ["localstack"], fazer: "Criar um projeto com serviços da AWS simulados no seu computador.", resultado: "Projeto funcionando sem gastar" },
      { id: "infra", beneficios: ["vscode", "localstack"], fazer: "Descrever esses serviços em arquivos de código.", resultado: "Infraestrutura como código" },
      { id: "metricas", beneficios: ["datadog"], fazer: "Acompanhar os registros e as métricas do projeto.", resultado: "Projeto monitorado" },
      { id: "rewards", beneficios: ["aws-student-rewards"], fazer: "Entrar no AWS Student Rewards e juntar os primeiros 7 badges.", resultado: "Skill Builder Premium e US$ 10 em créditos", opcional: "só para maiores de 18 no ensino superior" },
      { id: "publicar", beneficios: ["aws-student-rewards"], fazer: "Criar um alerta de gastos e publicar o projeto com os créditos.", resultado: "Projeto no ar na AWS", opcional: "depende dos créditos do passo anterior" },
      { id: "certificacao", beneficios: ["aws-student-rewards"], fazer: "Chegar a 21 badges, pedir o voucher e fazer o exame Foundational.", resultado: "Certificação da AWS", opcional: "só para maiores de 18 no ensino superior" }
    ]
  },
  {
    id: "devops", nome: "DevOps", resumo: "Gosto de automatizar tarefas e fazer tudo funcionar junto.",
    passos: [
      { id: "git", beneficios: ["github-pro", "gitkraken"], fazer: "Trabalhar com branches e pull requests, como em uma equipe.", resultado: "Fluxo de trabalho com Git" },
      { id: "linux", beneficios: ["boot-dev", "termius"], fazer: "Estudar Linux e praticar no terminal.", resultado: "Base de Linux" },
      { id: "ambiente", beneficios: ["codespaces"], fazer: "Criar um ambiente em contêiner que qualquer pessoa consiga abrir.", resultado: "Ambiente padronizado" },
      { id: "testes", beneficios: ["travis-ci", "codecov"], fazer: "Rodar os testes a cada mudança e medir a cobertura.", resultado: "Integração contínua" },
      { id: "qualidade", beneficios: ["codescene"], fazer: "Receber uma análise do código em cada pull request.", resultado: "Código revisado" },
      { id: "chaves", beneficios: ["doppler"], fazer: "Guardar as chaves fora do código.", resultado: "Projeto seguro" },
      { id: "deploy", beneficios: ["heroku"], fazer: "Publicar sozinho quando os testes passarem.", resultado: "Entrega contínua" },
      { id: "flags", beneficios: ["configcat", "devcycle"], fazer: "Liberar uma função nova só para parte dos usuários.", resultado: "Lançamento controlado" },
      { id: "monitorar", beneficios: ["new-relic", "honeybadger"], fazer: "Acompanhar quedas, erros e lentidão.", resultado: "Projeto monitorado" }
    ]
  },
  {
    id: "mobile", nome: "Mobile", resumo: "Quero criar aplicativos de celular.",
    passos: [
      { id: "base", beneficios: ["scrimba", "frontend-masters"], fazer: "Estudar JavaScript e React, a base do React Native.", resultado: "Base para criar apps" },
      { id: "telas", beneficios: ["figma", "iconscout"], fazer: "Desenhar as telas e escolher os ícones.", resultado: "Protótipo" },
      { id: "app", beneficios: ["vscode"], fazer: "Criar o app com React Native e abrir no seu celular.", resultado: "App funcionando" },
      { id: "login", beneficios: ["appwrite"], fazer: "Adicionar login e banco de dados.", resultado: "App com usuários" },
      { id: "falhas", beneficios: ["requestly"], fazer: "Simular erros e lentidão nas respostas da API.", resultado: "App preparado para falhas" },
      { id: "idioma", beneficios: ["poeditor"], fazer: "Traduzir o app para outro idioma.", resultado: "App em dois idiomas" },
      { id: "erros", beneficios: ["sentry"], fazer: "Receber um aviso quando o app der erro.", resultado: "App monitorado" },
      { id: "loja", beneficios: ["appfigures"], fazer: "Publicar na loja e acompanhar o desempenho do app.", resultado: "App publicado", opcional: "as lojas cobram para publicar" }
    ]
  },
  {
    id: "iot", nome: "Internet das coisas", resumo: "Quero programar coisas físicas, como luzes e sensores.",
    aviso: "Você vai precisar de uma placa e de um sensor, que não são gratuitos. Arduino e Adafruit dão desconto em produtos selecionados.",
    passos: [
      { id: "circuito", beneficios: ["arduino"], fazer: "Montar um circuito simples e acender um LED por código.", resultado: "Primeiro circuito" },
      { id: "sensor", beneficios: ["adafruit"], fazer: "Ler um sensor e enviar os dados para o Adafruit IO.", resultado: "Painel com dados ao vivo" },
      { id: "historico", beneficios: ["mongodb"], fazer: "Criar uma API que guarda o histórico das leituras.", resultado: "Banco com histórico" },
      { id: "deploy", beneficios: ["heroku"], fazer: "Colocar a API na internet.", resultado: "Dispositivo ligado à sua API" },
      { id: "alerta", beneficios: ["honeybadger"], fazer: "Receber um aviso quando o dispositivo parar de enviar dados.", resultado: "Projeto monitorado" },
      { id: "portfolio", beneficios: ["github-pages"], fazer: "Publicar uma página com fotos, circuito e código.", resultado: "Projeto no portfólio" }
    ]
  }
];

/* {trilha} e {resultados} são trocados pelo nome da trilha e pelo resultado de cada passo concluído.
   O post deixa claro que a pessoa estudou por conta própria: o site não dá curso nem certificado.
   {site} vira o endereço do site, quando ele está publicado. */
export const compartilhar = {
  titulo: "Página completa!",
  texto: "Você concluiu todos os passos da trilha {trilha}. Que tal mostrar no LinkedIn?",
  ajuda: "O texto já vai pronto para o LinkedIn, e você revisa antes de postar. A imagem você baixa e anexa.",
  post: "Terminei um roteiro de estudos: {trilha}.\n\nO resultado de cada passo:\n{resultados}\n\nEstudei por conta própria, com benefícios que a matrícula libera para estudantes. Quem reúne esses benefícios e sugere a ordem dos passos é o MochilaDev, um site gratuito.{site}\n\n#programacao #estudantes #github"
};

export const apis: Api[] = [
  { nome: "ViaCEP", entrega: "Endereço pelo CEP", ideia: "Formulário que preenche o endereço", guia: "viacep.md", link: "https://viacep.com.br" },
  { nome: "BrasilAPI", entrega: "CEP, CNPJ, bancos, feriados e FIPE", ideia: "Quantos dias faltam para o próximo feriado", guia: "brasilapi.md", link: "https://brasilapi.com.br" },
  { nome: "IBGE", entrega: "Estados, municípios e estatísticas", ideia: "Painel da cidade", guia: "ibge.md", link: "https://servicodados.ibge.gov.br/api/docs" },
  { nome: "Open-Meteo", entrega: "Previsão do tempo, para uso não comercial", ideia: "App de clima", guia: "open-meteo.md", link: "https://open-meteo.com" },
  { nome: "Frankfurter", entrega: "Câmbio", ideia: "Conversor de moedas", guia: "frankfurter.md", link: "https://frankfurter.dev" },
  { nome: "Open Library", entrega: "Livros", ideia: "Estante de leituras", guia: "open-library.md", link: "https://openlibrary.org/developers/api" },
  { nome: "PokéAPI", entrega: "Pokémon", ideia: "Pokédex", guia: "pokeapi.md", link: "https://pokeapi.co" },
  { nome: "Rick and Morty", entrega: "Personagens e episódios", ideia: "Galeria com filtros", guia: "rick-and-morty.md", link: "https://rickandmortyapi.com" },
  { nome: "Dog CEO", entrega: "Fotos de cachorros", ideia: "Seu primeiro fetch", guia: "dog-ceo.md", link: "https://dog.ceo/dog-api" },
  { nome: "Open Trivia DB", entrega: "Perguntas", ideia: "Quiz", guia: "open-trivia.md", link: "https://opentdb.com" },
  { nome: "JSONPlaceholder", entrega: "Dados falsos", ideia: "CRUD de estudo", guia: "jsonplaceholder.md", link: "https://jsonplaceholder.typicode.com" }
];

/* Página "Sobre", aberta pelo ícone de informação no topo. */
export const sobre = {
  titulo: "Sobre o MochilaDev",
  resumo: "O MochilaDev junta os benefícios gratuitos que a matrícula libera para quem estuda programação e traz trilhas de estudo para usar esses benefícios. O visual vem dos álbuns de figurinhas: resgatou, colou.",
  repositorio: "https://github.com/vsalescode/mochiladev",
  motivo: [
    "Os benefícios para estudantes ficam espalhados. Cada empresa tem sua página, sua regra e seu prazo, quase sempre em inglês, e quem está começando nem sempre sabe que tem direito. Eu quis juntar tudo em português, num lugar só.",
    "Só que uma lista não bastava. Três meses de curso grátis ajudam pouco quando você não sabe por onde começar, e o prazo corre do mesmo jeito. Por isso fiz as trilhas, que colocam os benefícios em ordem de estudo, e a contagem dos dias que faltam para cada prazo acabar."
  ],
  comoFoiFeito: [
    { termo: "Site", texto: "React 19 com TypeScript e Vite. Tudo vira um único arquivo HTML, que abre até sem servidor." },
    { termo: "Dados", texto: "Vêm da página do GitHub Student Developer Pack e das páginas oficiais de cada programa. As regras foram conferidas em dezembro de 2026." },
    { termo: "Privacidade", texto: "Não tem conta, login nem banco de dados. Suas respostas, seus resgates e seu progresso ficam só no seu navegador." },
    { termo: "Testes", texto: "Vitest para os dados e os prazos, e Playwright para usar o site em um navegador de verdade. O GitHub Actions roda tudo a cada mudança." }
  ],
  autor: {
    nome: "João Victor Sales da Silva",
    papel: "Desenvolvedor full stack: Java, Spring Boot, Node.js, React, TypeScript e PostgreSQL",
    bio: "Comecei a programar em 2020, como freelancer. De março a agosto de 2026 fui estagiário de desenvolvimento de software e IA na Hiwis, uma consultoria. Hoje estudo Engenharia de Software na UNINTER, moro em Pacatuba, no Ceará, e sigo com projetos próprios.",
    projetos: [
      { nome: "Prumo", link: "https://prumodeps.pages.dev", texto: "Mostra quais dependências de um projeto estão desatualizadas, vulneráveis ou perto do fim de suporte." },
      { nome: "Mini ERP", link: "https://github.com/vsalescode/mini-erp", texto: "API de estoque e vendas em Spring Boot, com saldo que nunca fica negativo." },
      { nome: "Integra ERP", link: "https://github.com/vsalescode/integra-erp", texto: "Recebe pedidos de lojas virtuais e entrega ao Mini ERP." }
    ],
    contato: [
      { nome: "GitHub", link: "https://github.com/vsalescode" },
      { nome: "LinkedIn", link: "https://www.linkedin.com/in/vsalescode" },
      { nome: "Portfólio", link: "https://vsalescode.pages.dev" }
    ]
  }
};
