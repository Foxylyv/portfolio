/* Página Estudos em inglês (o botão EN/PT e a troca são do js/comum.js).
   O português fica no estudos-dados.js e no estudos.html (data-tr); aqui só ficam as traduções.
   O texto dos estudos (artigos e PDFs) é traduzido à parte: traducoes/<id>.en*.txt (ver ferramentas/atualizar_estudos.py).
   Estudo sem tradução aqui aparece em português. */

const ESTUDOS_EN = {
  level: {
    tipo: "Post series", unidade: "posts",
    titulo: "Level design and AI", curto: "Level design and AI",
    linha: "Ten posts based on Designing Games, by Tynan Sylvester.",
    resumo: "The series that started it all. Part I covers what AI does not decide for us: pacing, a reachable goal, space that tells the story. Part II shows how AI fits into the workflow without taking the craft away from the designer.",
    capitulos: [
      ["Part I", "What AI does not decide for us"],
      ["Post 1", "AI builds the draft. Refining it is the designer's job."],
      ["Post 2", "Every player needs a reachable goal."],
      ["Post 3", "Pacing is designed too."],
      ["Post 4", "Space tells the story."],
      ["Post 5", "A new mechanic changes every level."],
      ["Part II", "How AI joins the workflow without losing the craft"],
      ["Post 6", "Before generating, decide what is yours."],
      ["Post 7", "Reference first, generation later."],
      ["Post 8", "Test one piece before asking for twenty."],
      ["Post 9", "Test early what AI can't reach."],
      ["Post 10", "What you don't write, AI decides."],
    ],
    tags: ["level design", "game design", "Tynan Sylvester"],
  },
  ia: {
    tipo: "Case study",
    titulo: "Using AI is not the same as understanding how it works", curto: "Using AI is not understanding it",
    linha: "A question at a neighborhood bookshop, followed inside the machine.",
    resumo: "A customer asks whether the shop has Dom Casmurro in a pocket edition. To answer, the system has to read the sentence, realize it doesn't know on its own, check the stock, reserve a copy and double-check before replying. Each chapter opens one step of that path: model, agent, team of agents, integration and production.",
    capitulos: [
      ["Introduction", "The Turk who played chess"],
      ["Chapter I", "How the machine reads"],
      ["Chapter II", "From model to agent"],
      ["Chapter III", "A team of agents"],
      ["Chapter IV", "Talking to the world"],
      ["Chapter V", "From the workbench to the open shop"],
      ["Conclusion", "Opening the box"],
    ],
    tags: ["LLM", "agents", "multi-agent", "MCP", "production"],
  },
  ninguem: {
    tipo: "Case study",
    titulo: "Nobody codes alone", curto: "Nobody codes alone",
    linha: "The fundamentals, the conventions and the conversation that come before AI.",
    resumo: "A developer who has just joined the team at the same bookshop makes a small change, and Saturday's reservations break. The study doesn't look for someone to blame: it shows what the machine really does, why names matter, the team's conventions, communication, and how AI joins a team without getting in the way.",
    capitulos: [
      ["Introduction", "The machine that does what we tell it"],
      ["Chapter I", "What the machine really does"],
      ["Chapter II", "Naming things"],
      ["Chapter III", "The team's conventions"],
      ["Chapter IV", "The tower that stopped"],
      ["Chapter V", "AI on a team"],
      ["Conclusion", "Many hands"],
    ],
    tags: ["fundamentals", "team", "conventions", "communication"],
  },
  cenarios: {
    tipo: "Case study",
    titulo: "The world only exists where you look", curto: "The world only exists where you look",
    linha: "Procedural generation, chunks, cameras and streaming.",
    resumo: "How a small team shows a 4,096 × 4,096-tile world on an ordinary laptop: split it into pieces, turn a number into a mountain with Perlin noise, understand why the camera changes the rules, let AI propose and code decide. Every scene was actually generated in Blender.",
    capitulos: [
      ["Introduction", "A world too big"],
      ["Chapter I", "The world in pieces"],
      ["Chapter II", "How a number becomes a mountain"],
      ["Chapter III", "The camera changes the rules"],
      ["Chapter IV", "Where AI comes in"],
      ["Chapter V", "The loading cycle"],
      ["Chapter VI", "What goes wrong"],
      ["Conclusion", "When the image is the world"],
    ],
    tags: ["Perlin noise", "chunks", "procedural", "Blender"],
  },
  wyatt: {
    tipo: "Case study",
    titulo: "Simple on the outside", curto: "Simple on the outside",
    linha: "What Wyatt Cheng teaches about game design.",
    resumo: "The public lessons of a systems designer with thirty years in the craft, drawn from 26 videos and a GDC talk: iterate until it fits the fantasy, control is king, the luck the player feels (simulated here), where attention lives, and the game jam as a school.",
    capitulos: [
      ["Introduction", "Who teaches, and what was read"],
      ["Chapter I", "Iterate until it fits the fantasy"],
      ["Chapter II", "Control is king"],
      ["Chapter III", "Feel before you understand"],
      ["Chapter IV", "The luck the player feels"],
      ["Chapter V", "Where attention lives"],
      ["Chapter VI", "Reading other people's games"],
      ["Chapter VII", "The game jam as a school"],
      ["Chapter VIII", "AI, career and craft"],
      ["Conclusion", "Simple on the outside"],
    ],
    tags: ["game design", "GDC", "game jam", "randomness"],
  },
  geometria: {
    tipo: "Case study",
    titulo: "From prompt to geometry", curto: "From prompt to geometry",
    linha: "AI, 3D meshes and Blender, measured step by step.",
    resumo: "A teapot built as a mathematical function travels the whole way to the engine: the math of space, the anatomy of a mesh, how AI generates shape, the Blender workshop, bones, collision and file formats. It closes with seven experiments and every number measured.",
    capitulos: [
      ["Introduction", "A teapot as a test subject"],
      ["Chapter I", "The math of space"],
      ["Chapter II", "Anatomy of a mesh"],
      ["Chapter III", "How AI generates shape"],
      ["Chapter IV", "The Blender workshop"],
      ["Chapter V", "Bones and skin"],
      ["Chapter VI", "The invisible body"],
      ["Chapter VII", "From Blender to the engine"],
      ["Chapter VIII", "Seven experiments"],
      ["Conclusion", "Geometry is a contract"],
    ],
    tags: ["3D", "SDF", "meshes", "Blender", "collision"],
  },
  arquitas: {
    tipo: "Case study",
    titulo: "Calculate before the battle", curto: "Calculate before the battle",
    linha: "Archytas of Tarentum, the art of thinking and using AI to study.",
    resumo: "Archytas was elected general seven times and, according to Aristoxenus, never lost. Starting from him: calculate before acting, how the machine calculates inside, break the problem down, study with good material, write a good request and check the answer.",
    capitulos: [
      ["Introduction", "The general who, they say, never lost"],
      ["Chapter I", "Calculate before acting"],
      ["Chapter II", "How the machine calculates"],
      ["Chapter III", "Break the problem down"],
      ["Chapter IV", "Studying with it"],
      ["Chapter V", "Writing the request"],
      ["Chapter VI", "The staff at the edge of the world"],
      ["Conclusion", "The calculation that brings concord"],
    ],
    tags: ["thinking", "study", "prompts", "history"],
  },
  engines: {
    tipo: "Case study",
    titulo: "From the dove to the engine", curto: "From the dove to the engine",
    linha: "AI plugins in Unity, Unreal, Godot and Blender.",
    resumo: "A direct sequel to Calculate before the battle. From Archytas' wooden dove to agents that operate the editor: the three intelligences of an engine, how a plugin talks to the editor (MCP), the landscape in December 2026, what to check in a generated asset, and the six lessons applied.",
    capitulos: [
      ["Introduction", "From the dove to the engine"],
      ["Chapter I", "Three intelligences in an engine"],
      ["Chapter II", "How a plugin talks to the editor"],
      ["Chapter III", "The landscape in December 2026"],
      ["Chapter IV", "The math the agent learns"],
      ["Chapter V", "Generate and check"],
      ["Chapter VI", "What developers say"],
      ["Chapter VII", "The same six lessons"],
      ["Conclusion", "The machine got hands"],
    ],
    tags: ["Unity", "Unreal", "Godot", "MCP", "agents"],
  },
  gestao: {
    tipo: "Practical guide",
    titulo: "Running your business with AI", curto: "Running your business with AI",
    linha: "Fundamentals, prompts, examples, organisation and versioning, for beginners.",
    resumo: "A step-by-step guide for people who have never used artificial intelligence at work. It opens with a one-page sheet of fundamentals to print, teaches how to write a good prompt with before-and-after examples, offers eight ready-made templates for day-to-day management, and shows how to organise and version what works, plus the mistakes the tool and its users can make.",
    capitulos: [
      ["00", "Fundamentals at a glance"],
      ["01", "Why it's worth it (and where businesses go wrong)"],
      ["02", "First steps"],
      ["03", "How to write a good prompt"],
      ["04", "Examples for day-to-day management"],
      ["05", "Organisation"],
      ["06", "Versioning"],
      ["07", "Common mistakes and how to avoid them"],
      ["08", "What we learned, and a summary"],
    ],
    tags: ["management", "prompts", "organisation", "versioning", "small business"],
  },
  linux: {
    tipo: "Practical guide",
    titulo: "Linux, the terminal and shortcuts", curto: "Linux, terminal and shortcuts",
    linha: "A quick-reference guide, with the story of Linus Torvalds.",
    resumo: "It opens with the story of the man who created Linux, told with dates and in his own words. Then it explains how the system is organised and gathers, in reference tables, the everyday commands (moving around, files, permissions, software, processes, pipes, network and disk), terminal and desktop shortcuts, the basics of nano, vim and Git, and the precautions that prevent damage.",
    capitulos: [
      ["00", "The story of Linus"],
      ["01", "What Linux is"],
      ["02", "Map of the folders"],
      ["03", "The terminal"],
      ["04", "Moving around"],
      ["05", "Files and folders"],
      ["06", "Reading and searching"],
      ["07", "Permissions and sudo"],
      ["08", "Installing software"],
      ["09", "Processes and memory"],
      ["10", "Pipes and redirection"],
      ["11", "Network and disk"],
      ["12", "Terminal shortcuts"],
      ["13", "Desktop shortcuts"],
      ["14", "nano and vim"],
      ["15", "Git basics"],
      ["16", "Tips and precautions"],
    ],
    tags: ["Linux", "terminal", "bash", "shortcuts", "Linus Torvalds"],
  },
};

