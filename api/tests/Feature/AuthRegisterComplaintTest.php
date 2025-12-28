<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AuthRegisterComplaintTest extends TestCase
{
    use RefreshDatabase;

    public function test_register_creates_user_and_stores_image()
    {
        Storage::fake('public');

        // Use create() to avoid GD extension requirement from ->image()
        $file = UploadedFile::fake()->create('avatar.jpg', 100, 'image/jpeg');

        // Use multipart POST when sending files (not JSON)
        $response = $this->post('/api/users', [
            'name' => 'Test User',
            'nim' => '20250001',
            'password' => 'secret123',
            'role' => 'mahasiswa',
            'image' => $file,
        ]);

        $response->assertStatus(201);
        $response->assertJsonStructure(['success','message','data']);

        // Assert the user exists in database
        $this->assertDatabaseHas('users', [
            'nim' => '20250001',
            'name' => 'Test User',
        ]);

        $user = User::where('nim','20250001')->first();
        $this->assertNotNull($user->image);
        // The User model has an accessor that returns a full URL; compare against the raw stored value
        $this->assertEquals($file->hashName(), $user->getRawOriginal('image'));
    }

    public function test_login_with_valid_credentials_returns_token()
    {
        // create user
        $user = User::create([
            'nim' => '20250002',
            'name' => 'Login User',
            'password' => Hash::make('mypassword'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        $response = $this->postJson('/api/login', [
            'nim' => '20250002',
            'password' => 'mypassword',
        ]);

        $response->assertStatus(200);
        $response->assertJsonStructure(['user','token']);
    }

    public function test_create_complaint_requires_user_and_can_store_photo()
    {
        Storage::fake('public');

        // create user
        $user = User::create([
            'nim' => '20250003',
            'name' => 'Complaint User',
            'password' => Hash::make('pass1234'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        // Avoid GD dependency
        $file = UploadedFile::fake()->create('evidence.jpg', 150, 'image/jpeg');

        // Use multipart POST for file upload
        $response = $this->post('/api/complaint', [
            'user_id' => $user->nim,
            'judul' => 'Test Complaint',
            'deskripsi' => 'Something is broken',
            'status' => 'unanswered',
            'kategori' => 'Fasilitas',
            'foto_bukti' => $file,
        ]);

        $response->assertStatus(201);
        $response->assertJsonStructure(['success','message','data']);

        $complaint = $response->json('data');
        $this->assertArrayHasKey('id', $complaint);

        // Fetch complaint from DB to inspect raw stored path and assert file exists on faked disk
        $dbComplaint = \App\Models\Complaint::find($complaint['id']);
        $this->assertNotNull($dbComplaint);
        $this->assertTrue(Storage::disk('public')->exists($dbComplaint->getRawOriginal('foto_bukti')));
    }
}
