import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { createBooking, cancelBooking, getMyBookings } from '../services/booking.service';
import Booking from '../models/Booking';
import { createError } from '../utils/errors';

// Validation schemas
const createBookingSchema = Joi.object({
  vehicleId: Joi.string().required(),
  customerId: Joi.string().min(1).max(50).required(),
  fromPincode: Joi.string().pattern(/^\d{6}$/).required(),
  toPincode: Joi.string().pattern(/^\d{6}$/).required(),
  startTime: Joi.string().isoDate().required()
});

export async function bookVehicle(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { error, value } = createBookingSchema.validate(req.body);
    if (error) {
      throw createError(error.details[0].message, 400);
    }
    
    const booking = await createBooking(value);
    
    res.status(201).json({
      success: true,
      data: booking,
      message: 'Vehicle booked successfully'
    });
  } catch (err) {
    next(err);
  }
}

export async function getBookings(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { customerId, page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    
    const filter = customerId ? { customerId } : {};
    
    const bookings = await Booking.find(filter)
      .populate('vehicleId', 'name capacityKg tyres')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));
    
    const total = await Booking.countDocuments(filter);
    
    res.json({
      success: true,
      data: {
        bookings,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      },
      message: 'Bookings retrieved successfully'
    });
  } catch (err) {
    next(err);
  }
}

export async function cancelBookingController(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { bookingId } = req.params;
    const { customerId } = req.body;
    
    if (!customerId) {
      throw createError('Customer ID is required', 400);
    }
    
    const booking = await cancelBooking(bookingId, customerId);
    
    res.json({
      success: true,
      data: booking,
      message: 'Booking cancelled successfully'
    });
  } catch (err) {
    next(err);
  }
}


export async function getAllBookingsByCustomerId (req:Request, response:Response, next:NextFunction) {
  try {
    const {customerId} = req.query;
    if(!customerId) {
      throw new Error("Invalid Customer Id");
    }
  
    const bookings = await getMyBookings(customerId as string);
    response.json({
      success:true,
      data:bookings,
      message:"User Bookings Fetched Successfully"
    })
  } catch (error) {
    console.error(error);
    next(error);
  }
}