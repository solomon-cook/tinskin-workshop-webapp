export type NightPreferences = {
  budget: 'Low' | 'Medium' | 'High';
  numVenues: '2' | '3' | '4' | '5+';
  timeframe: '2hrs' | '3hrs' | '4hrs' | 'All night';
  food: 'Yes' | 'No' | 'Maybe';
  liveMusic: 'Yes' | 'No' | "Doesn't matter";
  dancing: 'Yes' | 'No' | "Doesn't matter";
  drinkingGames: 'Yes' | 'No' | 'Maybe';
  vibe: 'Calm & chatty' | 'Mixed' | 'Full send';
  maxWalk: '5' | '10' | '15' | 'Any';
};

export const DEFAULT_PREFERENCES: NightPreferences = {
  budget: 'Medium',
  numVenues: '4',
  timeframe: '3hrs',
  food: 'Maybe',
  liveMusic: "Doesn't matter",
  dancing: "Doesn't matter",
  drinkingGames: 'Maybe',
  vibe: 'Mixed',
  maxWalk: '10',
};
