import { CollectionItem, AuctionItem, ProvenanceEvent } from './types';

export const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Spotlight', href: '#spotlight' },
  { label: 'Atelier', href: '#atelier' },
  { label: 'Auctions', href: '#auctions' },
  { label: 'Membership', href: '#membership' },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'c1',
    title: 'The Obsidian Chronograph',
    category: 'Timepieces',
    year: '1968',
    image: 'https://picsum.photos/id/175/800/1000',
    description: 'A rare prototype featuring the legendary caliber 321, never released to the public.',
    limited: '1 of 3'
  },
  {
    id: 'c2',
    title: 'Ming Dynasty Vase',
    category: 'Antiquities',
    year: '1420',
    image: 'https://picsum.photos/id/114/800/1000',
    description: 'Imperial kiln porcelain with intricate blue cobalt dragon motifs.',
    price: 'Request Price'
  },
  {
    id: 'c3',
    title: 'Eames Lounge (First Run)',
    category: 'Design',
    year: '1956',
    image: 'https://picsum.photos/id/1078/800/1000',
    description: 'Rosewood veneer with original glove leather, sourced from the Miller estate.',
  },
  {
    id: 'c4',
    title: 'Visionnaire Necklace',
    category: 'High Jewelry',
    year: '2023',
    image: 'https://picsum.photos/id/26/800/1000',
    description: 'Bespoke commission featuring a 12-carat ethically sourced emerald.',
    limited: 'Unique Piece'
  }
];

export const SPOTLIGHT_ITEM = {
  title: 'Aston Martin DB5 "Goldfinger" Specification',
  maker: 'Aston Martin Lagonda',
  year: '1964',
  description: 'An immaculate restoration of the cinema legend. Silver Birch exterior, full Connolly leather interior, and a documented history of ownership by British royalty.',
  note: 'This vehicle transcends mechanical function to become a sculptural icon of mid-century British elegance. The engine note alone is a symphony of engineering.',
  image: 'https://picsum.photos/id/111/1600/900'
};

export const PROVENANCE_DATA: ProvenanceEvent[] = [
  { year: '1964', title: 'Manufactured', description: 'Newport Pagnell Factory, UK.', type: 'creation' },
  { year: '1965', title: 'First Registration', description: 'Registered to Lord H. Balfour, London.', type: 'transfer' },
  { year: '1988', title: 'Concours d\'Elegance', description: 'Winner, Best in Class, Pebble Beach.', type: 'exhibition' },
  { year: '2012', title: 'Restoration', description: 'Full nut-and-bolt restoration by Aston Martin Works.', type: 'authentication' },
  { year: '2024', title: 'Plassio Acquisition', description: 'Entered the Plassio Vault via private treaty.', type: 'transfer' },
];

export const AUCTION_ITEM: AuctionItem = {
  id: 'a1',
  title: 'Leica M3 "Olive Bundeseigentum"',
  maker: 'Leitz Wetzlar',
  currentBid: 34500,
  currency: 'USD',
  endsAt: new Date(Date.now() + 1000 * 60 * 60 * 4), // 4 hours from now
  image: 'https://picsum.photos/id/250/1200/800',
  bids: 18
};