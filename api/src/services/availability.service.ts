import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';
import { estimateRideDurationHours, addHours } from '../utils/duration';
import type { IVehicle } from '../models/Vehicle';

export interface AvailabilityQuery {
  capacityRequired: number;
  fromPincode: string;
  toPincode: string;
  startTime: string;
}

export interface AvailabilityResult {
  vehicles: IVehicle[];
  estimatedRideDurationHours: number;
}

export async function findAvailableVehicles(query: AvailabilityQuery): Promise<AvailabilityResult> {
  const { capacityRequired, fromPincode, toPincode, startTime } = query;
  
  // Calculate estimated duration
  const durationHours = estimateRideDurationHours(fromPincode, toPincode);
  const requestStart = new Date(startTime);
  const requestEnd = addHours(requestStart, durationHours);
  
  // Step 1: Find vehicles with sufficient capacity
  const candidateVehicles = await Vehicle.find({ 
    capacityKg: { $gte: capacityRequired } 
  }).lean();
  
  if (candidateVehicles.length === 0) {
    return { 
      vehicles: [], 
      estimatedRideDurationHours: durationHours 
    };
  }
  
  const candidateIds = candidateVehicles.map(v => v._id);
  
  // Step 2: Find conflicting bookings
  // Two intervals overlap if: (start1 < end2) && (end1 > start2)
  const conflictingBookings = await Booking.find({
    vehicleId: { $in: candidateIds },
    status: { $ne: 'cancelled' },
    $and: [
      { startTime: { $lt: requestEnd } },
      { endTime: { $gt: requestStart } }
    ]
  }).select('vehicleId');
  
  const conflictedVehicleIds = new Set(
    conflictingBookings.map(booking => String(booking.vehicleId))
  );
  
  // Step 3: Filter out conflicted vehicles
  const availableVehicles = candidateVehicles.filter(
    vehicle => !conflictedVehicleIds.has(String(vehicle._id))
  );
  
  return {
    vehicles: availableVehicles,
    estimatedRideDurationHours: durationHours
  };
}
