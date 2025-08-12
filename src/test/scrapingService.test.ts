import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import { scrapingService } from '../services/scrapingService';

// Mock axios
vi.mock('axios');
const mockedAxios = vi.mocked(axios);

describe('ScrapingService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('scrapeBusinessData', () => {
    it('should scrape business data successfully', async () => {
      const udyamNumber = 'UDYAM-XX-00-1234567';
      const mockScrapedData = {
        success: true,
        data: {
          udyamNumber,
          status: 'Active',
          registrationDate: '2023-01-01',
          validity: 'Permanent',
          principalActivity: 'IT Services'
        }
      };

      mockedAxios.post.mockResolvedValue({ data: mockScrapedData });

      const result = await scrapingService.scrapeBusinessData(udyamNumber);

      expect(mockedAxios.post).toHaveBeenCalledWith('/api/scrape-udyam', {
        udyamNumber
      });
      expect(result).toEqual(mockScrapedData);
    });

    it('should handle scraping errors', async () => {
      const udyamNumber = 'UDYAM-XX-00-1234567';
      const errorMessage = 'Failed to scrape data';
      
      mockedAxios.post.mockRejectedValue({
        response: { data: { error: errorMessage } }
      });

      await expect(scrapingService.scrapeBusinessData(udyamNumber)).rejects.toThrow(errorMessage);
    });
  });

  describe('validateUdyamNumber', () => {
    it('should validate correct Udyam number format', async () => {
      const validUdyamNumber = 'UDYAM-XX-00-1234567';
      const result = await scrapingService.validateUdyamNumber(validUdyamNumber);
      expect(result).toBe(true);
    });

    it('should reject incorrect Udyam number format', async () => {
      const invalidUdyamNumber = 'INVALID-123';
      const result = await scrapingService.validateUdyamNumber(invalidUdyamNumber);
      expect(result).toBe(false);
    });

    it('should reject empty Udyam number', async () => {
      const result = await scrapingService.validateUdyamNumber('');
      expect(result).toBe(false);
    });
  });

  describe('getScrapingStatus', () => {
    it('should return scraping service status', async () => {
      const result = await scrapingService.getScrapingStatus();
      
      expect(result).toHaveProperty('isAvailable');
      expect(result).toHaveProperty('lastUpdate');
      expect(typeof result.isAvailable).toBe('boolean');
      expect(typeof result.lastUpdate).toBe('string');
    });
  });
});