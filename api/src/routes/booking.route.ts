import { Router } from 'express';
import { bookVehicle, getBookings, cancelBookingController } from '../controllers/booking.controller';

const router = Router();

// POST /api/bookings - Create new booking
router.post('/', bookVehicle);

// GET /api/bookings - Get bookings with optional customer filter
router.get('/', getBookings);

// PATCH /api/bookings/:bookingId/cancel - Cancel booking
router.patch('/:bookingId/cancel', cancelBookingController);

export default router;
