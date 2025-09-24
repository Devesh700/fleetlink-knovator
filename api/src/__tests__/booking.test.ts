import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../app';
import Vehicle from '../models/Vehicle';
import Booking from '../models/Booking';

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

describe('Booking API', () => {
  let testVehicle: any;

  beforeEach(async () => {
    testVehicle = await Vehicle.create({
      name: 'Test Vehicle',
      capacityKg: 1500,
      tyres: 6
    });
  });

  describe('POST /api/bookings', () => {
    it('should create booking successfully', async () => {
      const bookingData = {
        vehicleId: testVehicle._id.toString(),
        customerId: 'test-customer',
        fromPincode: '560001',
        toPincode: '560005',
        startTime: '2025-12-01T10:00:00Z'
      };

      const response = await request(app)
        .post('/api/bookings')
        .send(bookingData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.vehicleId).toBe(bookingData.vehicleId);
      expect(response.body.data.customerId).toBe(bookingData.customerId);
      expect(response.body.data.status).toBe('confirmed');
    });

    it('should prevent overlapping bookings', async () => {
      const bookingData = {
        vehicleId: testVehicle._id.toString(),
        customerId: 'customer1',
        fromPincode: '560001',
        toPincode: '560005',
        startTime: '2025-12-01T10:00:00Z'
      };

      // First booking should succeed
      await request(app)
        .post('/api/bookings')
        .send(bookingData)
        .expect(201);

      // Second overlapping booking should fail
      const overlappingBooking = {
        ...bookingData,
        customerId: 'customer2'
      };

      const response = await request(app)
        .post('/api/bookings')
        .send(overlappingBooking)
        .expect(409);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('already booked');
    });

    it('should validate booking data', async () => {
      const invalidBooking = {
        vehicleId: 'invalid-id',
        customerId: '',
        fromPincode: '12345', // Invalid pincode
        toPincode: '560005',
        startTime: 'invalid-date'
      };

      const response = await request(app)
        .post('/api/bookings')
        .send(invalidBooking)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/bookings', () => {
    it('should return bookings with pagination', async () => {
      // Create test bookings
      await Booking.create([
        {
          vehicleId: testVehicle._id,
          customerId: 'customer1',
          fromPincode: '560001',
          toPincode: '560002',
          startTime: new Date('2025-12-01T10:00:00Z'),
          endTime: new Date('2025-12-01T12:00:00Z')
        },
        {
          vehicleId: testVehicle._id,
          customerId: 'customer2',
          fromPincode: '560003',
          toPincode: '560004',
          startTime: new Date('2025-12-02T10:00:00Z'),
          endTime: new Date('2025-12-02T13:00:00Z')
        }
      ]);

      const response = await request(app)
        .get('/api/bookings?page=1&limit=10')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.bookings).toHaveLength(2);
      expect(response.body.data.pagination.total).toBe(2);
    });

    it('should filter by customer ID', async () => {
      await Booking.create([
        {
          vehicleId: testVehicle._id,
          customerId: 'customer1',
          fromPincode: '560001',
          toPincode: '560002',
          startTime: new Date('2025-12-01T10:00:00Z'),
          endTime: new Date('2025-12-01T12:00:00Z')
        },
        {
          vehicleId: testVehicle._id,
          customerId: 'customer2',
          fromPincode: '560003',
          toPincode: '560004',
          startTime: new Date('2025-12-02T10:00:00Z'),
          endTime: new Date('2025-12-02T13:00:00Z')
        }
      ]);

      const response = await request(app)
        .get('/api/bookings?customerId=customer1')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.bookings).toHaveLength(1);
      expect(response.body.data.bookings[0].customerId).toBe('customer1');
    });
  });
});
