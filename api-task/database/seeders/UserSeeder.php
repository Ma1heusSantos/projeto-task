<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Criar usuários específicos para teste
        $users = [
            [
                'name' => 'Admin',
                'email' => 'admin@example.com',
                'password' => Hash::make('123456'),
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Matheus Santos',
                'email' => 'matheus@example.com',
                'password' => Hash::make('1234'),
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Maria Santos',
                'email' => 'maria@example.com',
                'password' => Hash::make('123456'),
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Pedro Oliveira',
                'email' => 'pedro@example.com',
                'password' => Hash::make('123456'),
                'email_verified_at' => now(),
            ],
        ];

        foreach ($users as $user) {
            User::updateOrCreate(
                ['email' => $user['email']],
                $user
            );
        }

        // Criar usuários aleatórios usando a factory
        User::factory()->count(10)->create();

        $this->command->info('Usuários criados com sucesso!');
        $this->command->info('Usuários de teste:');
        $this->command->info('- admin@example.com / senha: 123456');
        $this->command->info('- joao@example.com / senha: 123456');
        $this->command->info('- maria@example.com / senha: 123456');
        $this->command->info('- pedro@example.com / senha: 123456');
        $this->command->info('E mais 10 usuários aleatórios (senha padrão: password)');
    }
}
