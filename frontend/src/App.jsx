import React, { useState } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Wind, ShieldAlert, MapPin, Search, Table } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function App() {
  const [lat, setLat] = useState(28.6139);
  const [lng, setLng] = useState(77.2090);
  const [cityName, setCityName] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState(null);

  function MapClickHandler() {
    useMapEvents({
      click(e) {
        setLat(e.latlng.lat);
        setLng(e.latlng.lng);
      },
    });
    return null;
  }

  const handleCitySearch = async (e) => {
    e.preventDefault();
    if (!cityName.trim()) return;
    try {
      setError(null);
      const res = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`);
      if (res.data.results && res.data.results.length > 0) {
        const location = res.data.results[0];
        setLat(location.latitude);
        setLng(location.longitude);
      } else {
        setError("City not found. Try another name.");
      }
    } catch (err) {
      setError("Error finding city name.");
    }
  };


// Inside your fetchForecast function:
const fetchForecast = async () => {
  setLoading(true);
  setError(null);
  try {
    const response = await axios.post('https://wind-energy-forecasting.onrender.com/api/forecast', {
      latitude: parseFloat(lat),
      longitude: parseFloat(lng),
    });
    
    // Read from the new nested layout
    const forecastArray = response.data.forecast;
    const modelMetrics = response.data.metrics;
    
    const formattedData = forecastArray.map((row) => ({
      ...row,
      time: new Date(row.time).toLocaleDateString([], {month: 'short', day: 'numeric'}) + 
            ' ' + 
            new Date(row.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    }));
    
    setData(formattedData);
    setMetrics(modelMetrics); // Save metrics to state
  } catch (err) {
    setError('Failed to process data. Ensure backend configurations match.');
  } finally {
    setLoading(false);
  }
};



  return (
    <div style={{ backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '24px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <Wind size={36} color="#2563eb" />
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>Wind Energy Forecasting Dashboard</h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '24px', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Left Input Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', backgroundColor: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', height: 'fit-content' }}>
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Search size={18} /> Search by City Name
            </h2>
            <form onSubmit={handleCitySearch} style={{ display: 'flex', gap: '8px' }}>
              <input type="text" placeholder="e.g. New Delhi, London..." value={cityName} onChange={(e) => setCityName(e.target.value)} style={{ flex: 1, padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px' }} />
              <button type="submit" style={{ backgroundColor: '#4b5563', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}>Search</button>
            </form>
          </div>

          <hr style={{ border: '0', borderTop: '1px solid #e5e7eb' }} />

          <div>
            <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={18} /> Click Map to Choose Location
            </h2>
            <div style={{ height: '250px', width: '100%', borderRadius: '6px', overflow: 'hidden', border: '1px solid #d1d5db' }}>
              <MapContainer center={[lat, lng]} zoom={4} style={{ height: '100%', width: '100%' }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={[lat, lng]} />
                <MapClickHandler />
              </MapContainer>
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px', textAlign: 'center' }}>
              Selected: <strong>Lat: {Number(lat).toFixed(4)}, Lng: {Number(lng).toFixed(4)}</strong>
            </div>
          </div>

          <button onClick={fetchForecast} disabled={loading} style={{ backgroundColor: '#2563eb', color: 'white', border: 'none', padding: '12px', borderRadius: '4px', fontWeight: '600', cursor: 'pointer', marginTop: '10px' }}>
            {loading ? 'Running LSTM Predictions...' : 'Predict Energy Output'}
          </button>

          {error && <div style={{ color: '#dc2626', fontSize: '14px', display: 'flex', gap: '6px', alignItems: 'center' }}><ShieldAlert size={16} /> {error}</div>}
        </div>

  {/* Right Output Panel */}
<div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
  {data ? (
    <>



{/* ADD THE METRICS SNIPPET RIGHT HERE */}
        {metrics && (
          <div style={{ display: 'flex', gap: '16px', marginBottom: '8px' }}>
            <div style={{ flex: 1, backgroundColor: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase' }}>Model R² Score</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb', marginTop: '4px' }}>{metrics.r2_score.toFixed(4)}</div>
            </div>
            <div style={{ flex: 1, backgroundColor: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '12px', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase' }}>Mean Absolute Error (MAE)</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626', marginTop: '4px' }}>{metrics.mae.toFixed(2)} kW</div>
            </div>
          </div>
        )}


      {/* Chart 1 */}
      <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#374151' }}>LSTM Forecasted Power Generation (kW)</h3>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" tick={{fontSize: 10}} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Power Generation (kW)" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2 */}
      <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#374151' }}>Predicted Future Wind Speed (km/h)</h3>
        <div style={{ width: '100%', height: 220 }}>
          <ResponsiveContainer>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" tick={{fontSize: 10}} />
              <YAxis />
              <Tooltip />
              <Legend />
              {/* FIXED: Keeps standard internal key reference matching fetchForecast */}
              <Line type="monotone" dataKey="Wind Speed (m/s)" name="Wind Speed (km/h)" stroke="#2563eb" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* NEW DATA TABLE COMPONENT */}
      <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#374151', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Table size={20} color="#2563eb"/> 7-Day Complete Parameter Breakdown
        </h3>
        <div style={{ maxHeight: '350px', overflowY: 'auto', border: '1px solid #e5e7eb', borderRadius: '6px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead style={{ backgroundColor: '#f9fafb', position: 'sticky', top: 0, zIndex: 1, boxShadow: '0 1px 0 #e5e7eb' }}>
              <tr>
                <th style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Timestamp</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #e5e7eb', color: '#10b981' }}>Predicted Power (kW)</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #e5e7eb', color: '#2563eb' }}>Predicted Wind (km/h)</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Current Wind (km/h)</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Temp (°C)</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Humidity (%)</th>
                <th style={{ padding: '12px', borderBottom: '1px solid #e5e7eb' }}>Pressure (hPa)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f3f4f6', backgroundColor: idx % 2 === 0 ? 'white' : '#f9fafb' }}>
                  <td style={{ padding: '10px 12px', fontWeight: '500' }}>{row.time}</td>
                  <td style={{ padding: '10px 12px', fontWeight: 'bold', color: '#059669' }}>{row['Power Generation (kW)']} kW</td>
                  <td style={{ padding: '10px 12px', fontWeight: 'bold', color: '#1d4ed8' }}>{row['Wind Speed (m/s)']} km/h</td>
                  <td style={{ padding: '10px 12px', color: '#4b5563' }}>{row['Current Wind (m/s)']} km/h</td>
                  <td style={{ padding: '10px 12px' }}>{row['Temperature (°C)']}°C</td>
                  <td style={{ padding: '10px 12px' }}>{row['Humidity (%)']}%</td>
                  <td style={{ padding: '10px 12px', color: '#6b7280' }}>{row['Pressure (hPa)']}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  ) : (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', backgroundColor: 'white', borderRadius: '8px', border: '2px dashed #d1d5db', color: '#6b7280', minHeight: '400px' }}>
      Select a location on the map or search a city, then click Predict.
    </div>
  )}
</div>

      </div>
    </div>
  );
}

export default App;