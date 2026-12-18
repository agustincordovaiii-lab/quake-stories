import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

type Report = {
    id: number;
    quake_id: string;
    quake_place: string;
    quake_mag: string | null;
    intensity: number;
    comment: string;
    user_name: string;
    created_at: string;
    is_mine: boolean;
};

const LEVELS = ['', 'Barely felt', 'Weak', 'Moderate', 'Strong', 'Severe'];

export default function Index({ reports }: { reports: Report[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [intensity, setIntensity] = useState(1);
    const [comment, setComment] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});

    function startEdit(r: Report) {
        setEditingId(r.id);
        setIntensity(r.intensity);
        setComment(r.comment);
        setErrors({});
    }

    function save(id: number) {
        router.put(
            `/reports/${id}`,
            { intensity, comment },
            {
                preserveScroll: true,
                onError: (e) => setErrors(e),
                onSuccess: () => {
                    setEditingId(null);
                    setErrors({});
                },
            },
        );
    }

    function remove(id: number) {
        if (confirm('Delete this report?')) {
            router.delete(`/reports/${id}`, { preserveScroll: true });
        }
    }

    return (
        <>
            <Head title="Felt Reports" />
            <div className="mx-auto max-w-3xl space-y-6 p-6">
                <section>
                    <h1 className="text-3xl font-bold">I felt it</h1>
                    <p className="mt-2 opacity-70">
                        Reports from people who felt an earthquake. You can edit or delete your own.
                    </p>
                </section>

                {reports.length === 0 && (
                    <p className="rounded border p-4">
                        No reports yet. Open a quake on the Quakes page to add the first one.
                    </p>
                )}

                <ul className="space-y-3">
                    {reports.map((r) => (
                        <li key={r.id} className="rounded border p-4">
                            <div className="font-semibold">
                                M {r.quake_mag} · {r.quake_place}
                            </div>
                            <div className="text-sm opacity-70">
                                {r.user_name} · {new Date(r.created_at).toLocaleString()}
                            </div>

                            {editingId === r.id ? (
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
                                        className="w-full rounded border bg-transparent p-2"
                                    />
                                    {errors.comment && (
                                        <p className="text-sm text-red-500">{errors.comment}</p>
                                    )}
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => save(r.id)}
                                            className="rounded bg-orange-500 px-3 py-1 text-white"
                                        >
                                            Save
                                        </button>
                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="rounded border px-3 py-1"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="mt-2 text-sm">
                                        Felt: <strong>{r.intensity} · {LEVELS[r.intensity]}</strong>
                                    </div>
                                    <p className="mt-1">{r.comment}</p>
                                    {r.is_mine && (
                                        <div className="mt-3 flex gap-2">
                                            <button
                                                onClick={() => startEdit(r)}
                                                className="rounded border px-3 py-1 text-sm"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => remove(r.id)}
                                                className="rounded border border-red-500 px-3 py-1 text-sm text-red-500"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
