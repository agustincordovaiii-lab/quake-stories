<?php

namespace App\Http\Controllers;

use App\Models\FeltReport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $quakes = collect(
            Storage::exists('quakes-backup.json')
                ? json_decode(Storage::get('quakes-backup.json'), true)
                : []
        );
        $strongest = $quakes->sortByDesc('mag')->first();
        $userId = $request->user()->id;

        return Inertia::render('dashboard', [
            'stats' => [
                'quake_count' => $quakes->count(),
                'strongest' => $strongest
                    ? ['mag' => $strongest['mag'], 'place' => $strongest['place']]
                    : null,
                'my_reports' => FeltReport::where('user_id', $userId)->count(),
                'all_reports' => FeltReport::count(),
            ],
            'recent' => FeltReport::where('user_id', $userId)
                ->latest()
                ->take(5)
                ->get(['id', 'quake_place', 'quake_mag', 'intensity', 'comment']),
        ]);
    }
}