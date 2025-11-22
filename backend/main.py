from fastapi import FastAPI, HTTPException
from prometheus_fastapi_instrumentator import Instrumentator
import os
import time
import random
from sqlalchemy import create_engine, text
from sqlalchemy.exc import OperationalError

app = FastAPI(title="Vehicle Backend", version="1.0.0")

# Prometheus Instrumentation
Instrumentator().instrument(app).expose(app)

# Database Configuration (Simulating Azure DB)
# Default to a non-existent DB to show connection logic, or use sqlite for local testing if needed.
# In a real scenario, this would be an Azure PostgreSQL connection string.
DB_CONNECTION_STRING = os.getenv("DB_CONNECTION_STRING", "postgresql://user:password@azure-postgres-host:5432/vehicledb")

def get_db_status():
    try:
        engine = create_engine(DB_CONNECTION_STRING, connect_args={'connect_timeout': 1})
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return "Connected"
    except OperationalError:
        return "Disconnected (Check Connection String)"
    except Exception as e:
        return f"Error: {str(e)}"

@app.get("/")
def read_root():
    return {"message": "Vehicle Backend is Running!", "cloud": "GCP (Simulated)"}

@app.get("/health")
def health_check():
    db_status = get_db_status()
    return {"status": "healthy", "database": db_status}

@app.get("/api/vehicle/{vehicle_id}")
def get_vehicle_telemetry(vehicle_id: str):
    # Simulate some CPU intensive work for monitoring
    start_time = time.time()
    
    # Simulate retrieving data from Azure DB
    db_status = get_db_status()
    
    # Mock data
    telemetry = {
        "vehicle_id": vehicle_id,
        "speed": random.randint(60, 120),
        "fuel_level": random.randint(10, 100),
        "engine_temp": random.randint(80, 110),
        "database_source": "Azure PostgreSQL",
        "db_connection_status": db_status
    }
    
    # Artificial delay to simulate network latency
    time.sleep(random.uniform(0.1, 0.5))
    
    return telemetry
