<?php

namespace Database\Seeders;

use App\Models\Quiz;
use App\Models\QuizOption;
use App\Models\QuizQuestion;
use App\Models\User;
use Illuminate\Database\Seeder;

class QuizSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user = User::first();
        if (!$user) {
            return;
        }

        if (Quiz::count() > 0) {
            return;
        }

        $quiz = Quiz::create([
            'title' => 'Kosakata Sehari-hari',
            'description' => 'Uji pemahaman kosakata dasar dalam kehidupan sehari-hari.',
            'category' => 'kosakata',
            'duration' => 5,
            'user_id' => $user->id,
            'created_by' => $user->name,
        ]);

        $questions = [
            [
                'question' => 'Tembung "mangan" ing basa Indonesia yaiku?',
                'options' => [
                    ['text' => 'Makan', 'is_correct' => true],
                    ['text' => 'Tidur', 'is_correct' => false],
                    ['text' => 'Pergi', 'is_correct' => false],
                    ['text' => 'Berjalan', 'is_correct' => false],
                ],
            ],
            [
                'question' => 'Tembung "nulis" tegese?',
                'options' => [
                    ['text' => 'Membaca', 'is_correct' => false],
                    ['text' => 'Menulis', 'is_correct' => true],
                    ['text' => 'Berbicara', 'is_correct' => false],
                    ['text' => 'Mendengarkan', 'is_correct' => false],
                ],
            ],
        ];

        foreach ($questions as $index => $questionData) {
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
    }
}


