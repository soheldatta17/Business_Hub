export interface Business {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  businessType: 'manufacturing' | 'service' | 'trading';
  category: string;
  udyamNumber?: string;
  gstNumber?: string;
  status: 'pending' | 'verified' | 'rejected';
  createdAt: string;
  updatedAt: string;
  scrapedData?: {
    lastUpdated: string;
    registrationStatus: string;
    additionalInfo: any;
  };
}

export interface BusinessFormData extends Omit<Business, 'id' | 'createdAt' | 'updatedAt'> {}