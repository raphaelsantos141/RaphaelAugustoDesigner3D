/**
 * DADOS DO PORTFÓLIO
 * -------------------
 * Para adicionar um novo projeto, copie um objeto do array abaixo e preencha.
 *
 * image     -> caminho da foto real do projeto (coloque o arquivo em /assets/projetos/)
 * title     -> nome curto da peça
 * context   -> frase curta sobre a necessidade/solução (opcional, pode deixar "")
 * featured  -> true deixa o card maior na grade (use com moderação, 1 a cada 6~8)
 * shape     -> só usado enquanto não há foto: "block" | "curve" | "ring" | "blade" | "coil" | "frame"
 *              (controla o desenho técnico do placeholder — pode remover quando adicionar a foto real)
 */

/**
 * GALERIA DO HERO (topo da página)
 * ---------------------------------
 * Coloque suas fotos em /assets/hero/ e liste os caminhos aqui, na ordem
 * que quer que apareçam. Troca automática a cada 10 segundos.
 * Recomendo fotos no formato quadrado ou retrato (a área é quadrada).
 */
const HERO_GALLERY_IMAGES = [
  "assets/hero/foto-1.jpg",
  "assets/hero/foto-2.jpg",
  "assets/hero/foto-3.jpg",
  "assets/hero/foto-4.jpg"
];

const PORTFOLIO_PROJECTS = [
  {
    image: "/assets/projetos/maca.jpeg",
    shape: "block",
    title: "Peça imaginada do zero",
    context: "Projeto TCC para projeto em Fisioterapia",
    featured: true
  },
  {
    image: "/assets/projetos/peca.jpg",
    shape: "curve",
    title: "Peça de reposição",
    context: "Peça para montagem de carrinho perdida",
    featured: false
  },
  {
    image: "/assets/projetos/peça-reposicao.jpeg",
    shape: "ring",
    title: "Peça recriada",
    context: "Peça do cliente quebrada e refeita",
    featured: false
  },
  {
    image: "/assets/projetos/deckboxes.jpeg",
    shape: "blade",
    title: "Deckboxes para card games",
    context: "Deckboxes para card games, com design personalizado.",
    featured: true
  },
  {
    image: "/assets/projetos/spyro.jpg",
    shape: "coil",
    title: "Miniatura personalizada",
    context: "Spyro, personagem de videogame, em miniatura.",
    featured: false
  },
  {
    image: "/assets/projetos/kombi.jpg",
    shape: "frame",
    title: "Kombi personalizada",
    context: "Kombi em miniatura, com design personalizado.",
    featured: false
  },
  {
    image: "/assets/projetos/placa.jpeg",
    shape: "curve",
    title: "Placa personalizada",
    context: "Placa para loja de iphones",
    featured: false
  },
  {
    image: "/assets/projetos/chaveiro-iphone.jpeg",
    shape: "block",
    title: "Chaveiro iphone",
    context: "Chaveiro personalizado com logo de cliente",
    featured: false
  },
    {
    image: "/assets/projetos/busto.jpg",
    shape: "block",
    title: "Busto personalizado",
    context: "Busto em miniatura, com design personalizado.",
    featured: false
  },
    {
    image: "/assets/projetos/sabre.jpg",
    shape: "block",
    title: "Sabre Darth Vader",
    context: "Sabre em tamanho real",
    featured: false
  },
];
