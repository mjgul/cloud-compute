import React, { useState, useEffect } from 'react';

function App() {
    const [vehicleData, setVehicleData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchVehicleData = async () => {
        try {
            setLoading(true);
            // In a real app, we'd fetch from the backend service
            // For demo purposes, we'll try to hit the API, but fallback to mock if it fails (or if running standalone)
            const response = await fetch('/api/vehicle/v-123');
            if (!response.ok) {
                throw new Error('Failed to fetch data');
            }
            const data = await response.json();
            setVehicleData(data);
            setError(null);
        } catch (err) {
            setError(err.message);
            // Fallback for demo visualization if backend isn't reachable
            setVehicleData({
                vehicle_id: "v-123 (Offline Mode)",
                speed: 0,
                fuel_level: 0,
                engine_temp: 0,
                database_source: "None",
                db_connection_status: "Disconnected"
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVehicleData();
        const interval = setInterval(fetchVehicleData, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="container">
            <header>
                <h1>Vehicle Telemetry Dashboard</h1>
                <div className="status-badge">
                    Status: <span className={vehicleData?.db_connection_status === 'Connected' ? 'online' : 'offline'}>
                        {vehicleData?.db_connection_status || 'Checking...'}
                    </span>
                </div>
            </header>

            <main>
                {loading && !vehicleData ? (
                    <p>Loading telemetry...</p>
                ) : (
                    <div className="dashboard-grid">
                        <div className="card">
                            <h3>Speed</h3>
                            <div className="metric">{vehicleData?.speed} <span className="unit">km/h</span></div>
                        </div>
                        <div className="card">
                            <h3>Fuel Level</h3>
                            <div className="metric">{vehicleData?.fuel_level} <span className="unit">%</span></div>
                        </div>
                        <div className="card">
                            <h3>Engine Temp</h3>
                            <div className="metric">{vehicleData?.engine_temp} <span className="unit">°C</span></div>
                        </div>
                        <div className="card full-width">
                            <h3>System Info</h3>
                            <p><strong>Vehicle ID:</strong> {vehicleData?.vehicle_id}</p>
                            <p><strong>Database Source:</strong> {vehicleData?.database_source}</p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
