import type { Localized } from './types.ts';

export interface Pair {
  a: [label: string, glyph: string];
  b: [label: string, glyph: string];
  /** Demo share of players picking A, only used to animate the phone. */
  p: number;
}

interface Topic {
  glyph: string;
  label: string;
}

interface Step {
  title: string;
  text: string;
}

interface Home {
  documentTitle: string;
  description: string;
  menu: string;
  playSmall: string;
  playBig: string;
  soon: string;
  h1Line1: string;
  h1Pre: string;
  h1A: string;
  h1Em: string;
  h1B: string;
  lede: string;
  meta: string[];
  phoneHint: string;
  phoneAll: string;
  phoneQuestion: string;
  phoneWith: (pct: number) => string;
  phoneOdd: (pct: number) => string;
  phoneTabs: string[];
  doneTitle: string;
  doneSoon: string;
  doneGet: string;
  doneMore: string;
  tickerPause: string;
  tickerPlay: string;
  then: string;
  and: string;
  pairs: Pair[];
  howTitle: string;
  howLead: string;
  steps: Step[];
  featTitle: string;
  topicsTitle: string;
  topicsText: string;
  topics: Topic[];
  friendsTitle: string;
  friendsText: string;
  badgesTitle: string;
  badgesText: string;
  groupsTitle: string;
  groupsText: string;
  groupCode: string;
  finalTitle: string;
  finalEm: string;
  finalText: string;
  footTagline: string;
  footApp: string;
  footLegal: string;
  footContact: string;
  copy: string;
  copied: string;
  trademark: string;
}

const pairsEn: Pair[] = [
  { a: ['Pizza', '🍕'], b: ['Burger', '🍔'], p: 58 },
  { a: ['Beach', '🏖️'], b: ['Mountains', '🏔️'], p: 49 },
  { a: ['Cinema', '🎬'], b: ['Streaming', '📺'], p: 31 },
  { a: ['Fly', '🕊️'], b: ['Invisible', '👻'], p: 64 },
  { a: ['Cats', '🐱'], b: ['Dogs', '🐶'], p: 42 },
  { a: ['iOS', '🍎'], b: ['Android', '🤖'], p: 36 },
  { a: ['Star Wars', '🚀'], b: ['Star Trek', '🖖'], p: 68 },
  { a: ['Football', '⚽'], b: ['Basketball', '🏀'], p: 55 },
];

const pairsFr: Pair[] = [
  { a: ['Pizza', '🍕'], b: ['Burger', '🍔'], p: 58 },
  { a: ['Plage', '🏖️'], b: ['Montagne', '🏔️'], p: 49 },
  { a: ['Cinéma', '🎬'], b: ['Streaming', '📺'], p: 31 },
  { a: ['Voler', '🕊️'], b: ['Invisible', '👻'], p: 64 },
  { a: ['Chats', '🐱'], b: ['Chiens', '🐶'], p: 42 },
  { a: ['iOS', '🍎'], b: ['Android', '🤖'], p: 36 },
  { a: ['Star Wars', '🚀'], b: ['Star Trek', '🖖'], p: 68 },
  { a: ['Football', '⚽'], b: ['Basket', '🏀'], p: 55 },
];

