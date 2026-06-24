export type ForfeitOption = {
  title: string;
  description: string;
};

export const FORFEITS: ForfeitOption[] = [
  {
    title: 'Down it',
    description: 'Finish a comfortable amount of your drink, or swap this for water if you need a pass.',
  },
  {
    title: 'Buy a round',
    description: 'Pick up the next sensible round for the table. Soft drinks and water count.',
  },
  {
    title: 'Swap drinks',
    description: 'Trade drinks with a willing player for one sip, or swap snacks instead.',
  },
  {
    title: 'Pick someone to drink',
    description: 'Choose one player to take a measured sip.',
  },
  {
    title: 'Mini waterfall',
    description: 'Everyone takes one sip in order around the table, starting with the spinner.',
  },
  {
    title: 'Accent only',
    description: 'Speak in an accent until your next turn. Break character and take one sip.',
  },
  {
    title: 'Texts read aloud',
    description: 'Read the last harmless text you sent, or take one sip to pass.',
  },
  {
    title: 'Dance break',
    description: 'Do a ten-second dance before the next spin.',
  },
  {
    title: 'Truth or drink',
    description: 'Answer one group question honestly, or take one sip.',
  },
  {
    title: 'Sheffield accent toast',
    description: 'Give the group a short toast in your best Sheffield accent.',
  },
  {
    title: 'Hydration tax',
    description: 'Drink some water before anyone else spins.',
  },
  {
    title: 'Snack run',
    description: 'Fetch or nominate a snack for the table before the next round.',
  },
  {
    title: 'Compliment round',
    description: 'Give every player a quick sincere compliment.',
  },
  {
    title: 'Rule maker',
    description: 'Create one light table rule that lasts until the next spin.',
  },
  {
    title: 'Wrong-hand sip',
    description: 'Hold your drink in your non-dominant hand until your next turn. Slip up and take one sip.',
  },
  {
    title: 'Phone face down',
    description: 'Put your phone face down until the next spin. Checking it costs one sip.',
  },
];
