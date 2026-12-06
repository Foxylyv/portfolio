/* Certificados da página Portfólio (faixa que rola sozinha, em js/portfolio.js).
   Cada item: id (imagens img/certificados/<id>.jpg e <id>-g.jpg, geradas por
   ferramentas/preparar_certificados.py), título [português, inglês], quem emitiu e quando (AAAA-MM).
   A faixa mostra na ordem desta lista: do mais novo para o mais antigo. */
const CERTIFICADOS = [
  { id: 'bradesco-design', titulo: ['Fundamentos do Design Gráfico', 'Graphic Design Fundamentals'], emissor: 'Fundação Bradesco', data: '2026-04' },
  { id: 'santander-ingles', titulo: ['Business English, Part 1', 'Business English, Part 1'], emissor: 'Santander Open Academy', data: '2026-04' },
  { id: 'estacio-informacoes', titulo: ['Gerência, Organização e Recuperação das Informações', 'Information Management, Organization and Retrieval'], emissor: 'Universidade Estácio de Sá', data: '2025-12' },
  { id: 'alfahelix-linux', titulo: ['Introdução ao Sistema Operacional Linux', 'Introduction to the Linux Operating System'], emissor: 'Alfahelix', data: '2025-11' },
  { id: 'estacio-internet', titulo: ['Programação para Internet', 'Web Programming'], emissor: 'Universidade Estácio de Sá', data: '2025-07' },
  { id: 'dio-ia-dados', titulo: ['Introdução à IA Aplicada a Dados', 'Introduction to AI Applied to Data'], emissor: 'DIO + Heineken', data: '2025-02' },
  { id: 'alura-html-css', titulo: ['HTML e CSS: ambientes, arquivos e tags', 'HTML and CSS: environments, files and tags'], emissor: 'Alura', data: '2025-01' },
  { id: 'alura-backend', titulo: ['Imersão Dev Back-End', 'Back-End Dev Immersion'], emissor: 'Alura + Google Gemini', data: '2024-12' },
  { id: 'bradesco-poo', titulo: ['Introdução à Programação Orientada a Objetos', 'Introduction to Object-Oriented Programming'], emissor: 'Fundação Bradesco', data: '2024-11' },
  { id: 'ms-numeros', titulo: ['Operações básicas com números em C#', 'Basic operations on numbers in C#'], emissor: 'Microsoft Learn', data: '2024-11' },
  { id: 'bradesco-powerbi', titulo: ['Análise de Dados com Microsoft Power BI', 'Data Analysis with Microsoft Power BI'], emissor: 'Fundação Bradesco', data: '2024-11' },
  { id: 'alura-logica', titulo: ['Lógica de programação com JavaScript', 'Programming logic with JavaScript'], emissor: 'Alura', data: '2024-11' },
  { id: 'ms-formatacao', titulo: ['Formatação de cadeias de caracteres em C#', 'Basic string formatting in C#'], emissor: 'Microsoft Learn', data: '2024-10' },
  { id: 'ms-dados', titulo: ['Armazenar e recuperar dados em C#', 'Store and retrieve data in C#'], emissor: 'Microsoft Learn', data: '2024-10' },
  { id: 'ms-primeiro-codigo', titulo: ['Escrever seu primeiro código C#', 'Write your first C# code'], emissor: 'Microsoft Learn', data: '2024-10' },
  { id: 'rio-das-ostras-mmc', titulo: ['Montagem e Manutenção de Computadores (102 h)', 'Computer Assembly and Maintenance (102 h)'], emissor: 'Prefeitura de Rio das Ostras', data: '2023-12' },
];