export const home: Localized<Home> = {
  en: {
    documentTitle: 'Would You — The “would you rather” game',
    description:
      'Pick a side, see how everyone voted, play in groups and collect badges. Would You is free on Android.',
    menu: 'Menu',
    playSmall: 'Get it on',
    playBig: 'Google Play',
    soon: 'Coming soon to',
    h1Line1: 'Two choices.',
    h1Pre: 'One',
    h1A: 'swipe',
    h1Em: 'Zero',
    h1B: 'regrets',
    lede: 'Pick a side, see how everyone voted, and settle the debate in your group.',
    meta: ['Free on Android', 'Just a nickname, no email'],
    phoneHint: 'Swipe the card or tap a side',
    phoneAll: 'All themes',
    phoneQuestion: 'Would you rather…',
    phoneWith: (pct) => `You’re with the ${pct}% 🎉`,
    phoneOdd: (pct) => `Odd one out! Only ${pct}% agree 🦄`,
    phoneTabs: ['Play', 'Groups', 'Friends', 'Profile'],
    doneTitle: 'Three picks in.',
    doneSoon: 'The app is coming soon to Google Play.',
    doneGet: 'Get the app',
    doneMore: 'Keep playing',
    tickerPause: 'Pause the scrolling questions',
    tickerPlay: 'Resume the scrolling questions',
    then: 'then',
    and: 'and',
    pairs: pairsEn,
    howTitle: 'Ten seconds to play. Endless arguments.',
    howLead: 'No sign-up form, no tutorial. Choose a nickname and an avatar, then pick a side.',
    steps: [
      {
        title: 'Swipe your pick',
        text: 'Left or right. Beach or mountains. Trust your gut, no overthinking allowed.',
      },
      {
        title: 'See the split',
        text: 'Instantly see how everyone else voted. Are you with the crowd or the odd one out?',
      },
    ],
    featTitle: 'Small game. Big opinions.',
    topicsTitle: 'Seven themes, one tap each',
    topicsText: 'Stick to what you love, or play them all and let chaos decide.',
    topics: [
      { glyph: '🦸', label: 'Superpowers' },
      { glyph: '🍕', label: 'Food' },
      { glyph: '🐶', label: 'Pets' },
      { glyph: '✈️', label: 'Travel' },
      { glyph: '🎬', label: 'Movies' },
      { glyph: '💻', label: 'Technology' },
      { glyph: '⚽', label: 'Sports' },
    ],
    friendsTitle: 'Your friends',
    friendsText:
      'Search a friend by nickname, send a request, and see their XP in your friends list.',
    badgesTitle: 'XP and badges',
    badgesText: 'Every answer is worth 10 XP, and nine badges add bonus XP on top.',
    groupsTitle: 'Play in groups',
    groupsText: 'Create a group, share the invite code or QR, and settle the debate together.',
    groupCode: 'Invite code',
    finalTitle: 'So…',
    finalEm: 'would you?',
    finalText:
      'The next question is waiting. It takes ten seconds, and you’ll have an opinion either way.',
    footTagline: 'Two choices. One swipe. Zero regrets.',
    footApp: 'App',
    footLegal: 'Legal',
    footContact: 'Contact',
    copy: 'Copy',
    copied: 'Copied ✓',
    trademark: 'Google Play and the Google Play logo are trademarks of Google LLC.',
  },
  fr: {
    documentTitle: 'Would You — Le jeu du « tu préfères ? »',
    description:
      'Choisissez un camp, voyez comment tout le monde a voté, jouez en groupe et collectionnez des badges. Would You est gratuit sur Android.',
    menu: 'Menu',
    playSmall: 'Disponible sur',
    playBig: 'Google Play',
    soon: 'Bientôt sur',
    h1Line1: 'Deux choix.',
    h1Pre: 'Un',
    h1A: 'swipe',
    h1Em: 'Zéro',
    h1B: 'regret',
    lede: 'Choisissez un camp, voyez comment tout le monde a voté et tranchez le débat en groupe.',
    meta: ['Gratuit sur Android', 'Un pseudo, pas d’e-mail'],
    phoneHint: 'Glissez la carte ou touchez un côté',
    phoneAll: 'Tous les thèmes',
    phoneQuestion: 'Tu préfères…',
    phoneWith: (pct) => `Vous êtes avec les ${pct} % 🎉`,
    phoneOdd: (pct) => `Seul contre tous ! Seulement ${pct} % sont d’accord 🦄`,
    phoneTabs: ['Jouer', 'Groupes', 'Amis', 'Profil'],
    doneTitle: 'Trois choix faits.',
    doneSoon: 'L’application arrive bientôt sur Google Play.',
    doneGet: 'Obtenir l’app',
    doneMore: 'Continuer à jouer',
    tickerPause: 'Mettre en pause le défilement des questions',
    tickerPlay: 'Reprendre le défilement des questions',
    then: 'puis',
    and: 'et',
    pairs: pairsFr,
    howTitle: 'Dix secondes pour jouer. Des débats sans fin.',
    howLead: 'Pas de formulaire, pas de tutoriel. Choisissez un pseudo et un avatar, puis un camp.',
    steps: [
      {
        title: 'Swipez votre choix',
        text: 'À gauche ou à droite. Plage ou montagne. Fiez-vous à votre instinct, ne réfléchissez pas trop.',
      },
      {
        title: 'Voyez la répartition',
        text: 'Découvrez aussitôt comment les autres ont voté. Êtes-vous avec la foule ou tout seul ?',
      },
    ],
    featTitle: 'Petit jeu. Grandes opinions.',
    topicsTitle: 'Sept thèmes, un tap chacun',
    topicsText: 'Restez sur ce que vous aimez, ou jouez-les tous et laissez le hasard décider.',
    topics: [
      { glyph: '🦸', label: 'Super-pouvoirs' },
      { glyph: '🍕', label: 'Cuisine' },
      { glyph: '🐶', label: 'Animaux' },
      { glyph: '✈️', label: 'Voyage' },
      { glyph: '🎬', label: 'Cinéma' },
      { glyph: '💻', label: 'Technologie' },
      { glyph: '⚽', label: 'Sport' },
    ],
    friendsTitle: 'Vos amis',
    friendsText:
      'Cherchez un ami par pseudo, envoyez une demande et voyez son XP dans votre liste d’amis.',
    badgesTitle: 'XP et badges',
    badgesText: 'Chaque réponse rapporte 10 XP, et neuf badges ajoutent de l’XP en bonus.',
    groupsTitle: 'Jouez en groupe',
    groupsText:
      'Créez un groupe, partagez le code d’invitation ou le QR, et tranchez le débat ensemble.',
    groupCode: 'Code d’invitation',
    finalTitle: 'Alors…',
    finalEm: 'tu préfères ?',
    finalText:
      'La prochaine question vous attend. Dix secondes, et vous aurez un avis dans tous les cas.',
    footTagline: 'Deux choix. Un swipe. Zéro regret.',
    footApp: 'App',
    footLegal: 'Mentions légales',
    footContact: 'Contact',
    copy: 'Copier',
    copied: 'Copié ✓',
    trademark: 'Google Play et le logo Google Play sont des marques de Google LLC.',
  },
};
