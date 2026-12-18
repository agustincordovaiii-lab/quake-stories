import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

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
    const [MapView, setMapView] = useState<ComponentType<{ quakes: Quake[] }> | null>(null);

    useEffect(() => {
        import('@/components/quake-map').then((m) => setMapView(() => m.default));
    }, []);

    const strongest = quakes.reduce<Quake | null>(
        (best, q) => ((q.mag ?? 0) > (best?.mag ?? 0) ? q : best),
        null,
    );
    const major = quakes.filter((q) => (q.mag ?? 0) >= 6).length;

    const counts = quakes.reduce<Record<string, number>>((acc, q) => {
        const day = new Date(q.time).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
        });
        acc[day] = (acc[day] ?? 0) + 1;
        return acc;
    }, {});
    const perDay = Object.entries(counts)
        .map(([day, count]) => ({ day, count }))
        .reverse();

    return (
        <>
            <Head title="Quake Stories" />
            <div className="mx-auto max-w-3xl space-y-10 p-6">
                <section>
                    <h1 className="text-3xl font-bold">Earth never sits still</h1>
                    <p className="mt-2 opacity-70">
                        Every week, the planet shakes hundreds of times. Here is what the
                        last seven days looked like, straight from the USGS.
                    </p>
                </section>

                {quakes.length === 0 ? (
                    <p>Earthquake data is unavailable right now. Please try again later.</p>
                ) : (
                    <>
                        <section>
                            <h2 className="mb-3 text-xl font-semibold">By the numbers</h2>
                            <div className="grid gap-3 sm:grid-cols-3">
                                <div className="rounded border p-4">
                                    <div className="text-3xl font-bold">{quakes.length}</div>
                                    <div className="text-sm opacity-70">quakes of M4.5 or more</div>
                                </div>
                                <div className="rounded border p-4">
                                    <div className="text-3xl font-bold">{major}</div>
                                    <div className="text-sm opacity-70">major quakes (M6+)</div>
                                </div>
                                <div className="rounded border p-4">
                                    <div className="text-3xl font-bold">M {strongest?.mag}</div>
                                    <div className="text-sm opacity-70">{strongest?.place}</div>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-1 text-xl font-semibold">A week day by day</h2>
                            <p className="mb-3 text-sm opacity-70">
                                How many M4.5+ quakes struck each day.
                            </p>
                            <div className="h-64 rounded border p-3">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={perDay}>
                                        <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                                        <XAxis dataKey="day" />
                                        <YAxis allowDecimals={false} />
                                        <Tooltip />
                                        <Bar dataKey="count" fill="#f97316" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </section>

                        <section>
                            <h2 className="mb-1 text-xl font-semibold">Where it happened</h2>
                            <p className="mb-3 text-sm opacity-70">
                                Bigger circles mean stronger quakes. Click one for details.
                            </p>
                            {MapView ? (
                                <MapView quakes={quakes} />
                            ) : (
                                <div className="flex h-96 items-center justify-center rounded border">
                                    Loading map…
                                </div>
                            )}
                        </section>

                        <section>
                            <h2 className="mb-3 text-xl font-semibold">Latest events</h2>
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
                        </section>
                    </>
                )}
            </div>
        </>
    );
}