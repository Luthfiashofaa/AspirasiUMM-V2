<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class LoginTest extends TestCase
{
    use RefreshDatabase;

    public function test_masuk_memerlukan_nim_dan_password()
    {
        $response = $this->postJson('/api/login', []);

        $response->assertStatus(422);
        $response->assertJsonStructure(['nim','password']);
    }

    public function test_masuk_dengan_user_tidak_ada_mengembalikan_401()
    {
        $response = $this->postJson('/api/login', [
            'nim' => '99999999',
            'password' => 'doesntmatter'
        ]);

        $response->assertStatus(401);
        $response->assertJson(['message' => 'Invalid credentials']);
    }

    public function test_masuk_dengan_password_salah_mengembalikan_401()
    {
        $user = User::create([
            'nim' => '20259999',
            'name' => 'Wrong Pass',
            'password' => Hash::make('correctpass'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        $response = $this->postJson('/api/login', [
            'nim' => $user->nim,
            'password' => 'incorrect'
        ]);

        $response->assertStatus(401);
        $response->assertJson(['message' => 'Invalid credentials']);
    }

    public function test_masuk_dengan_kredensial_valid_mengembalikan_user_dan_token()
    {
        $user = User::create([
            'nim' => '20258888',
            'name' => 'Valid User',
            'password' => Hash::make('supersecret'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        $response = $this->postJson('/api/login', [
            'nim' => $user->nim,
            'password' => 'supersecret'
        ]);

        $response->assertStatus(200);
        $response->assertJsonStructure(['user','token']);
        $this->assertEquals($user->nim, $response->json('user.nim'));
    }
}
