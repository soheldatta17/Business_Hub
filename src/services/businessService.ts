import axios from 'axios';
import { Business, BusinessFormData } from '../types/Business';

class BusinessService {
  private baseURL = '/api';

  async getAllBusinesses(): Promise<Business[]> {
    try {
      const response = await axios.get(`${this.baseURL}/businesses`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch businesses:', error);
      throw error;
    }
  }

  async createBusiness(businessData: BusinessFormData): Promise<Business> {
    try {
      const response = await axios.post(`${this.baseURL}/businesses`, businessData);
      return response.data;
    } catch (error) {
      console.error('Failed to create business:', error);
      throw error;
    }
  }

  async updateBusiness(id: string, businessData: Partial<Business>): Promise<Business> {
    try {
      const response = await axios.put(`${this.baseURL}/businesses/${id}`, businessData);
      return response.data;
    } catch (error) {
      console.error('Failed to update business:', error);
      throw error;
    }
  }

  async deleteBusiness(id: string): Promise<void> {
    try {
      await axios.delete(`${this.baseURL}/businesses/${id}`);
    } catch (error) {
      console.error('Failed to delete business:', error);
      throw error;
    }
  }

  async getBusinessById(id: string): Promise<Business> {
    try {
      const response = await axios.get(`${this.baseURL}/businesses/${id}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch business:', error);
      throw error;
    }
  }
}

export const businessService = new BusinessService();