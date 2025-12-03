<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Materi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class MateriController extends Controller
{
    /**
     * Display a listing of the materi by category.
     */
    public function index(Request $request)
    {
        $query = Materi::with('user');

        if ($request->has('kategori')) {
            $query->where('kategori', $request->kategori);
        }

        $materi = $query->orderBy('created_at', 'desc')->get();

        return response()->json([
            'data' => $materi,
        ]);
    }

    /**
     * Store a newly created materi.
     */
    public function store(Request $request)
    {
        $user = Auth::user();
        if (!in_array($user->role, ['guru', 'admin'])) {
            return response()->json([
                'message' => 'Unauthorized. Hanya guru dan admin yang dapat membuat materi.',
            ], 403);
        }

        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'konten' => 'required|string',
            'kategori' => 'required|in:kosakata,punokawan,tatabasa,budaya',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        $gambarPath = null;
        if ($request->hasFile('gambar')) {
            $gambarPath = $request->file('gambar')->store('materi', 'public');
        }

        $materi = Materi::create([
            'judul' => $validated['judul'],
            'konten' => $validated['konten'],
            'kategori' => $validated['kategori'],
            'gambar_path' => $gambarPath,
            'user_id' => $user->id,
        ]);

        $materi->load('user');

        return response()->json([
            'message' => 'Materi berhasil dibuat',
            'data' => $materi,
        ], 201);
    }

    /**
     * Display the specified materi.
     */
    public function show($id)
    {
        $materi = Materi::with('user')->findOrFail($id);

        return response()->json([
            'data' => $materi,
        ]);
    }

    /**
     * Update the specified materi.
     */
    public function update(Request $request, $id)
    {
        $materi = Materi::findOrFail($id);
        $user = Auth::user();

        if ($materi->user_id !== $user->id && $user->role !== 'admin') {
            return response()->json([
                'message' => 'Unauthorized. Anda tidak memiliki akses untuk mengedit materi ini.',
            ], 403);
        }

        $validated = $request->validate([
            'judul' => 'sometimes|required|string|max:255',
            'konten' => 'sometimes|required|string',
            'kategori' => 'sometimes|required|in:kosakata,punokawan,tatabasa,budaya',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($request->hasFile('gambar')) {
            if ($materi->gambar_path) {
                Storage::disk('public')->delete($materi->gambar_path);
            }
            $validated['gambar_path'] = $request->file('gambar')->store('materi', 'public');
        }

        $materi->update($validated);
        $materi->load('user');

        return response()->json([
            'message' => 'Materi berhasil diperbarui',
            'data' => $materi,
        ]);
    }

    /**
     * Remove the specified materi.
     */
    public function destroy($id)
    {
        $materi = Materi::findOrFail($id);
        $user = Auth::user();

        if ($materi->user_id !== $user->id && $user->role !== 'admin') {
            return response()->json([
                'message' => 'Unauthorized. Anda tidak memiliki akses untuk menghapus materi ini.',
            ], 403);
        }

        if ($materi->gambar_path) {
            Storage::disk('public')->delete($materi->gambar_path);
        }

        $materi->delete();

        return response()->json([
            'message' => 'Materi berhasil dihapus',
        ]);
    }
}



