require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const dns = require('dns');
const connectDB = require('./config/db');
const connectMQTT = require('./config/mqtt');
const sensorRoutes = require('./routes/sensorRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./config/swagger');

dns.setServers(['8.8.8.8', '1.1.1.1']);

// --- 1. CONFIGURATION & DATABASE ---
const app = express();
app.use(bodyParser.json());

// Connect to Database
connectDB();

// --- 2. MQTT SUBSCRIBER (REAL-TIME INGESTION) ---
connectMQTT();

// --- 3. API ENDPOINTS (HTTP INGESTION) ---
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
app.use('/api/sensor', sensorRoutes);

// --- 4. START SERVER ---
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`HTTP Server running on port ${PORT}`);
});

server.on('error', (err) => {
  console.error('Server Listen Error:', err);
});
