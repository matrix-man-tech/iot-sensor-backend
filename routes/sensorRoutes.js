const express = require('express');
const router = express.Router();
const sensorController = require('../controllers/sensorController');

/**
 * @swagger
 * /api/sensor/ingest:
 *   post:
 *     summary: Ingest sensor data
 *     tags: [Sensor]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SensorData'
 *     responses:
 *       201:
 *         description: Reading saved successfully
 *       400:
 *         description: Missing deviceId or temperature
 *       500:
 *         description: Server error
 */
router.post('/ingest', sensorController.ingestSensorData);

/**
 * @swagger
 * /api/sensor/{deviceId}/latest:
 *   get:
 *     summary: Get latest sensor reading for a device
 *     tags: [Sensor]
 *     parameters:
 *       - in: path
 *         name: deviceId
 *         required: true
 *         schema:
 *           type: string
 *         description: The device ID
 *     responses:
 *       200:
 *         description: The latest sensor reading
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SensorData'
 *       404:
 *         description: No data found for this device
 *       500:
 *         description: Server error
 */
router.get('/:deviceId/latest', sensorController.getLatestSensorData);

module.exports = router;
