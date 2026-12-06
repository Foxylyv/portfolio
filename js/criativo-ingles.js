/* Página Criativo em inglês (o botão EN/PT e a troca são do js/comum.js). O português fica no
   criativo.html (data-tr="chave") e no criativo-obras.js; aqui só ficam as traduções. Arte nova sem tradução aparece em português. */

const TEXTOS_EN = {
  rotuloTopo: 'Creative · art and games',
  h1: 'Drawing, 3D modeling and game worlds.',
  frase: 'Artist and game developer. Here you\'ll find my drawings, my 3D models and the worlds I\'m creating.',
  papeis: '<li>Drawing</li><li>3D modeling</li><li>World building</li><li>Games</li>',
  verArtes: 'See the gallery',
  verMundos: 'Game projects',
  notaEu: '<b>ME</b> · self-portrait · Krita, 2026',
  rot1: '01 · Worlds',
  tit1: 'Worlds I\'m building',
  rot2: '02 · Gallery',
  tit2: 'Gallery',
  dica: 'Click any piece to see it full size. The ♥ keeps your favorites.',
  sobre: `<p class="rotulo">03 · About</p>
      <h2>Who draws all this?</h2>
      <p>I'm Lívia. I love games that feel like a refuge, where you want to stay a little longer.</p>
      <p>I start almost everything on paper (or in Krita), move to Blender and finish inside Unity, until the drawing becomes a place you can walk around.</p>`,
  pocao: 'Tools',
  cafe: 'lots of coffee',
  rot4: '04 · Contact',
  juntos: 'Shall we make something together?',
  rodape: '© 2026 Lívia Souza · handmade, with coffee and a little bit of magic ☾',
  curti: 'liked',
};

const CATEGORIAS_EN = {
  tudo: 'all', desenhos: 'drawings', '3d': '3D modeling', jogos: 'games', casas: 'houses', cenarios: 'environments & scenes',
};

const TAGS_EN = {
  autorretrato: 'self-portrait', personagem: 'character', 'ilustração': 'illustration', 'cenário': 'environment',
  estudo: 'study', 'esboço': 'sketch', casa: 'house', interior: 'interior', cena: 'scene',
  'pós-apocalipse': 'post-apocalyptic', 'vegetação': 'vegetation', 'decoração': 'decorating',
  'jogo web': 'web game', 'design de peças': 'piece design',
};

const OBRAS_EN = {
  eu: ['ME', 'A witchy self-portrait: moon hat, a grimoire under my arm and my little ghost cat for company.'],
  osgatos: ['The cats', 'Two cats and a stolen feast. This is where the idea for Cats & Mice was born.'],
  damon: ['Damon Cat', 'A witch cat on a red rug, with lots of brush texture.'],
  ilha: ['The whale island', 'A treehouse on the back of a whale. This drawing became the board of Island Chess.'],
  gardini: ['Gardini', 'A little alien with a flower on its head and a blue dress.'],
  flores: ['Loose flowers', 'Shapes and colors with no rules, just to loosen up the hand.'],
  rainha: ['Queen of Blades', 'StarCraft fan art as a magenta silhouette.'],
  hidralisca: ['Hydralisk', 'StarCraft fan art, with volume made from a single color.'],
  logo_gr: ['Cats & Mice logo', 'The game logo, with cat ears and a piece of cheese.'],
  loading_gr: ['Loading screen', 'Cat and mouse staring each other down on the Cats & Mice loading screen.'],
  ui_carregando: ['Green loading screen', 'Loading screen with clouds and bushes drawn in Krita, a progress bar and a gameplay tip.'],
  ui_menu_casas: ['House selection menu', 'A hand-drawn green panel, with little houses to pick a save slot and the menu buttons.'],
  sala_jogo: ['Grandma\'s living room', 'The main scene of Cats & Mice: sofa, rug, bookshelf and grandma in the middle.'],
  sala_estante: ['Bookshelf', 'Close-up of the bookshelf in warm afternoon light.'],
  sala_rato: ['The mouse hole', 'The mouse\'s point of view: the side table looks like a building.'],
  rato3d: ['Little mouse', 'A mouse with big pink ears, in three views.'],
  frajola3d: ['Tuxedo cat', 'The grumpy cat of the house, big head and big eyes.'],
  rajado3d: ['Tabby cat', 'The sulky cat, always frowning.'],
  vovo3d: ['Chibi grandma', 'The owner of the house, in a cute version.'],
  pl_sobrevivente: ['Survivor', 'A PLANTAE DIVISION character, in a five-view turnaround.'],
  pl_ruina: ['Ruin with a tree', 'A ruined building with a tree sprouting from the top.'],
  pl_hospital: ['Overgrown hospital', 'A hospital covered in vines.'],
  pl_posto: ['Abandoned gas station', 'A gas station whose roof is turning into a garden.'],
  pl_flor: ['Giant flower', 'Mutant vegetation from the city.'],
  gr_valendo: ['Cats & Mice: go!', 'Three minutes for the mouse to steal the cheese without getting caught.'],
  gr_bote: ['Cats & Mice: the pounce', 'The cat pounces... and the mouse has to run back to its hole.'],
  xadrez_partida: ['Island Chess', 'Chess in the browser, with my island drawing as the background.'],
  xadrez_pecas: ['The island pieces', 'Bird, little house, fox, hat, cauldron and whale: Forest vs. Sea.'],
};

const MUNDOS_EN = {
  'Gatos & Ratos': ['Cats & Mice', 'hide-and-seek in a house full of cats',
    'You are the mouse and need to steal food from grandma\'s house. The cat can be another player on the network. You can blend into the floor by standing still and distract the cats with the TV.', 'Blender · Unity · LAN multiplayer · Krita'],
  'PLANTAE DIVISION': ['PLANTAE DIVISION', 'the city the plants swallowed',
    'A post-apocalyptic city taken over by vegetation. Buildings, strange fauna and a survivor, all modeled in Blender.'],
  'Xadrez da Ilha': ['Island Chess', 'Forest vs. Sea',
    'Chess made from one of my drawings: themed pieces, an AI with 10 levels and a 14-lesson tutorial.'],
};
Idioma.textos(TEXTOS_EN);

/* alt e aria-label (traduzidos pelo texto em português, ver Idioma.atributos) */
Idioma.textos({ titulo: 'Lívia Souza · Creative' });
Idioma.atributos({
  'Ver o desenho EU em tamanho grande': 'View the drawing EU at full size',
  'Autorretrato da Lívia como bruxinha de chapéu roxo, segurando um grimório da lua, com um gatinho fantasma ao lado':
    'Self-portrait of Lívia as a little witch with a purple hat, holding a moon grimoire, with a ghost kitten beside her',
  'Desenho de um gatinho laranja pensando': 'Drawing of a little orange cat thinking',
  'Filtrar artes': 'Filter artworks',
  'Curtir': 'Like',
});
