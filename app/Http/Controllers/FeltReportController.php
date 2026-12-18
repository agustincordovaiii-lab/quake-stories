<?php

namespace App\Http\Controllers;

use App\Models\FeltReport;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FeltReportController extends Controller
{
    public function index(Request $request)
    {
        $reports = FeltReport::with('user:id,name')
            ->latest()
            ->get()
            ->map(fn ($r) => [
                'id' => $r->id,
                'quake_id' => $r->quake_id,
                'quake_place' => $r->quake_place,
                'quake_mag' => $r->quake_mag,
                'intensity' => $r->intensity,
                'comment' => $r->comment,
                'user_name' => $r->user->name,
                'created_at' => $r->created_at->toIso8601String(),
                'is_mine' => $r->user_id === $request->user()->id,
            ]);

        return Inertia::render('reports/index', ['reports' => $reports]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'quake_id' => ['required', 'string', 'max:100'],
            'quake_place' => ['required', 'string', 'max:255'],
            'quake_mag' => ['nullable', 'numeric', 'between:0,10'],
            'intensity' => ['required', 'integer', 'between:1,5'],
            'comment' => ['required', 'string', 'max:1000'],
        ]);

        $report = new FeltReport($data);
        $report->user_id = $request->user()->id;
        $report->save();

        return redirect()->route('reports.index');
    }

    public function update(Request $request, FeltReport $feltReport)
    {
        abort_unless($feltReport->user_id === $request->user()->id, 403);

        $data = $request->validate([
            'intensity' => ['required', 'integer', 'between:1,5'],
            'comment' => ['required', 'string', 'max:1000'],
        ]);

        $feltReport->update($data);

        return redirect()->route('reports.index');
    }

    public function destroy(Request $request, FeltReport $feltReport)
    {
        abort_unless($feltReport->user_id === $request->user()->id, 403);

        $feltReport->delete();

        return redirect()->route('reports.index');
    }
}