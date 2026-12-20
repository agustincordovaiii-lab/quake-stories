<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class QuakeController extends Controller
{
    public function index()
    {
        return Inertia::render('quakes/index', [
            'quakes' => $this->fetchQuakes(),
        ]);
    }

    private function fetchQuakes(): array
    {
        try {
            return Cache::remember('usgs.quakes', now()->addMinutes(10), function () {
                $response = Http::timeout(10)->retry(2, 500)->get(
                    'https://earthquake.usgs.gov/fdsnws/event/1/query',
                    [
                        'format' => 'geojson',
                        'starttime' => now()->subDays(7)->toDateString(),
                        'minmagnitude' => 4.5,
                        'orderby' => 'time',
                        'limit' => 200,
                    ]
                );
                $response->throw();

                $quakes = collect($response->json('features'))->map(fn ($f) => [
                    'id' => $f['id'],
                    'place' => $f['properties']['place'],
                    'mag' => $f['properties']['mag'],
                    'time' => $f['properties']['time'],
                    'url' => $f['properties']['url'],
                    'lon' => $f['geometry']['coordinates'][0],
                    'lat' => $f['geometry']['coordinates'][1],
                    'depth' => $f['geometry']['coordinates'][2],
                ])->all();

                if (empty($quakes)) {
                    throw new \RuntimeException('USGS returned no quakes');
                }

                Storage::put('quakes-backup.json', json_encode($quakes));

                return $quakes;
            });
        } catch (\Throwable $e) {
            return Storage::exists('quakes-backup.json')
                ? json_decode(Storage::get('quakes-backup.json'), true)
                : [];
        }
    }
}