// Esta é nossa base inicial de dados.
// Cada herói tem campos em português e inglês para permitir a troca de idioma no front.
export const initialHeroes = [
  {
    id: 1,
    slug: "solara",
    name: {
      pt: "Solara",
      en: "Solara"
    },
    city: {
      pt: "Aurora Prime",
      en: "Aurora Prime"
    },
    power: {
      pt: "Manipulacao de energia solar",
      en: "Solar energy manipulation"
    },
    team: {
      pt: "Guarda Celeste",
      en: "Celestial Guard"
    },
    description: {
      pt: "Uma heroina que transforma luz em escudos e rajadas para proteger a cidade.",
      en: "A heroine who turns light into shields and blasts to protect the city."
    },
    catchphrase: {
      pt: "A esperanca sempre nasce com a luz.",
      en: "Hope always rises with the light."
    },
    color: "#ffd166",
    image:
      "https://media.revistagq.com/photos/5e79ddce5bcabb0008f4dbab/1:1/w_1199,h_1199,c_limit/Civil%20War%20.jpg"
  },
  {
    id: 2,
    slug: "trovix",
    name: {
      pt: "Trovix",
      en: "Thunderix"
    },
    city: {
      pt: "Nova Tempestade",
      en: "Storm Nova"
    },
    power: {
      pt: "Controle eletrico e velocidade",
      en: "Electric control and speed"
    },
    team: {
      pt: "Sentinelas do Ceu",
      en: "Sky Sentinels"
    },
    description: {
      pt: "Um corredor eletrico que patrulha os ceus e neutraliza ameacas em segundos.",
      en: "An electric speedster who patrols the skies and neutralizes threats in seconds."
    },
    catchphrase: {
      pt: "Rapido o bastante para salvar o amanha.",
      en: "Fast enough to save tomorrow."
    },
    color: "#6dd3ff",
    image:
      "https://media.revistagq.com/photos/5e79ddce5bcabb0008f4dbab/1:1/w_1199,h_1199,c_limit/Civil%20War%20.jpg"
  },
  {
    id: 3,
    slug: "ferrox",
    name: {
      pt: "Ferrox",
      en: "Ferrox"
    },
    city: {
      pt: "Fortaleza Rubra",
      en: "Crimson Hold"
    },
    power: {
      pt: "Armadura viva e superforca",
      en: "Living armor and super strength"
    },
    team: {
      pt: "Legiao Rubra",
      en: "Crimson Legion"
    },
    description: {
      pt: "Um guardiao de metal capaz de erguer pontes, deter monstros e liderar equipes de resgate.",
      en: "A metal guardian able to lift bridges, stop monsters, and lead rescue teams."
    },
    catchphrase: {
      pt: "Nenhuma muralha cai sob minha vigia.",
      en: "No wall falls under my watch."
    },
    color: "#ff6b6b",
    image:
      "https://media.revistagq.com/photos/5e79ddce5bcabb0008f4dbab/1:1/w_1199,h_1199,c_limit/Civil%20War%20.jpg"
  }
];

// Em um projeto real poderíamos usar banco de dados.
// Aqui usamos uma variável em memória para simplificar o exemplo didático.
let heroesStore = [...initialHeroes];

export function getHeroes() {
  return heroesStore;
}

export function getHeroById(id) {
  // find retorna o primeiro herói com o id informado.
  return heroesStore.find((hero) => hero.id === id);
}

export function createHero(input) {
  // Geramos um novo id com base no maior id já existente.
  const id =
    heroesStore.length > 0
      ? Math.max(...heroesStore.map((hero) => hero.id)) + 1
      : 1;

  const hero = { id, ...input };
  // Criamos um novo array em vez de alterar o antigo diretamente.
  heroesStore = [...heroesStore, hero];
  return hero;
}

export function updateHero(id, input) {
  const index = heroesStore.findIndex((hero) => hero.id === id);

  if (index === -1) {
    return null;
  }

  const updatedHero = { id, ...input };
  // map percorre todos os itens e troca apenas o herói que tem o id correto.
  heroesStore = heroesStore.map((hero) => (hero.id === id ? updatedHero : hero));
  return updatedHero;
}

export function deleteHero(id) {
  const hero = getHeroById(id);

  if (!hero) {
    return null;
  }

  // filter cria um novo array sem o item removido.
  heroesStore = heroesStore.filter((item) => item.id !== id);
  return hero;
}
