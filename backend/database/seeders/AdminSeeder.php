<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Admin;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Admin 1
        $admin1 = User::create([
            'name' => 'Admin Utama',
            'email' => 'admin@kawruhjawa.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
        ]);

        Admin::create([
            'user_id' => $admin1->id,
            'department' => 'IT',
        ]);

        // Admin 2
        $admin2 = User::create([
            'name' => 'Admin Content',
            'email' => 'admin2@kawruhjawa.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
        ]);

        Admin::create([
            'user_id' => $admin2->id,
            'department' => 'Content',
        ]);
    }
}
