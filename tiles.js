// The tiles on the home page, in the order everyone sees them.
// SECTIONS are the headers. Rename, add or reorder them here; each tile's "section" must match one.
// New folders get a tile automatically. Add a block here only to choose the wording, colour or icon.
// Colours: pink, peach, lemon, mint, sky, lilac, rose, aqua, apricot.
// Icons: hub, present, keys, snowflake, bike, volcano, hat, quiet, lights, temple, book, pencil, clock, cards, chat, trophy, gem, ship, note, star.
// For something outside this repo, add a "link" line with its web address.
const SECTIONS = ["French", "Latin", "Classroom", "Misc"];

const TILES = [
  {
    "folder": "year8-scholars-practice-hub",
    "section": "French",
    "title": "Scholars practice hub",
    "year": "Year 8 scholars",
    "about": "All the French revision apps on one page",
    "colour": "lemon",
    "icon": "hub"
  },
  {
    "folder": "year8-christmas-vocab-verbs-escape-game",
    "section": "French",
    "title": "Mission : Sauvez Noël !",
    "year": "Year 8",
    "about": "Christmas vocabulary and verbs escape game",
    "colour": "pink",
    "icon": "present"
  },
  {
    "folder": "year8-scholars-christmas-escape-game-two-rooms",
    "section": "French",
    "title": "Mission : Sauvez Noël ! Two rooms",
    "year": "Year 8 scholars",
    "about": "The scholars’ Christmas escape game, with a second room",
    "colour": "mint",
    "icon": "keys"
  },
  {
    "folder": "year8-scholars-verb-vocab-practice",
    "section": "French",
    "title": "Flocons de verbes",
    "year": "Year 8 scholars",
    "about": "Verb vocabulary practice",
    "colour": "sky",
    "icon": "snowflake"
  },
  {
    "folder": "year8-scholars-vocab-booklet-practice",
    "section": "French",
    "title": "Le Tour des mots",
    "year": "Year 8 scholars",
    "about": "Vocabulary booklet practice in 23 stages",
    "colour": "apricot",
    "icon": "bike"
  },
  {
    "folder": "year5-6-christmas-vocab-practice",
    "section": "French",
    "title": "Light up the market",
    "year": "Years 5 and 6",
    "about": "Christmas vocabulary practice",
    "colour": "lilac",
    "icon": "lights"
  },
  {
    "folder": "CE-verbs",
    "link": "https://adelinemoston.github.io/CE-verbs/",
    "section": "French",
    "title": "CE verbs practice hub",
    "year": "Common Entrance",
    "about": "French verb rules and quizzes, one tense at a time",
    "colour": "aqua",
    "icon": "pencil"
  },
  {
    "folder": "passe-compose",
    "link": "https://adelinemoston.github.io/passe-compose/",
    "section": "French",
    "title": "Le passé composé",
    "year": "French",
    "about": "Perfect tense practice with avoir, être and reflexive verbs",
    "colour": "peach",
    "icon": "clock"
  },
  {
    "folder": "scholarship-verbs-present-tense",
    "link": "https://adelinemoston.github.io/scholarship-verbs-present-tense/",
    "section": "French",
    "title": "Scholarship verbs",
    "year": "Scholars",
    "about": "Present tense practice for all five verb groups",
    "colour": "rose",
    "icon": "book"
  },
  {
    "folder": "eton_F_conjugation",
    "link": "https://adelinemoston.github.io/eton_F_conjugation/",
    "section": "French",
    "title": "French verb revision",
    "year": "Year 9",
    "about": "53 verbs in four tenses",
    "colour": "lemon",
    "icon": "cards"
  },
  {
    "folder": "y6-french-dialogues",
    "link": "https://adelinemoston.github.io/y6-french-dialogues/",
    "section": "French",
    "title": "Tu veux sortir ?",
    "year": "Year 6",
    "about": "French text-message dialogues about going out",
    "colour": "pink",
    "icon": "chat"
  },
  {
    "folder": "year6-latin-pompeii-escape-game-two-rooms",
    "section": "Latin",
    "title": "Escape from Pompeii!",
    "year": "Year 6 Latin",
    "about": "Latin revision escape game in two rooms",
    "colour": "mint",
    "icon": "volcano"
  },
  {
    "folder": "Y6-Latin-escape-game-end-of-Michaelmas",
    "link": "https://adelinemoston.github.io/Y6-Latin-escape-game-end-of-Michaelmas/",
    "section": "Latin",
    "title": "Escape from the Villa",
    "year": "Year 6 Latin",
    "about": "End of Michaelmas escape game in eight rooms",
    "colour": "sky",
    "icon": "temple"
  },
  {
    "folder": "Y6-Latin-pirate-quest",
    "link": "https://adelinemoston.github.io/Y6-Latin-pirate-quest/",
    "section": "Latin",
    "title": "The Queen’s Jewels",
    "year": "Year 6 Latin",
    "about": "A Latin pirate quest",
    "colour": "apricot",
    "icon": "gem"
  },
  {
    "folder": "Y5-Latin-Mich-escape-game-pupils",
    "link": "https://adelinemoston.github.io/Y5-Latin-Mich-escape-game-pupils/",
    "section": "Latin",
    "title": "Escape from Pirate Island",
    "year": "Year 5 Latin",
    "about": "Pupils’ clue page for the classroom escape game",
    "colour": "lilac",
    "icon": "ship"
  },
  {
    "folder": "Gaudete",
    "link": "https://adelinemoston.github.io/Gaudete/",
    "section": "Latin",
    "title": "Gaudete!",
    "year": "Year 5 Latin",
    "about": "Match the Latin lines of the carol to their meanings",
    "colour": "aqua",
    "icon": "note"
  },
  {
    "folder": "WinorLoseGame",
    "link": "https://adelinemoston.github.io/WinorLoseGame/",
    "section": "Classroom",
    "title": "Jeu de vocabulaire",
    "year": "French",
    "about": "Two-team vocabulary game: choose a letter, win or lose points",
    "colour": "peach",
    "icon": "trophy"
  },
  {
    "folder": "year5-6-operation-save-christmas-escape-game",
    "section": "Misc",
    "title": "Operation Save Christmas",
    "year": "Years 5 and 6",
    "about": "Christmas market escape game",
    "colour": "rose",
    "icon": "hat"
  },
  {
    "folder": "year5-6-operation-save-christmas-no-audio-escape-game",
    "section": "Misc",
    "title": "Operation Save Christmas, no audio",
    "year": "Years 5 and 6",
    "about": "The same escape game without the listening match",
    "colour": "lemon",
    "icon": "quiet"
  },
  {
    "folder": "operation-Christmas",
    "link": "https://adelinemoston.github.io/operation-Christmas/",
    "section": "Misc",
    "title": "Operation Save Christmas, slideshow version",
    "year": "Years 5 and 6",
    "about": "Christmas escape game with videos and online padlocks",
    "colour": "pink",
    "icon": "hat"
  },
];
