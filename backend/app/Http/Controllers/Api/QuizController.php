<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Quiz;
use App\Models\QuizOption;
use App\Models\QuizQuestion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class QuizController extends Controller
{
    public function index()
    {
        $quizzes = Quiz::with(['questions.options'])
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $quizzes,
        ]);
    }

    public function show($id)
    {
        $quiz = Quiz::with(['questions.options'])->findOrFail($id);

        return response()->json([
            'data' => $quiz,
        ]);
    }

    public function store(Request $request)
    {
        $user = Auth::user();

        if (!$user || !in_array($user->role, ['guru', 'admin'])) {
            return response()->json([
                'message' => 'Unauthorized. Hanya guru dan admin yang dapat menambahkan quiz.',
            ], 403);
        }

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'category' => ['required', Rule::in(['kosakata', 'punokawan', 'tatabasa', 'budaya'])],
            'duration' => ['required', 'integer', 'min:1', 'max:120'],
            'questions' => ['required', 'array', 'min:1'],
            'questions.*.question' => ['required', 'string'],
            'questions.*.options' => ['required', 'array', 'min:2'],
            'questions.*.options.*.text' => ['required', 'string'],
            'questions.*.options.*.is_correct' => ['required', 'boolean'],
        ]);

        DB::beginTransaction();
        try {
            $quiz = Quiz::create([
                'title' => $validated['title'],
                'description' => $validated['description'] ?? null,
                'category' => $validated['category'],
                'duration' => $validated['duration'],
                'user_id' => $user->id,
                'created_by' => $user->name,
            ]);

            foreach ($validated['questions'] as $index => $questionData) {
                $question = QuizQuestion::create([
                    'quiz_id' => $quiz->id,
                    'question' => $questionData['question'],
                    'order' => $index + 1,
                ]);

                foreach ($questionData['options'] as $optionData) {
                    QuizOption::create([
                        'question_id' => $question->id,
                        'text' => $optionData['text'],
                        'is_correct' => $optionData['is_correct'],
                    ]);
                }
            }

            DB::commit();

            return response()->json([
                'message' => 'Quiz berhasil dibuat',
                'data' => $quiz->load('questions.options'),
            ], 201);
        } catch (\Throwable $th) {
            DB::rollBack();
            return response()->json([
                'message' => 'Gagal membuat quiz',
                'error' => $th->getMessage(),
            ], 500);
        }
    }
}


