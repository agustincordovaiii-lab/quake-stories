import 'leaflet/dist/leaflet.css';
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet';

type Quake = {
    id: string;
    place: string;
    mag: number | null;
    time: number;
    url: string;
    lon: number;
    lat: number;
    depth: number;
};

function colorFor(mag: number | null) {
    if ((mag ?? 0) >= 6) return '#dc2626';
    if ((mag ?? 0) >= 5) return '#f97316';
    return '#eab308';
}

export default function QuakeMap({ quakes }: { quakes: Quake[] }) {
    return (
        <MapContainer
            center={[15, 120]}
            zoom={2}
            scrollWheelZoom={false}
            className="h-96 w-full rounded"
        >
            <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {quakes.map((q) => (
                <CircleMarker
                    key={q.id}
                    center={[q.lat, q.lon]}
                    radius={Math.max(4, (q.mag ?? 4) * 1.6)}
                    pathOptions={{
                        color: colorFor(q.mag),
                        fillColor: colorFor(q.mag),
                        fillOpacity: 0.5,
                    }}
                >
                    <Popup>
                        <strong>M {q.mag}</strong> · {q.place}
                        <br />
                        {new Date(q.time).toLocaleString()}
                        <br />
                        Depth {q.depth} km
                    </Popup>
                </CircleMarker>
            ))}
        </MapContainer>
    );
}