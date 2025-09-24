import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../app';
import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';
import { addHours } from '../utils/duration';
import { describe, it, beforeAll, afterAll, beforeEach, expect } from '@jest/globals';

let mongod: MongoMemoryServer;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

beforeEach(async () => {
  await Vehicle.deleteMany({});
  await Booking.deleteMany({});
});

describe('Vehicle Availability API', () => {
  it('should return vehicles with sufficient capacity', async () => {
    // Create test vehicles
    const smallVehicle = await Vehicle.create({
      name: 'Small Truck',
      capacityKg: 500,
      tyres: 4
    });
    
    const largeVehicle = await Vehicle.create({
      name: 'Large Truck',
      capacityKg: 2000,
      tyres: 8
    });

    const query = {
      capacityRequired: 1000,
      fromPincode: '560001',
      toPincode: '560002',
      startTime: new Date('2025-12-01T10:00:00Z').toISOString()
    };

    const response = await request(app)
      .get('/api/vehicles/available')
      .query(query)
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.vehicles).toHaveLength(1);
    expect(response.body.data.vehicles[0].name).toBe('Large Truck');
  });

  it('should exclude booked vehicles', async () => {
    const vehicle = await Vehicle.create({
      name: 'Test Vehicle',
      capacityKg: 1500,
      tyres: 6
    });

    const startTime = new Date('2025-12-01T10:00:00Z');
    const endTime = addHours(startTime, 2);

    // Create overlapping booking
    await Booking.create({
      vehicleId: vehicle._id,
      customerId: 'test-customer',
      fromPincode: '560001',
      toPincode: '560003',
      startTime,
      endTime,
      status: 'confirmed'
    });

    const query = {
      capacityRequired: 1000,
      fromPincode: '560001',
      toPincode: '560002',
      startTime: startTime.toISOString()
    };

    const response = await request(app)
      .get('/api/vehicles/available')
      .query(query)
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.vehicles).toHaveLength(0);
  });

  it('should validate required query parameters', async () => {
    const response = await request(app)
      .get('/api/vehicles/available')
      .query({
        capacityRequired: 1000,
        fromPincode: '560001'
        // Missing toPincode and startTime
      })
      .expect(400);

    expect(response.body.success).toBe(false);
  });
});
