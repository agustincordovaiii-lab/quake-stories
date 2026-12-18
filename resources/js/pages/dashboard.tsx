import { Head, Link } from '@inertiajs/react';

type Report = {
    id: number;
    quake_place: string;
    quake_mag: string | null;
    intensity: number;
    comment: string;
};

type Stats = {
    quake_count: number;
    strongest: { mag: number; place: string } | null;
    my_reports: number;
    all_reports: number;
};

export default function Dashboard({ stats, recent }: { stats: Stats; recent: Report[] }) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="space-y-8 p-6">
                <section>
                    <h1 className="text-3xl font-bold">Your dashboard</h1>
                    <p className="mt-1 opacity-70">
                        A quick look at the quake feed and your activity.
                    </p>
                </section>

                <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded border p-4">
                        <div className="text-3xl font-bold">{stats.quake_count}</div>
                        <div className="text-sm opacity-70">quakes in this week's feed</div>
                    </div>
                    <div className="rounded border p-4">
                        <div className="text-3xl font-bold">
                            {stats.strongest ? `M ${stats.strongest.mag}` : '—'}
                        </div>
                        <div className="text-sm opacity-70">
                            {stats.strongest?.place ?? 'Open the Quakes page to load data'}
                        </div>
                    </div>
                    <div className="rounded border p-4">
                        <div className="text-3xl font-bold">{stats.my_reports}</div>
                        <div className="text-sm opacity-70">reports you posted</div>
                    </div>
                    <div className="rounded border p-4">
                        <div className="text-3xl font-bold">{stats.all_reports}</div>
                        <div className="text-sm opacity-70">reports from everyone</div>
                    </div>
                </section>

                <section>
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="text-xl font-semibold">Your latest reports</h2>
                        <Link href="/reports" className="text-sm underline">
                            See all
                        </Link>
                    </div>

                    {recent.length === 0 ? (
                        <div className="rounded border p-4">
                            <p>You haven't reported a quake yet.</p>
                            <Link href="/quakes" className="mt-2 inline-block underline">
                                Browse recent quakes
                            </Link>
                        </div>
                    ) : (
                        <ul className="space-y-2">
                            {recent.map((r) => (
                                <li key={r.id} className="rounded border p-3">
                                    <strong>M {r.quake_mag}</strong> · {r.quake_place}
                                    <div className="text-sm opacity-70">
                                        Felt: {r.intensity}/5 · {r.comment}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </>
    );
}