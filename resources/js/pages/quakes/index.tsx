import { Head } from '@inertiajs/react';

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

export default function Index({ quakes }: { quakes: Quake[] }) {
    return (
        <>
            <Head title="Quake Stories" />
            <div className="mx-auto max-w-3xl p-6">
                <h1 className="mb-1 text-2xl font-bold">Recent earthquakes</h1>
                <p className="mb-4 text-sm opacity-70">
                    Magnitude 4.5 and above, last 7 days · {quakes.length} found
                </p>
                {quakes.length === 0 && (
                    <p>Earthquake data is unavailable right now. Please try again later.</p>
                )}
                <ul className="space-y-2">
                    {quakes.map((q) => (
                        <li key={q.id} className="rounded border p-3">
                            <strong>M {q.mag}</strong> · {q.place}
                            <div className="text-sm opacity-70">
                                {new Date(q.time).toLocaleString()} · depth {q.depth} km
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}