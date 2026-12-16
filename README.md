# Portfólio — Lívia Souza

### ▶ [Abrir o site ao vivo](https://foxylyv.github.io/portfolio/)

Um site minimalista de fundo escuro, com uma entrada e quatro páginas:

| Página | O que tem |
|---|---|
| [Entrada](https://foxylyv.github.io/portfolio/) | tela dividida: minha assinatura feita à mão, o menu e um desenho meu |
| [Portfólio](https://foxylyv.github.io/portfolio/portfolio.html) | sobre mim, os projetos (a landing page de uma consultora de seguros, o sistema de estoque e encomendas de uma rede de cafeterias em Django + React), habilidades e contato |
| [Tecnologias](https://foxylyv.github.io/portfolio/tecnologias.html) | as tecnologias usadas em cada projeto: jogos, sites, sistemas e estudos |
| [Criativo](https://foxylyv.github.io/portfolio/criativo.html) | os projetos pessoais criativos e a galeria de desenhos e modelos 3D |
| [Estudos](https://foxylyv.github.io/portfolio/estudos.html) | estudos de caso e guias em PDF sobre jogos, inteligência artificial, construção de mundos e base técnica, com trilha de leitura e o texto de cada estudo para ler na própria página (pesquisa e texto com apoio de IA) |

| Entrada | Portfólio no celular |
|---|---|
| ![Entrada do site](screenshots/inicio.png) | <img src="screenshots/celular.png" width="260"> |

Feito em HTML, CSS e JavaScript, sem framework e sem etapa de build: o que está aqui é o que o GitHub Pages publica.
Todo o site tem versão em inglês (botão EN), incluindo os estudos.

## Como o código está organizado

| Pasta | O que tem |
|---|---|
| `*.html` | uma página por arquivo; o conteúdo é montado pelo JavaScript da página |
| `css/` | `comum.css` é o sistema visual do site inteiro (cores, letras, topo, menu, grade de imagens com legenda); os outros são o jeito de cada página |
| `js/comum.js` | menu do topo, ícones de contato, zoom de imagem e o sistema de idioma (`Idioma`), usados por todas as páginas |
| `js/*-dados.js`, `js/*-obras.js` | **o conteúdo**: estudos, obras, tecnologias. Estudo ou obra nova = uma entrada nesses dados, sem mexer na lógica |
| `js/*-ingles.js` | as traduções de cada página |
| `js/estudos-base.js`, `estudos-pagina.js`, `estudos.js` | a página de Estudos: base comum, página de cada estudo, início e rotas |
| `js/artigos/`, `img/artigos/` | **gerados**: o texto de cada estudo para leitura no site, convertido do mesmo documento que vira o PDF |
| `pdf/`, `img/estudos/`, `img/level/` | **gerados**: os PDFs dos estudos (português e inglês), as capas e as páginas de amostra |

Os arquivos gerados são produzidos por uma ferramenta local a partir dos documentos de cada estudo e ficam no repositório
porque o site não tem etapa de build. Não são editados à mão: mudou o estudo, gera de novo.

## Projetos com demonstração

| Projeto | Ao vivo | Código |
|---|---|---|
| Xadrez da Ilha | [Jogar](https://foxylyv.github.io/xadrez-da-ilha/) | [Repositório](https://github.com/Foxylyv/xadrez-da-ilha) |
| Sistema de Estoque e Encomendas (Django + React) | [Abrir a demonstração](https://foxylyv.github.io/sistema-estoque-encomendas/) | [Repositório](https://github.com/Foxylyv/sistema-estoque-encomendas) |
| Landing page — Consultora de Seguros | [Abrir o site](https://foxylyv.github.io/landing-page-consultora/) | [Repositório](https://github.com/Foxylyv/landing-page-consultora) |

## Contato
- LinkedIn: [linkedin.com/in/livia-souza-dev01001](https://www.linkedin.com/in/livia-souza-dev01001/)

© Lívia Souza. As artes, modelos, imagens dos jogos e estudos são meus: não use, copie ou redistribua sem permissão.
