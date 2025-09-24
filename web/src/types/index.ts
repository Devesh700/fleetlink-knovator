export interface Vehicle {
  _id: string;
  name: string;
  capacityKg: number;
  tyres: number;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  _id: string;
  vehicleId: string | Vehicle;
  customerId: string;
  fromPincode: string;
  toPincode: string;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface AvailabilityQuery {
  capacityRequired: number;
  fromPincode: string;
  toPincode: string;
  startTime: string;
}

export interface AvailabilityResponse {
  vehicles: Vehicle[];
  estimatedRideDurationHours: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message: string;
}

export interface BookingFormData {
  vehicleId: string;
  customerId: string;
  fromPincode: string;
  toPincode: string;
  startTime: string;
}

export interface VehicleFormData {
  name: string;
  capacityKg: number;
  tyres: number;
}

export interface SearchFormData extends AvailabilityQuery {}
