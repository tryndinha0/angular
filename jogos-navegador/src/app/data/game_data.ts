import { Category } from "../models/category_model";

export const CATEGORIES: Category[] = [
  {
    title: 'Palavras',
    games: [
      { name: 'Termo', url: 'https://term.ooo', checked: false },
      { name: 'Contexto', url: 'https://contexto.me', checked: false },
      { name: 'Conexo', url: 'https://conexo.ws', checked: false },
      { name: 'Letreco', url: 'https://www.gabtoschi.com/letreco/', checked: false }
    ]
  },

  {
    title: 'Geografia',
    games: [
      { name: 'Globle', url: 'https://globle-game.com', checked: false },
      { name: 'Worldle', url: 'https://worldle.teuteuf.fr', checked: false },
      { name: 'Countryle', url: 'https://countryle.com', checked: false },
      { name: 'Flagle', url: 'https://flagle.io', checked: false }
    ]
  },

  {
    title: 'Jogos (Games)',
    games: [
      { name: 'Loldle', url: 'https://loldle.net', checked: false },
      { name: 'Dotadle', url: 'https://dotadle.net', checked: false },
      { name: 'Gamedle', url: 'https://www.gamedle.wtf', checked: false },
      { name: 'Pokédle', url: 'https://pokedle.net', checked: false }
    ]
  },

  {
    title: 'Filmes & Séries',
    games: [
      { name: 'Framed', url: 'https://framed.wtf', checked: false },
      { name: 'Narutodle', url: 'https://narutodle.net/', checked: false }
    ]
  },

  {
    title: 'Música',
    games: [
      { name: 'Musicle', url: 'https://musicle.app', checked: false },
      { name: 'Bandle', url: 'https://bandle.app', checked: false }
    ]
  },

  {
    title: 'Caça-palavras & Letras',
    games: [
      {name : 'Palavras Cruzdas ',url: 'https://oglobo.globo.com/jogos/palavras-cruzadas/', checked: false},
      { name: 'Word Search', url: 'https://thewordsearch.com', checked: false },
      { name: 'SpellBee', url: 'https://spellbee.org', checked: false }
    ]
  },

  {
    title: 'TESTE',
    games: [
      { name: 'Globle (Repetido)', url: 'https://globle-game.com', checked: false }
    ]
  }
];
