# IoT Sensor Backend

A Node.js backend service that ingests IoT sensor temperature readings via MQTT and HTTP, persists them to MongoDB, and exposes an API to retrieve the latest reading for a device.

## Features

*   **Real-time Ingestion**: Subscribes to MQTT topics (`iot/sensor/+/temperature`) to receive sensor data.
*   **HTTP API**: Provides RESTful endpoints to ingest data and retrieve the latest readings.
*   **Database**: Stores all sensor readings in MongoDB with timestamps.
*   **Documentation**: Includes Swagger UI for API documentation.

## Prerequisites

*   [Node.js](https://nodejs.org/) (v14 or higher)
*   [MongoDB](https://www.mongodb.com/) (Local or Atlas)
*   MQTT Broker (optional, defaults to `test.mosquitto.org`)

## Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd iot-backend
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configuration**:
    Create a `.env` file in the root directory with the following variables:
    ```env
    PORT=5000
    MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
    MQTT_BROKER=mqtt://test.mosquitto.org
    MQTT_TOPIC=iot/sensor/+/temperature
    ```

## Running the Server

*   **Development mode** (requires `nodemon`):
    ```bash
    npm run dev
    ```

*   **Production mode**:
    ```bash
    node server.js
    ```

The server will start on port 5000 (default).
Swagger documentation is available at: [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

## API Usage Examples

### 1. Ingest Sensor Data (HTTP POST)

**Endpoint**: `POST /api/sensor/ingest`

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/sensor/ingest \
  -H "Content-Type: application/json" \
  -d '{
    "deviceId": "sensor-001",
    "temperature": 25.5
  }'
```

**Postman Body (JSON)**:
```json
{
  "deviceId": "sensor-001",
  "temperature": 25.5,
  "timestamp": 1678886400000 
}
```
*(Timestamp is optional; defaults to current time if omitted)*

### 2. Get Latest Reading (HTTP GET)

**Endpoint**: `GET /api/sensor/:deviceId/latest`

**cURL Example**:
```bash
curl http://localhost:5000/api/sensor/sensor-001/latest
```

**Response**:
```json
{
  "_id": "6411b0e...",
  "deviceId": "sensor-001",
  "temperature": 25.5,
  "timestamp": 1678886400000,
  "createdAt": "2023-03-15T12:00:00.000Z"
}
```

## MQTT Usage

To simulate a device sending data via MQTT:

**Topic**: `iot/sensor/<deviceId>/temperature` (e.g., `iot/sensor/kitchen-sensor/temperature`)

**Payload (JSON)**:
```json
{
  "deviceId": "kitchen-sensor",
  "temperature": 22.4
}
```

The server automatically subscribes to this topic pattern and saves incoming messages to the database.
