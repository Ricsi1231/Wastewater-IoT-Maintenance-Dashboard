# Wastewater Treatment IoT Maintenance Dashboard

A practical full-stack MVP for monitoring wastewater treatment pumps, motors, mixers, and blowers from IoT sensor readings. The app stores sensor history, shows equipment status, generates rule-based alerts, records maintenance work, and includes a simple gas production estimator.

## Stack

- Frontend: Next.js, TypeScript, Tailwind CSS, Recharts
- Backend: FastAPI, SQLModel, Pydantic
- Database: PostgreSQL
- IoT broker: Mosquitto MQTT
- Local runtime: Docker Compose

## Run With Docker Compose

```bash
docker compose up --build
```

Services:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API docs: http://localhost:8000/docs
- PostgreSQL: localhost:5432
- MQTT: localhost:1883

The backend creates tables and inserts demo machines, sensor readings, alerts, and maintenance logs on first startup.

## Backend Development

The backend can run without Docker by using the default SQLite database:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

This creates `backend/dev.db` and seeds demo data automatically.

To use a local PostgreSQL service instead:

```bash
DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/wastewater uvicorn app.main:app --reload
```

## Frontend Development

```bash
cd frontend
npm install
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000 npm run dev
```

## API Overview

- `GET /api/machines`
- `POST /api/machines`
- `GET /api/machines/{machine_id}`
- `PUT /api/machines/{machine_id}`
- `DELETE /api/machines/{machine_id}`
- `GET /api/machines/{machine_id}/sensor-readings`
- `POST /api/sensor-readings`
- `GET /api/alerts`
- `PUT /api/alerts/{alert_id}`
- `GET /api/maintenance-logs`
- `POST /api/maintenance-logs`
- `POST /api/gas-estimation`

Example sensor reading:

```json
{
  "machineId": 1,
  "temperature": 65.4,
  "vibration": 3.1,
  "runtimeHours": 1250,
  "timestamp": "2026-05-24T10:30:00Z"
}
```

## Alert Rules

The backend creates alerts after new readings:

- Temperature above 80 C: warning
- Temperature above 95 C: critical
- Vibration above 5.0 mm/s: warning
- Vibration above 8.0 mm/s: critical

Thresholds are configurable through backend environment variables.

## MQTT Placeholder

Mosquitto is available in Compose. The backend includes a reusable MQTT handler for this topic format:

```text
wastewater/machine/{machine_id}/sensors
```

The live subscriber is intentionally left as a future integration step. The placeholder validates the topic and payload, then reuses the same ingestion service as the REST endpoint.

## Future Improvements

- Add a live MQTT consumer process.
- Add TimescaleDB hypertables for high-volume sensor history.
- Add authentication and role-based access.
- Add communication timeout alerts for missing sensor data.
- Train predictive maintenance models after collecting enough real failure history.
- Add production deployment configuration and backups.
