export interface IVehicle {
  _id: string;
  name: string;
  capacityKg: number;
  tyres: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBooking {
  _id: string;
  vehicleId: string;
  customerId: string;
  fromPincode: string;
  toPincode: string;
  startTime: Date;
  endTime: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AvailabilityQuery {
  capacityRequired: number;
  fromPincode: string;
  toPincode: string;
  startTime: string;
}

export interface AvailabilityResponse {
  vehicles: IVehicle[];
  estimatedRideDurationHours: number;
}

export interface BookingRequest {
  vehicleId: string;
  customerId: string;
  fromPincode: string;
  toPincode: string;
  startTime: string;
}
