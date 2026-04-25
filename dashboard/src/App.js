import React, { useEffect, useState, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./App.css";

// 🚗 Car Icon
const carIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/744/744465.png",
  iconSize: [35, 35],
});

// 📡 Auto Follow Camera
function FollowAgent({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 10);
    }
  }, [position]);

  return null;
}

function App() {
  const [locations, setLocations] = useState([]);
  const [history, setHistory] = useState({});
  const animatedPositions = useRef({});
  const [, forceUpdate] = useState(0);

  // 📡 Fetch API Data
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/location/")
      .then((res) => res.json())
      .then((data) => {
        setLocations(data);

        // initialize positions
        data.forEach((loc) => {
          animatedPositions.current[loc.user_id] = [
            loc.latitude,
            loc.longitude,
          ];
        });
      });
  }, []);

  // 🎬 Smooth Animation Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setLocations((prev) =>
        prev.map((loc) => {
          const id = loc.user_id;

          const newLat = loc.latitude + (Math.random() - 0.5) * 0.01;
          const newLng = loc.longitude + (Math.random() - 0.5) * 0.01;

          // update animated position slowly
          if (!animatedPositions.current[id]) {
            animatedPositions.current[id] = [newLat, newLng];
          }

          const current = animatedPositions.current[id];

          const lat = current[0] + (newLat - current[0]) * 0.2;
          const lng = current[1] + (newLng - current[1]) * 0.2;

          animatedPositions.current[id] = [lat, lng];

          // history
          setHistory((prevHistory) => {
            const h = { ...prevHistory };
            if (!h[id]) h[id] = [];
            h[id].push([lat, lng]);
            return h;
          });

          return { ...loc, latitude: newLat, longitude: newLng };
        })
      );

      forceUpdate((x) => x + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>
        🛰️ Agent Tracking Dashboard (Live)
      </h2>

      <p style={{ textAlign: "center" }}>
        {locations.length} agents active
      </p>

      <MapContainer
        center={[18.52, 73.85]}
        zoom={6}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* 🚀 Auto Follow First Agent */}
        <FollowAgent
          position={Object.values(animatedPositions.current)[0]}
        />

        {/* 🚗 MARKERS */}
        {Object.keys(animatedPositions.current).map((id) => {
          const pos = animatedPositions.current[id];

          if (!pos) return null;

          return (
            <Marker key={id} position={pos} icon={carIcon}>
              <Tooltip permanent direction="top">
                Agent {id}
              </Tooltip>

              <Popup>
                🚗 Agent {id} <br />
                📍 {pos[0].toFixed(4)}, {pos[1].toFixed(4)}
              </Popup>
            </Marker>
          );
        })}

        {/* 🛣️ PATH LINES */}
        {Object.keys(history).map((id) => (
          <Polyline
            key={id}
            positions={history[id]}
            color="blue"
          />
        ))}
      </MapContainer>
    </div>
  );
}

export default App;   


 