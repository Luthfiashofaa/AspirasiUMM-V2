<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\UploadedFile;
use App\Models\Complaint;
use App\Models\User;

class ComplaintValidationTest extends TestCase
{
    use RefreshDatabase;
    /**
     * Test that creating a complaint without required fields returns 422
     */
    public function test_validasi_field_wajib_pada_store(): void
    {
        $response = $this->postJson('/api/complaint', []);

        $response->assertStatus(422);

        // Controller returns raw validator errors (associative array of field => [messages])
        $response->assertJsonStructure([
            'user_id',
            'judul',
            'deskripsi',
            'status',
            'kategori',
        ]);
    }

    public function test_gagal_store_jika_user_tidak_ada()
    {
        Storage::fake('public');

        $payload = [
            'user_id' => '99999999', // not existing
            'judul' => 'Test',
            'deskripsi' => 'Desc',
            'status' => 'unanswered',
            'kategori' => 'Lainnya',
        ];

        $response = $this->postJson('/api/complaint', $payload);
        $response->assertStatus(422)
            ->assertJsonStructure(['user_id']);
    }

    public function test_gagal_store_jika_file_bukan_gambar()
    {
        Storage::fake('public');

        $user = User::create([
            'nim' => '20260001',
            'name' => 'User',
            'password' => bcrypt('password'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        $file = UploadedFile::fake()->create('doc.pdf', 100, 'application/pdf');

        $payload = [
            'user_id' => $user->nim,
            'judul' => 'Test',
            'deskripsi' => 'Desc',
            'status' => 'unanswered',
            'kategori' => 'Lainnya',
            'foto_bukti' => $file,
        ];

        $response = $this->post('/api/complaint', $payload);
        $response->assertStatus(422)
            ->assertJsonStructure(['foto_bukti']);
    }

    public function test_gagal_store_jika_file_terlalu_besar()
    {
        Storage::fake('public');

        $user = User::create([
            'nim' => '20260002',
            'name' => 'User2',
            'password' => bcrypt('password'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        // create a 6MB file (size in KB)
        $file = UploadedFile::fake()->create('big.jpg', 6000, 'image/jpeg');

        $payload = [
            'user_id' => $user->nim,
            'judul' => 'Test',
            'deskripsi' => 'Desc',
            'status' => 'unanswered',
            'kategori' => 'Lainnya',
            'foto_bukti' => $file,
        ];

        $response = $this->post('/api/complaint', $payload);
        $response->assertStatus(422)
            ->assertJsonStructure(['foto_bukti']);
    }

    public function test_berhasil_store_dengan_dan_tanpa_gambar()
    {
        Storage::fake('public');

        $user = User::create([
            'nim' => '20260003',
            'name' => 'User3',
            'password' => bcrypt('password'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        // without image
        $payload = [
            'user_id' => $user->nim,
            'judul' => 'No Image',
            'deskripsi' => 'Desc',
            'status' => 'unanswered',
            'kategori' => 'Lainnya',
        ];

        $response = $this->post('/api/complaint', $payload);
        $response->assertStatus(201)
            ->assertJsonStructure(['success','message','data']);

        $data = $response->json('data');
        $this->assertDatabaseHas('complaints', ['id' => $data['id'], 'user_id' => $user->nim]);

        // with image
        $file = UploadedFile::fake()->create('evidence.jpg', 120, 'image/jpeg');
        $payload['foto_bukti'] = $file;

        $response2 = $this->post('/api/complaint', $payload);
        $response2->assertStatus(201)
            ->assertJsonStructure(['success','message','data']);

        $data2 = $response2->json('data');
        $this->assertDatabaseHas('complaints', ['id' => $data2['id'], 'user_id' => $user->nim]);
        $this->assertTrue(Storage::disk('public')->exists($data2['foto_bukti']));
    }

    public function test_show_index_dan_not_found()
    {
        Storage::fake('public');

        $user = User::create([
            'nim' => '20260004',
            'name' => 'User4',
            'password' => bcrypt('password'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        $payload = [
            'user_id' => $user->nim,
            'judul' => 'Show Test',
            'deskripsi' => 'Desc',
            'status' => 'unanswered',
            'kategori' => 'Lainnya',
        ];

        $created = $this->post('/api/complaint', $payload)->json('data');

        // index
        $idx = $this->get('/api/complaint');
        // ComplaintResource wraps the paginator inside the top-level 'data' key
        // paginator details may vary; ensure we at least have the list under data.data
        $idx->assertStatus(200)->assertJsonStructure(['data' => ['data']]);

        // show
        $show = $this->get('/api/complaint/' . $created['id']);
        $show->assertStatus(200)->assertJsonStructure(['data']);

        // not found
        $not = $this->get('/api/complaint/999999');
        $not->assertStatus(404);
    }

    public function test_update_status_saja_dan_update_lengkap()
    {
        Storage::fake('public');

        $user = User::create([
            'nim' => '20260005',
            'name' => 'User5',
            'password' => bcrypt('password'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        $create = $this->post('/api/complaint', [
            'user_id' => $user->nim,
            'judul' => 'To Update',
            'deskripsi' => 'Desc',
            'status' => 'unanswered',
            'kategori' => 'Lainnya',
        ])->json('data');

        // status-only valid
        $resp = $this->post('/api/complaint/' . $create['id'], ['status' => 'answered', '_method' => 'PUT']);
        $resp->assertStatus(200)->assertJsonStructure(['data']);

        // status-only invalid
        $resp2 = $this->post('/api/complaint/' . $create['id'], ['status' => 'invalid', '_method' => 'PUT']);
        $resp2->assertStatus(422)->assertJsonStructure(['status']);

        // full update with new image
        $file = UploadedFile::fake()->create('new.jpg', 120, 'image/jpeg');
        $payload = [
            'judul' => 'Updated',
            'deskripsi' => 'Updated desc',
            'status' => 'answered',
            'kategori' => 'Other',
            'foto_bukti' => $file,
            '_method' => 'PUT',
        ];

        $resp3 = $this->post('/api/complaint/' . $create['id'], $payload);
        $resp3->assertStatus(200)->assertJsonStructure(['data']);
        $updated = $resp3->json('data');
        $this->assertTrue(Storage::disk('public')->exists($updated['foto_bukti']));
    }

    public function test_hapus_complaint()
    {
        Storage::fake('public');

        $user = User::create([
            'nim' => '20260006',
            'name' => 'User6',
            'password' => bcrypt('password'),
            'image' => 'default.jpg',
            'role' => 'mahasiswa',
        ]);

        $file = UploadedFile::fake()->create('del.jpg', 120, 'image/jpeg');

        $create = $this->post('/api/complaint', [
            'user_id' => $user->nim,
            'judul' => 'To Delete',
            'deskripsi' => 'Desc',
            'status' => 'unanswered',
            'kategori' => 'Lainnya',
            'foto_bukti' => $file,
        ])->json('data');

        $this->assertDatabaseHas('complaints', ['id' => $create['id']]);

        $del = $this->delete('/api/complaint/' . $create['id']);
        $del->assertStatus(200);

        $this->assertDatabaseMissing('complaints', ['id' => $create['id']]);
    }
}
