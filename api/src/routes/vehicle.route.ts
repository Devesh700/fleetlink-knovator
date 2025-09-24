import { Router } from 'express';
import { addVehicle, getAvailableVehicles, getAllVehicles } from '../controllers/vehicle.controller';

const router = Router();

// POST /api/vehicles - Add new vehicle
router.post('/', addVehicle);

// GET /api/vehicles - Get all vehicles with pagination
router.get('/', getAllVehicles);

// GET /api/vehicles/available - Check vehicle availability
router.get('/available', getAvailableVehicles);

export default router;
