export type Pairing = {
  drink: string;
  game: string;
  rules: string;
};

export const PAIRINGS: Pairing[] = [
  {
    drink: 'Pints',
    game: 'Boat Race',
    rules:
      'Split into two teams, lined up. Each person downs their pint in turn — the next person can\'t start until the previous finishes. First team to empty every glass wins. Losing team buys the next round.',
  },
  {
    drink: 'Shots',
    game: 'Ring of Fire',
    rules:
      'Spread cards face-down in a circle around a pint glass. Take turns flipping a card — each number has a rule (Ace = waterfall, King = pour into the centre glass, last King drinks it). Keep going until the deck is gone.',
  },
  {
    drink: 'Cocktails',
    game: 'Higher or Lower',
    rules:
      'Dealer flips a card and guesses if the next card is higher or lower. Guess wrong, take a sip of your cocktail. Pass the deck around the group, raising the stakes each round.',
  },
  {
    drink: 'Wine',
    game: "Never Have I Ever",
    rules:
      'Go round the group taking turns to say something you have never done. Anyone who HAS done it takes a sip. Gets spicier as the night goes on.',
  },
  {
    drink: 'Soft drinks',
    game: 'Pub Quiz Round',
    rules:
      'Whoever is on soft drinks hosts a quick-fire quiz round for the table — losers of each round nominate someone to drink. Great way to stay involved without the booze.',
  },
  {
    drink: 'Mixed',
    game: 'Pub Quiz Round',
    rules:
      'With everyone drinking different things, run a mixed pub quiz round — wrong answers mean a sip of whatever is in your hand. Keeps it fair across different drinks.',
  },
];

export function getPairingFor(drink: string) {
  return PAIRINGS.find((p) => p.drink === drink) ?? PAIRINGS[PAIRINGS.length - 1];
}
