/// <reference types="jest" />

import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../app';
import Vehicle from '../models/Vehicle';
import { describe, it, beforeAll, afterAll, beforeEach, expect } from '@jest/globals';

let mongod: MongoMemoryServer;

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

beforeEach(async () => {
  await Vehicle.deleteMany({});
});

describe('Vehicle API', () => {
  describe('POST /api/vehicles', () => {
    it('should create a vehicle successfully', async () => {
      const vehicleData = {
        name: 'Tata Ace',
        capacityKg: 1000,
        tyres: 4
      };

      const response = await request(app)
        .post('/api/vehicles')
        .send(vehicleData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(vehicleData.name);
      expect(response.body.data.capacityKg).toBe(vehicleData.capacityKg);
      expect(response.body.data.tyres).toBe(vehicleData.tyres);
    });

    it('should return 400 for invalid data', async () => {
      const invalidData = {
        name: '',
        capacityKg: -100,
        tyres: 1
      };

      const response = await request(app)
        .post('/api/vehicles')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/vehicles', () => {
    it('should return empty list when no vehicles exist', async () => {
      const response = await request(app)
        .get('/api/vehicles')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.vehicles).toHaveLength(0);
    });

    it('should return vehicles with pagination', async () => {
      // Create test vehicles
      await Vehicle.create([
        { name: 'Vehicle 1', capacityKg: 1000, tyres: 4 },
        { name: 'Vehicle 2', capacityKg: 2000, tyres: 6 }
      ]);

      const response = await request(app)
        .get('/api/vehicles?page=1&limit=10')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.vehicles).toHaveLength(2);
      expect(response.body.data.pagination.total).toBe(2);
    });
  });
});
