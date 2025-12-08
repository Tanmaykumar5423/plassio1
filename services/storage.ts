
export interface InquiryData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  interest: string;
  message: string;
  timestamp: string;
}

export interface BidData {
  id: string;
  itemId: string;
  itemTitle: string;
  amount: number;
  bidderName: string; // Simplified for demo (usually userId)
  timestamp: string;
}

export interface MemberApplication {
  id: string;
  email: string;
  timestamp: string;
  status: 'pending' | 'approved' | 'rejected';
}

const DELAY_MS = 800; // Simulate network latency

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const storageService = {
  // --- Inquiries ---
  async saveInquiry(data: Omit<InquiryData, 'id' | 'timestamp'>): Promise<InquiryData> {
    await delay(DELAY_MS);
    const inquiries = JSON.parse(localStorage.getItem('plassio_inquiries') || '[]');
    
    const newInquiry: InquiryData = {
      ...data,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString()
    };
    
    inquiries.push(newInquiry);
    localStorage.setItem('plassio_inquiries', JSON.stringify(inquiries));
    console.log('[Backend] Inquiry saved:', newInquiry);
    return newInquiry;
  },

  // --- Auctions ---
  async placeBid(data: Omit<BidData, 'id' | 'timestamp'>): Promise<BidData> {
    await delay(DELAY_MS);
    const bids = JSON.parse(localStorage.getItem('plassio_bids') || '[]');
    
    // Simple validation
    if (data.amount <= 0) throw new Error("Bid must be positive");

    const newBid: BidData = {
      ...data,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString()
    };

    bids.push(newBid);
    localStorage.setItem('plassio_bids', JSON.stringify(bids));
    console.log('[Backend] Bid placed:', newBid);
    return newBid;
  },

  async getRecentBids(itemId: string): Promise<BidData[]> {
    // Returns mock data mixed with local storage data
    const storedBids = JSON.parse(localStorage.getItem('plassio_bids') || '[]');
    return storedBids.filter((b: BidData) => b.itemId === itemId);
  },

  // --- Membership ---
  async validateAccessKey(key: string): Promise<boolean> {
    await delay(DELAY_MS);
    // Hardcoded "backend" check for demo
    const validKeys = ['PLASSIO-GOLD', 'MEMBER-2024', 'VIP-ACCESS'];
    return validKeys.includes(key);
  },

  async submitMembershipApplication(email: string): Promise<MemberApplication> {
    await delay(DELAY_MS);
    const apps = JSON.parse(localStorage.getItem('plassio_applications') || '[]');
    
    const newApp: MemberApplication = {
      id: Math.random().toString(36).substring(7),
      email,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };

    apps.push(newApp);
    localStorage.setItem('plassio_applications', JSON.stringify(apps));
    console.log('[Backend] Membership application received:', newApp);
    return newApp;
  }
};
