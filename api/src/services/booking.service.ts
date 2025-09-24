import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';
import { estimateRideDurationHours, addHours } from '../utils/duration';
import { createError } from '../utils/errors';
import type { IBooking } from '../models/Booking';

export interface BookingRequest {
  vehicleId: string;
  customerId: string;
  fromPincode: string;
  toPincode: string;
  startTime: string;
}

export async function createBooking(request: BookingRequest): Promise<IBooking> {
  const { vehicleId, customerId, fromPincode, toPincode, startTime } = request;
  
  // Validate vehicle exists
  const vehicle = await Vehicle.findById(vehicleId);
  if (!vehicle) {
    throw createError('Vehicle not found', 404);
  }
  
  // Calculate booking duration
  const durationHours = estimateRideDurationHours(fromPincode, toPincode);
  const bookingStart = new Date(startTime);
  const bookingEnd = addHours(bookingStart, durationHours);
  
  // Validate start time is in the future
  if (bookingStart <= new Date()) {
    throw createError('Booking start time must be in the future', 400);
  }
  
  // Check for conflicts (double-check at booking time)
  const existingConflict = await Booking.findOne({
    vehicleId,
    status: { $ne: 'cancelled' },
    $and: [
      { startTime: { $lt: bookingEnd } },
      { endTime: { $gt: bookingStart } }
    ]
  });
  
  if (existingConflict) {
    throw createError('Vehicle is already booked for the specified time window', 409);
  }
  
  // Create booking
  const booking = await Booking.create({
    vehicleId,
    customerId,
    fromPincode,
    toPincode,
    startTime: bookingStart,
    endTime: bookingEnd,
    status: 'confirmed'
  });
  
  return booking;
}

export async function cancelBooking(bookingId: string, customerId: string): Promise<IBooking> {
  const booking = await Booking.findOne({ _id: bookingId, customerId });
  
  if (!booking) {
    throw createError('Booking not found', 404);
  }
  
  if (booking.status === 'cancelled') {
    throw createError('Booking is already cancelled', 400);
  }
  
  if (booking.status === 'completed') {
    throw createError('Cannot cancel completed booking', 400);
  }
  
  booking.status = 'cancelled';
  await booking.save();
  
  return booking;
}


export async function getMyBookings (customerId:string) {
  const bookings = await Booking.find({customerId}).populate("vehicleId");
  return bookings;
}