import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import { businessService } from '../services/businessService';
import { Business } from '../types/Business';

// Mock axios
vi.mock('axios');
const mockedAxios = vi.mocked(axios);

describe('BusinessService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getAllBusinesses', () => {
    it('should fetch all businesses successfully', async () => {
      const mockBusinesses: Business[] = [
        {
          id: '1',
          name: 'Test Business',
          ownerName: 'John Doe',
          email: 'john@example.com',
          phone: '1234567890',
          address: '123 Main St',
          city: 'Test City',
          state: 'Test State',
          pincode: '123456',
          businessType: 'service',
          category: 'IT Services',
          status: 'verified',
          createdAt: '2023-01-01T00:00:00Z',
          updatedAt: '2023-01-01T00:00:00Z'
        }
      ];

      mockedAxios.get.mockResolvedValue({ data: mockBusinesses });

      const result = await businessService.getAllBusinesses();

      expect(mockedAxios.get).toHaveBeenCalledWith('/api/businesses');
      expect(result).toEqual(mockBusinesses);
    });

    it('should handle API errors', async () => {
      const errorMessage = 'Network error';
      mockedAxios.get.mockRejectedValue(new Error(errorMessage));

      await expect(businessService.getAllBusinesses()).rejects.toThrow(errorMessage);
    });
  });

  describe('createBusiness', () => {
    it('should create a new business successfully', async () => {
      const businessData = {
        name: 'New Business',
        ownerName: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        address: '123 Main St',
        city: 'Test City',
        state: 'Test State',
        pincode: '123456',
        businessType: 'service' as const,
        category: 'IT Services',
        status: 'pending' as const
      };

      const createdBusiness: Business = {
        id: '1',
        ...businessData,
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z'
      };

      mockedAxios.post.mockResolvedValue({ data: createdBusiness });

      const result = await businessService.createBusiness(businessData);

      expect(mockedAxios.post).toHaveBeenCalledWith('/api/businesses', businessData);
      expect(result).toEqual(createdBusiness);
    });
  });

  describe('updateBusiness', () => {
    it('should update a business successfully', async () => {
      const businessId = '1';
      const updateData = { status: 'verified' as const };
      const updatedBusiness: Business = {
        id: businessId,
        name: 'Test Business',
        ownerName: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        address: '123 Main St',
        city: 'Test City',
        state: 'Test State',
        pincode: '123456',
        businessType: 'service',
        category: 'IT Services',
        status: 'verified',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z'
      };

      mockedAxios.put.mockResolvedValue({ data: updatedBusiness });

      const result = await businessService.updateBusiness(businessId, updateData);

      expect(mockedAxios.put).toHaveBeenCalledWith(`/api/businesses/${businessId}`, updateData);
      expect(result).toEqual(updatedBusiness);
    });
  });

  describe('deleteBusiness', () => {
    it('should delete a business successfully', async () => {
      const businessId = '1';
      mockedAxios.delete.mockResolvedValue({});

      await businessService.deleteBusiness(businessId);

      expect(mockedAxios.delete).toHaveBeenCalledWith(`/api/businesses/${businessId}`);
    });
  });

  describe('getBusinessById', () => {
    it('should fetch a business by ID successfully', async () => {
      const businessId = '1';
      const business: Business = {
        id: businessId,
        name: 'Test Business',
        ownerName: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        address: '123 Main St',
        city: 'Test City',
        state: 'Test State',
        pincode: '123456',
        businessType: 'service',
        category: 'IT Services',
        status: 'verified',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z'
      };

      mockedAxios.get.mockResolvedValue({ data: business });

      const result = await businessService.getBusinessById(businessId);

      expect(mockedAxios.get).toHaveBeenCalledWith(`/api/businesses/${businessId}`);
      expect(result).toEqual(business);
    });
  });
});