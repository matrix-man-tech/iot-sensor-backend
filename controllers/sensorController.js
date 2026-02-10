const SensorData = require('../models/SensorData');

// POST /api/sensor/ingest
exports.ingestSensorData = async (req, res) => {
    try {
        const { deviceId, temperature, timestamp } = req.body;

        // Validation
        if (!deviceId || temperature === undefined) {
            return res.status(400).json({ error: 'Missing deviceId or temperature' });
        }

        // Create & Save
        const reading = new SensorData({
            deviceId,
            temperature,
            timestamp: timestamp || Date.now()
        });

        await reading.save();
        res.status(201).json({ message: 'Reading saved successfully', data: reading });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET /api/sensor/:deviceId/latest
exports.getLatestSensorData = async (req, res) => {
    try {
        const { deviceId } = req.params;

        // Find one, sort by timestamp descending (latest first)
        const latestReading = await SensorData.findOne({ deviceId })
            .sort({ timestamp: -1 }) // -1 for Descending
            .exec();

        if (!latestReading) {
            return res.status(404).json({ message: 'No data found for this device' });
        }

        res.json(latestReading);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
