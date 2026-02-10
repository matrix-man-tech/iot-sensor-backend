const mqtt = require('mqtt');
const SensorData = require('../models/SensorData');

const connectMQTT = () => {
    const mqttClient = mqtt.connect(process.env.MQTT_BROKER);

    mqttClient.on('connect', () => {
        console.log(`Connected to MQTT Broker: ${process.env.MQTT_BROKER}`);
        mqttClient.subscribe(process.env.MQTT_TOPIC, (err) => {
            if (!err) console.log(`Subscribed to topic: ${process.env.MQTT_TOPIC}`);
        });
    });

    mqttClient.on('message', async (topic, message) => {
        try {
            // Payload usually comes as Buffer, convert to JSON
            const payload = JSON.parse(message.toString());
            console.log(`MQTT Message received on ${topic}:`, payload);

            // Basic Validation (Silent fail on MQTT to keep connection alive)
            if (!payload.deviceId || payload.temperature === undefined) {
                console.warn('Invalid MQTT Payload: Missing fields');
                return;
            }

            // Persist to DB
            const reading = new SensorData({
                deviceId: payload.deviceId,
                temperature: payload.temperature,
                timestamp: payload.timestamp || Date.now()
            });
            await reading.save();
            console.log(`Saved MQTT reading for ${payload.deviceId}`);

        } catch (error) {
            console.error('Error processing MQTT message:', error.message);
        }
    });

    return mqttClient;
};

module.exports = connectMQTT;
