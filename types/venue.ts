export type PriceTier = '£' | '££' | '£££';
export type BudgetTier = 'Low' | 'Medium' | 'High';

export type VenueTag =
  | 'Beer garden'
  | 'Dog friendly'
  | 'Live music'
  | 'Sports TV'
  | 'Cocktails'
  | 'Real ale'
  | 'Food'
  | 'Dancing'
  | 'Craft beer'
  | 'Quiet & chatty';

export type Venue = {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  tags: VenueTag[];
  priceTier: PriceTier;
  budgetTier: BudgetTier;
  placeId: string;
  blurb: string;
};
