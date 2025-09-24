import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import Vehicle from '../models/Vehicle';
import { findAvailableVehicles } from '../services/availability.service';
import { createError } from '../utils/errors';

// Validation schemas
const addVehicleSchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  capacityKg: Joi.number().min(0).max(50000).required(),
  tyres: Joi.number().integer().min(2).max(18).required()
});

const availabilityQuerySchema = Joi.object({
  capacityRequired: Joi.number().min(0).required(),
  fromPincode: Joi.string().pattern(/^\d{6}$/).required(),
  toPincode: Joi.string().pattern(/^\d{6}$/).required(),
  startTime: Joi.string().isoDate().required()
});

export async function addVehicle(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { error, value } = addVehicleSchema.validate(req.body);
    if (error) {
      throw createError(error.details[0].message, 400);
    }
    
    const vehicle = await Vehicle.create(value);
    
    res.status(201).json({
      success: true,
      data: vehicle,
      message: 'Vehicle added successfully'
    });
  } catch (err) {
    next(err);
  }
}

export async function getAvailableVehicles(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { error, value } = availabilityQuerySchema.validate(req.query);
    if (error) {
      throw createError(error.details[0].message, 400);
    }
    
    const result = await findAvailableVehicles(value);
    
    res.json({
      success: true,
      data: result,
      message: 'Available vehicles retrieved successfully'
    });
  } catch (err) {
    next(err);
  }
}

export async function getAllVehicles(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;
    
    const vehicles = await Vehicle.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Vehicle.countDocuments();
    
    res.json({
      success: true,
      data: {
        vehicles,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      },
      message: 'Vehicles retrieved successfully'
    });
  } catch (err) {
    next(err);
  }
}
