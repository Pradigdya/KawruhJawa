<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Admin User
        User::updateOrCreate(
            ['email' => 'admin@kawruhjawa.com'],
            [
                'name' => 'Admin Utama',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ]
        );

        // Guru User 1
        User::updateOrCreate(
            ['email' => 'guru@kawruhjawa.com'],
            [
                'name' => 'Guru Budaya Jawa',
                'password' => Hash::make('guru123'),
                'role' => 'guru',
            ]
        );

        // Guru User 2
        User::updateOrCreate(
            ['email' => 'guru2@kawruhjawa.com'],
            [
                'name' => 'Guru Bahasa Jawa',
                'password' => Hash::make('guru123'),
                'role' => 'guru',
            ]
        );

        // Regular User (untuk testing)
        User::updateOrCreate(
            ['email' => 'user@kawruhjawa.com'],
            [
                'name' => 'User Test',
                'password' => Hash::make('user123'),
                'role' => 'user',
            ]
        );
    }
}



