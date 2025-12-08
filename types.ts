export interface CollectionItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
  price?: string;
  limited?: string;
  maker?: string; // Added for detail view consistency
  note?: string;  // Added for detail view
}

export interface AuctionItem {
  id: string;
  title: string;
  maker: string;
  currentBid: number;
  currency: string;
  endsAt: Date;
  image: string;
  bids: number;
}

export interface ProvenanceEvent {
  year: string;
  title: string;
  description: string;
  type: 'creation' | 'transfer' | 'exhibition' | 'authentication';
}

export enum MembershipTier {
  PATRON = 'Patron',
  FOUNDER = 'Founder',
  LEGACY = 'Legacy',
}

export type ViewState = 
  | 'HOME' 
  | 'PRODUCT' 
  | 'BOOKING' 
  | 'MEMBERSHIP' 
  | 'AUCTIONS_PAGE' 
  | 'PRIVATE_TREATY' 
  | 'VALUATION' 
  | 'VAULT' 
  | 'PRIVACY' 
  | 'TERMS' 
  | 'SITEMAP';

export interface NavigationProps {
  onNavigate: (view: ViewState, sectionId?: string) => void;
}