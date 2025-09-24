import axios, { AxiosResponse } from 'axios';
import type { 
  Vehicle, 
  Booking, 
  AvailabilityQuery, 
  AvailabilityResponse, 
  BookingFormData, 
  VehicleFormData, 
  ApiResponse 
} from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:8080',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const VehicleAPI = {
  create: async (payload: VehicleFormData): Promise<Vehicle> => {
    const response: AxiosResponse<ApiResponse<Vehicle>> = await api.post('/api/vehicles', payload);
    return response.data.data;
  },
  
  getAll: async (page = 1, limit = 10): Promise<{ vehicles: Vehicle[]; pagination: any }> => {
    const response: AxiosResponse<ApiResponse<{ vehicles: Vehicle[]; pagination: any }>> = 
      await api.get(`/api/vehicles?page=${page}&limit=${limit}`);
    return response.data.data;
  },
  
  getAvailable: async (params: AvailabilityQuery): Promise<AvailabilityResponse> => {
    const response: AxiosResponse<ApiResponse<AvailabilityResponse>> = 
      await api.get('/api/vehicles/available', { params });
    return response.data.data;
  }
};

export const BookingAPI = {
  create: async (payload: BookingFormData): Promise<Booking> => {
    const response: AxiosResponse<ApiResponse<Booking>> = await api.post('/api/bookings', payload);
    return response.data.data;
  },
  
  getAll: async (customerId?: string, page = 1, limit = 10): Promise<{ bookings: Booking[]; pagination: any }> => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
    if (customerId) params.append('customerId', customerId);
    
    const response: AxiosResponse<ApiResponse<{ bookings: Booking[]; pagination: any }>> = 
      await api.get(`/api/bookings?${params}`);
    return response.data.data;
  },

  listByCustomerId: async (customerId?: string, page = 1, limit = 10): Promise<{ bookings: Booking[]; pagination: any }> => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
    if (customerId) params.append('customerId', customerId);
    
    const response: AxiosResponse<ApiResponse<{ bookings: Booking[]; pagination: any }>> = 
      await api.get(`/api/bookings?${params}`);
    return response.data.data;
  },
  
  cancel: async (bookingId: string, customerId: string): Promise<Booking> => {
    const response: AxiosResponse<ApiResponse<Booking>> = 
      await api.patch(`/api/bookings/${bookingId}/cancel`, { customerId });
    return response.data.data;
  }


};

export default api;
