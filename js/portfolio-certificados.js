/* Certificados da página Portfólio (faixa que rola sozinha, em js/portfolio.js).
   Cada item: id (imagens img/certificados/<id>.jpg e <id>-g.jpg, geradas por
   ferramentas/preparar_certificados.py), título [português, inglês], quem emitiu e quando (AAAA-MM).
   area: uma das AREAS abaixo (agrupa o menu do botão "Ver certificados").
   destaque: true = a faixa começa com ele no centro da tela (o primeiro marcado; sem nenhum, o mais novo).
   A faixa e o menu mostram na ordem desta lista: do mais novo para o mais antigo. */
const AREAS_CERTIFICADOS = [
  ['prog', 'Programação', 'Programming'],
  ['web', 'Web e back-end', 'Web and back-end'],
  ['dados', 'Dados e IA', 'Data and AI'],
  ['infra', 'Infraestrutura', 'Infrastructure'],
  ['gestao', 'Gestão e metodologias ágeis', 'Management and agile'],
  ['design', 'Design e idiomas', 'Design and languages'],
];
const CERTIFICADOS = [
  { id: 'ibm-agile', titulo: ['Agile Explorer', 'Agile Explorer'], emissor: 'IBM SkillsBuild', data: '2026-12', area: 'gestao', destaque: true },
  { id: 'bradesco-design', titulo: ['Fundamentos do Design Gráfico', 'Graphic Design Fundamentals'], emissor: 'Fundação Bradesco', data: '2026-04', area: 'design' },
  { id: 'santander-ingles', titulo: ['Business English, Part 1', 'Business English, Part 1'], emissor: 'Santander Open Academy', data: '2026-04', area: 'design' },
  { id: 'estacio-informacoes', titulo: ['Gerência, Organização e Recuperação das Informações', 'Information Management, Organization and Retrieval'], emissor: 'Universidade Estácio de Sá', data: '2025-12', area: 'dados' },
  { id: 'alfahelix-linux', titulo: ['Introdução ao Sistema Operacional Linux', 'Introduction to the Linux Operating System'], emissor: 'Alfahelix', data: '2025-11', area: 'infra' },
  { id: 'estacio-internet', titulo: ['Programação para Internet', 'Web Programming'], emissor: 'Universidade Estácio de Sá', data: '2025-07', area: 'web' },
  { id: 'dio-ia-dados', titulo: ['Introdução à IA Aplicada a Dados', 'Introduction to AI Applied to Data'], emissor: 'DIO + Heineken', data: '2025-02', area: 'dados' },
  { id: 'alura-html-css', titulo: ['HTML e CSS: ambientes, arquivos e tags', 'HTML and CSS: environments, files and tags'], emissor: 'Alura', data: '2025-01', area: 'web' },
  { id: 'alura-backend', titulo: ['Imersão Dev Back-End', 'Back-End Dev Immersion'], emissor: 'Alura + Google Gemini', data: '2024-12', area: 'web' },
  { id: 'bradesco-poo', titulo: ['Introdução à Programação Orientada a Objetos', 'Introduction to Object-Oriented Programming'], emissor: 'Fundação Bradesco', data: '2024-11', area: 'prog' },
  { id: 'ms-numeros', titulo: ['Operações básicas com números em C#', 'Basic operations on numbers in C#'], emissor: 'Microsoft Learn', data: '2024-11', area: 'prog' },
  { id: 'bradesco-powerbi', titulo: ['Análise de Dados com Microsoft Power BI', 'Data Analysis with Microsoft Power BI'], emissor: 'Fundação Bradesco', data: '2024-11', area: 'dados' },
  { id: 'alura-logica', titulo: ['Lógica de programação com JavaScript', 'Programming logic with JavaScript'], emissor: 'Alura', data: '2024-11', area: 'prog' },
  { id: 'ms-formatacao', titulo: ['Formatação de cadeias de caracteres em C#', 'Basic string formatting in C#'], emissor: 'Microsoft Learn', data: '2024-10', area: 'prog' },
  { id: 'ms-dados', titulo: ['Armazenar e recuperar dados em C#', 'Store and retrieve data in C#'], emissor: 'Microsoft Learn', data: '2024-10', area: 'prog' },
  { id: 'ms-primeiro-codigo', titulo: ['Escrever seu primeiro código C#', 'Write your first C# code'], emissor: 'Microsoft Learn', data: '2024-10', area: 'prog' },
  { id: 'rio-das-ostras-mmc', titulo: ['Montagem e Manutenção de Computadores (102 h)', 'Computer Assembly and Maintenance (102 h)'], emissor: 'Prefeitura de Rio das Ostras', data: '2023-12', area: 'infra' },
];
