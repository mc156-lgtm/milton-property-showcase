/**
 * IDX Broker API Client
 * Documentation: https://middleware.idxbroker.com/docs/api/overview.php
 */

interface IDXConfig {
  apiKey: string;
  baseUrl?: string;
}

interface IDXProperty {
  idxID: string;
  listingID: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  county: string;
  latitude: string;
  longitude: string;
  listPrice: number;
  bedrooms: number;
  totalBaths: number;
  sqFt: number;
  acres: string;
  yearBuilt: number;
  propType: string;
  propStatus: string;
  mlsNum: string;
  photoCount: number;
  image: {
    0: { url: string; caption: string };
    [key: string]: { url: string; caption: string };
  };
  remarksConcat: string;
  virtualTourURL: string;
  matterportURL: string;
  listingAgentID: string;
  coListingAgentID: string;
  daysOnMarket: number;
  featured: boolean;
}

export class IDXBrokerClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(config: IDXConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl || 'https://api.idxbroker.com';
  }

  private async request<T>(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
    data?: any
  ): Promise<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/x-www-form-urlencoded',
      'accesskey': this.apiKey,
      'outputtype': 'json',
    };

    const options: RequestInit = {
      method,
      headers,
    };

    if (data && (method === 'POST' || method === 'PUT')) {
      const params = new URLSearchParams(data);
      options.body = params.toString();
    }

    try {
      const response = await fetch(url, options);
      
      const responseText = await response.text();
      
      if (!response.ok) {
        throw new Error(`IDX Broker API Error (${response.status}): ${responseText}`);
      }

      // IDX Broker returns JSON with text/html content-type, so we parse manually
      try {
        return JSON.parse(responseText);
      } catch (parseError) {
        throw new Error(`Failed to parse IDX Broker response: ${responseText.substring(0, 200)}`);
      }
    } catch (error) {
      console.error('IDX Broker API request failed:', error);
      throw error;
    }
  }

  /**
   * Get list of approved MLS sources
   */
  async getApprovedMLS() {
    return this.request<any>('mls/approvedmls');
  }

  /**
   * Get featured properties
   */
  async getFeaturedProperties() {
    return this.request<IDXProperty[]>('clients/featured');
  }

  /**
   * Get property details by listing ID
   */
  async getPropertyDetails(listingID: string) {
    return this.request<IDXProperty>(`clients/properties/${listingID}`);
  }

  /**
   * Search properties with filters
   */
  async searchProperties(filters: {
    idxID?: string;
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
  }) {
    const queryString = new URLSearchParams(filters as any).toString();
    return this.request<IDXProperty[]>(`clients/search?${queryString}`);
  }

  /**
   * Get all available cities for a given MLS
   */
  async getCities(idxID: string) {
    return this.request<any>(`mls/cities/${idxID}`);
  }

  /**
   * Get property types available
   */
  async getPropertyTypes(idxID: string) {
    return this.request<any>(`mls/propertytypes/${idxID}`);
  }

  /**
   * Get supplemental property data
   */
  async getSupplementalData(listingID: string) {
    return this.request<any>(`clients/supplemental/${listingID}`);
  }

  /**
   * Get sold/pending properties
   */
  async getSoldPendingProperties() {
    return this.request<any>('clients/soldpending');
  }

  /**
   * Get agent roster
   */
  async getAgentRoster() {
    return this.request<any>('clients/agents');
  }
}

/**
 * Get configured IDX Broker client instance
 */
export function getIDXClient(): IDXBrokerClient | null {
  const apiKey = process.env.IDX_BROKER_API_KEY;
  
  if (!apiKey) {
    console.warn('IDX_BROKER_API_KEY not configured');
    return null;
  }

  return new IDXBrokerClient({ apiKey });
}
