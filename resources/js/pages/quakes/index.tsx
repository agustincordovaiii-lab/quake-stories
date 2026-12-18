import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';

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

type Point = { day: string; count: number };

const LEVELS = ['', 'Barely felt', 'Weak', 'Moderate', 'Strong', 'Severe'];

export default function Index({ quakes }: { quakes: Quake[] }) {
    const { auth } = usePage<{ auth?: { user?: unknown } }>().props;
    const loggedIn = Boolean(auth?.user);

    const [MapView, setMapView] = useState<ComponentType<{ quakes: Quake[] }> | null>(null);
    const [ChartView, setChartView] = useState<ComponentType<{ data: Point[] }> | null>(null);
    const [openId, setOpenId] = useState<string | null>(null);
    const [intensity, setIntensity] = useState(2);
    const [comment, setComment] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sending, setSending] = useState(false);

    useEffect(() => {
        import('@/components/quake-map').then((m) => setMapView(() => m.default));
        import('@/components/quake-chart').then((m) => setChartView(() => m.default));
    }, []);

    function openForm(id: string) {
        setOpenId(id);
        setIntensity(2);
        setComment('');
        setErrors({});
    }

    function submit(q: Quake) {
        setSending(true);
        router.post(
            '/reports',
            {
                quake_id: q.id,
                quake_place: q.place,
                quake_mag: q.mag,
                intensity,
                comment,
            },
            {
                onError: (e) => setErrors(e),
                onFinish: () => setSending(false),
            },
        );
    }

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
    const perDay: Point[] = Object.entries(counts)
        .map(([day, count]) => ({ day, count }))
        .reverse();

    return (
        <>
            <Head title="Quake Stories">
                <meta
                    name="description"
                    content="A week of earthquakes around the world: live USGS data with stats, a daily chart, a map and community reports from people who felt them."
                />
            </Head>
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
                                {ChartView ? (
                                    <ChartView data={perDay} />
                                ) : (
                                    <div className="flex h-full items-center justify-center">
                                        Loading chart…
                                    </div>
                                )}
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
                            <h2 className="mb-1 text-xl font-semibold">Latest events</h2>
                            <p className="mb-3 text-sm opacity-70">
                                Felt one? Tell others what it was like.
                            </p>
                            <ul className="space-y-2">
                                {quakes.map((q) => (
                                    <li key={q.id} className="rounded border p-3">
                                        <strong>M {q.mag}</strong> · {q.place}
                                        <div className="text-sm opacity-70">
                                            {new Date(q.time).toLocaleString()} · depth {q.depth} km
                                        </div>

                                        {openId === q.id ? (
                                            <div className="mt-3 space-y-2">
                                                <select
                                                    value={intensity}
                                                    onChange={(e) => setIntensity(Number(e.target.value))}
                                                    className="w-full rounded border bg-transparent p-2"
                                                >
                                                    {[1, 2, 3, 4, 5].map((n) => (
                                                        <option key={n} value={n} className="text-black">
                                                            {n} · {LEVELS[n]}
                                                        </option>
                                                    ))}
                                                </select>
                                                {errors.intensity && (
                                                    <p className="text-sm text-red-500">{errors.intensity}</p>
                                                )}
                                                <textarea
                                                    value={comment}
                                                    onChange={(e) => setComment(e.target.value)}
                                                    rows={3}
                                                    placeholder="What did you feel?"
                                                    className="w-full rounded border bg-transparent p-2"
                                                />
                                                {errors.comment && (
                                                    <p className="text-sm text-red-500">{errors.comment}</p>
                                                )}
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => submit(q)}
                                                        disabled={sending}
                                                        className="rounded bg-orange-500 px-3 py-1 text-white disabled:opacity-50"
                                                    >
                                                        {sending ? 'Posting…' : 'Post report'}
                                                    </button>
                                                    <button
                                                        onClick={() => setOpenId(null)}
                                                        className="rounded border px-3 py-1"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ) : loggedIn ? (
                                            <button
                                                onClick={() => openForm(q.id)}
                                                className="mt-2 rounded border px-3 py-1 text-sm"
                                            >
                                                I felt it
                                            </button>
                                        ) : (
                                            <Link href="/login" className="mt-2 inline-block text-sm underline">
                                                Log in to report
                                            </Link>
                                        )}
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