const EIXOS_EN = { ia: "Understanding and using AI", design: "Making games", mundos: "Building worlds", base: "Technical basics" };

// mesma ordem do TRILHA
const TRILHA_EN = ["Understanding and using AI", "Making games", "Building worlds", "Technical basics"];

// "de>para" → rótulo da ligação
const CONEXOES_EN = {
  "ia>ninguem": "the same fictional bookshop",
  "ia>arquitas": "how the machine calculates",
  "arquitas>engines": "direct sequel",
  "level>wyatt": "game design in practice",
  "level>engines": "AI in a game maker's workflow",
  "wyatt>engines": "AI, career and craft",
  "geometria>engines": "from Blender to the engine",
  "ninguem>gestao": "organisation and conventions before the tool",
  "ninguem>linux": "what the machine really does",
  "gestao>linux": "practical reference guides",
};

// textos fixos do estudos.html (data-tr)
Idioma.textos({
  titulo: "Lívia Souza — Studies",
  "cv-rotulo": "Business card",
  "cv-cargo": "Artist and game developer",
  "cv-contatos": `
            <li><span class="mono">Portfolio</span><a href="index.html">portfolio</a> · <a href="criativo.html">creative</a></li>
            <li><span class="mono">GitHub</span><a href="https://github.com/Foxylyv" target="_blank" rel="noopener">github.com/Foxylyv</a></li>
            <li><span class="mono">Studies</span><a href="#/" data-ancora="estudos" id="cv-estudos">studies</a></li>`,
  "cv-areas-rot": "Areas",
  "cv-areas": `
            <li>Game development</li>
            <li>Software engineering</li>
            <li>Data science</li>
            <li>Artificial intelligence</li>
            <li>Technology</li>
            <li>Innovation</li>`,
  "rodape-est": "© 2026 Lívia Souza · Studies on games, AI and the craft of making.",
  creditos: "Research and writing with the support of artificial intelligence · Public-domain engravings; credits inside each PDF.",
});

/* aria-label (traduzidos pelo texto em português, ver Idioma.atributos) */
Idioma.atributos({ 'Cartão de visita': 'Business card' });
