<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\UploadedFile;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class RegisterTest extends TestCase
{
    use RefreshDatabase;

    public function test_register_memerlukan_field()
    {
        $response = $this->post('/api/users', []);

        $response->assertStatus(422)
            ->assertJsonStructure([
                'name', 'nim', 'password'
            ]);
    }

    public function test_register_dengan_nim_duplikat_mengembalikan_error_validasi()
    {
        // create existing user without factory
        User::create([
            'nim' => '2025001',
            'name' => 'Existing',
            'password' => Hash::make('existingpass'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        Storage::fake('public');
        $file = UploadedFile::fake()->create('avatar.jpg', 100, 'image/jpeg');

        $payload = [
            'image' => $file,
            'name' => 'Test User',
            'nim' => '2025001',
            'password' => 'password123',
            'role' => 'mahasiswa',
        ];

        $response = $this->post('/api/users', $payload);

        $response->assertStatus(409)
            ->assertJson(['message' => 'NIM sudah digunakan']);
    }

        public function test_register_tanpa_gambar_menggunakan_default()
        {
            // no image provided
            $payload = [
                'name' => 'No Image',
                'nim' => '2025005',
                'password' => 'longenough',
                'role' => 'mahasiswa',
            ];

            $response = $this->post('/api/users', $payload);
            $response->assertStatus(201)
                ->assertJson(['success' => true]);

            $this->assertDatabaseHas('users', [
                'nim' => '2025005',
                'image' => 'default.jpg',
            ]);
        }

    public function test_register_gagal_karena_file_bukan_gambar()
    {
        Storage::fake('public');
        $file = UploadedFile::fake()->create('document.pdf', 100, 'application/pdf');

        $payload = [
            'image' => $file,
            'name' => 'Doc User',
            'nim' => '2025003',
            'password' => 'password123',
            'role' => 'mahasiswa',
        ];
        $response = $this->post('/api/users', $payload);

        $response->assertStatus(422)
            ->assertJsonStructure(['image']);
    }

    public function test_register_gagal_password_tidak_mencapai_minimal()
    {
        Storage::fake('public');
        $file = UploadedFile::fake()->create('avatar.jpg', 100, 'image/jpeg');

        $payload = [
            'image' => $file,
            'name' => 'Short Pass',
            'nim' => '2025004',
            'password' => 'short',
            'role' => 'mahasiswa',
        ];

        $response = $this->post('/api/users', $payload);

        $response->assertStatus(422)
            ->assertJsonStructure(['password']);
    }

    public function test_register_berhasil_menyimpan_user_dan_gambar()
    {
        Storage::fake('public');
        $file = UploadedFile::fake()->create('avatar.jpg', 100, 'image/jpeg');

        $payload = [
            'image' => $file,
            'name' => 'Alice Example',
            'nim' => '2025002',
            'password' => 'secret123',
            'role' => 'mahasiswa',
        ];

        $response = $this->post('/api/users', $payload);

        $response->assertStatus(201)
            ->assertJson(['success' => true]);

        $this->assertDatabaseHas('users', [
            'nim' => '2025002',
            'name' => 'Alice Example',
        ]);

        $this->assertTrue(Storage::disk('public')->exists('posts/' . $file->hashName()));
    }
}
