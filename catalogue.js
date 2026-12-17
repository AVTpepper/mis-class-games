// Add a published activity here to give it a card on the homepage.
// Keep destinations and illustrations relative so the site also works offline.
const activities = [
  {
    id: 'midnight-museum',
    title: 'The Midnight Museum',
    description: 'Six mysterious rooms. One ghost to rescue. Follow the clues and use maths, evidence and poetry to bring Pip home.',
    href: 'games/midnight-museum/index.html',
    illustration: {
      src: 'assets/midnight-museum.svg?v=playground-1',
      alt: 'Pip the friendly ghost in a golden frame inside a moonlit museum',
    },
    type: 'Halloween adventure',
    caption: 'A mystery behind every door',
    subjects: ['Maths', 'Language', 'Inquiry'],
    duration: '20 minutes',
    format: 'Team activity',
  },
  {
    id: 'winter-market',
    title: 'The Winter Market Rescue',
    description: 'A snowstorm has stranded the market’s supplies. Solve five stations and take on arcade games to reopen the market.',
    href: 'games/winter-market/index.html',
    illustration: {
      src: 'games/winter-market/art/sled.webp',
      alt: 'A cartoon fox races through snow on a sled loaded with market supplies',
    },
    type: 'Winter adventure',
    caption: 'Five stations to save the market',
    subjects: ['Maths', 'Trade', 'Inquiry'],
    duration: '45–55 minutes',
    format: 'Team activity',
  },
];
