const mongoose = require('mongoose');

const sensorSchema = new mongoose.Schema({
    deviceId: { type: String, required: true, index: true }, // Index for faster queries
    temperature: { type: Number, required: true },
    timestamp: { type: Number, default: () => Date.now() }, // Epoch ms
    createdAt: { type: Date, default: Date.now } // ISO Date
});

/**
 * @swagger
 * components:
 *   schemas:
 *     SensorData:
 *       type: object
 *       required:
 *         - deviceId
 *         - temperature
 *       properties:
 *         deviceId:
 *           type: string
 *           description: The unique identifier of the device
 *         temperature:
 *           type: number
 *           description: The temperature reading
 *         timestamp:
 *           type: number
 *           description: Timestamp in epoch milliseconds
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Creation timestamp (ISO 8601)
 *       example:
 *         deviceId: "sensor-001"
 *         temperature: 25.5
 *         timestamp: 1678886400000
 */
module.exports = mongoose.model('SensorData', sensorSchema);
