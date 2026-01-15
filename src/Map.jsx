import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { useState } from 'react';
import L from 'leaflet';

// Corrige o ícone do marker no React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function ClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

export default function Map() {
  const [position, setPosition] = useState(null);

  return (
    <MapContainer
      center={[-8.0476, -34.8770]} // Recife
      zoom={13}
      style={{ height: '400px', width: '100%' }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <ClickHandler onMapClick={setPosition} />

      {position && (
        <Marker position={position}>
          <Popup>
            Endereço a definir <br />
            Lat: {position.lat.toFixed(4)} <br />
            Lng: {position.lng.toFixed(4)}
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
}
