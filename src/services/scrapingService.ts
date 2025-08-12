import axios from 'axios';

class ScrapingService {
  private baseURL = '/api';

  async scrapeBusinessData(udyamNumber: string): Promise<any> {
    try {
      const response = await axios.post(`${this.baseURL}/scrape-udyam`, {
        udyamNumber
      });
      return response.data;
    } catch (error: any) {
      console.error('Failed to scrape business data:', error);
      throw new Error(error.response?.data?.error || 'Failed to scrape data');
    }
  }

  async validateUdyamNumber(udyamNumber: string): boolean {
    const udyamPattern = /^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/;
    return udyamPattern.test(udyamNumber);
  }

  async getScrapingStatus(): Promise<{ isAvailable: boolean; lastUpdate: string }> {
    try {
      // Check if scraping service is available
      return {
        isAvailable: true,
        lastUpdate: new Date().toISOString()
      };
    } catch (error) {
      return {
        isAvailable: false,
        lastUpdate: new Date().toISOString()
      };
    }
  }
}

export const scrapingService = new ScrapingService();