<?php 

namespace App\Http\Controllers\Api; 

use App\Http\Controllers\Controller;
use App\Http\Resources\ComplaintResource;
use App\Models\Complaint;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\Request;

class ComplaintController extends Controller 
{     
    /**
     * @OA\Get(
     *     path="/api/complaint",
     *     summary="Get list of complaints",
     *     tags={"Complaints"},
     *     @OA\Response(
     *         response=200,
     *         description="List Data Complaint"
     *     )
     * )
     */
    public function index() 
    { 
        $complaint = Complaint::with('user')->latest()->paginate(); 
        return new ComplaintResource(true, 'List Data Complaint', $complaint); 
    } 

    /**
     * @OA\Post(
     *     path="/api/complaint",
     *     summary="Create new complaint",
     *     tags={"Complaints"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\MediaType(
     *             mediaType="multipart/form-data",
     *             @OA\Schema(
     *                 required={"user_id","judul","deskripsi","status","kategori"},
     *                 @OA\Property(property="user_id", type="string", example="2023012345"),
     *                 @OA\Property(property="judul", type="string", example="Lampu Jalan Mati"),
     *                 @OA\Property(property="deskripsi", type="string", example="Lampu jalan di RT 2 RW 5 mati sudah 1 minggu."),
     *                 @OA\Property(property="status", type="string", example="unanswered"),
     *                 @OA\Property(property="kategori", type="string", example="Fasilitas Umum"),
     *                 @OA\Property(property="foto_bukti", type="string", format="binary", description="Photo evidence (optional)"),
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Data Complaint Berhasil Ditambahkan"
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation Error"
     *     )
     * )
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'user_id'           => 'required|exists:users,nim',       
            'judul'             => 'required|string',                 
            'deskripsi'         => 'required|string',                
            'status'            => 'required|string',            
            'kategori'          => 'required|string',
            'lokasi'            => 'nullable|string',
            'tanggal_kejadian'  => 'nullable|string',
            'foto_bukti'        => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120', // Max 5MB
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $data = [
            'user_id'          => $request->user_id,   
            'judul'            => $request->judul,     
            'deskripsi'        => $request->deskripsi,  
            'status'           => $request->status,   
            'kategori'         => $request->kategori,
            'lokasi'           => $request->lokasi,
            'tanggal_kejadian' => $request->tanggal_kejadian,
        ];

        // Handle photo upload
        if ($request->hasFile('foto_bukti')) {
            $file = $request->file('foto_bukti');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('complaints/photos', $filename, 'public');
            $data['foto_bukti'] = $path;
        }

        $complaint = Complaint::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Data Complaint Berhasil Ditambahkan!',
            'data' => $complaint
        ], 201);
    }

    /**
     * @OA\Get(
     *     path="/api/complaint/{id}",
     *     summary="Get complaint detail",
     *     tags={"Complaints"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         description="Complaint ID",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Detail Data Complaint"
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Complaint not found"
     *     )
     * )
     */
    public function show($id) 
    { 
        $complaint = Complaint::with('user')->find($id); 
        
        if (!$complaint) {
            return response()->json([
                'success' => false,
                'message' => 'Complaint not found'
            ], 404);
        }
        
        return new ComplaintResource(true, 'Detail Data Complaint!', $complaint); 
    } 

    /**
     * @OA\Post(
     *     path="/api/complaint/{id}",
     *     summary="Update complaint",
     *     tags={"Complaints"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         description="Complaint ID",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\MediaType(
     *             mediaType="multipart/form-data",
     *             @OA\Schema(
     *                 @OA\Property(property="_method", type="string", example="PUT", description="Method spoofing for file upload"),
     *                 @OA\Property(property="judul", type="string", example="Lampu Jalan Mati di RT 2"),
     *                 @OA\Property(property="deskripsi", type="string", example="Lampu jalan mati sudah 2 minggu."),
     *                 @OA\Property(property="status", type="string", example="answered"),
     *                 @OA\Property(property="kategori", type="string", example="Fasilitas Umum"),
     *                 @OA\Property(property="foto_bukti", type="string", format="binary", description="New photo evidence (optional)"),
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Data Complaint Berhasil Diubah"
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation Error"
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Complaint not found"
     *     )
     * )
     */
    public function update(Request $request, $id)
    {
        $complaint = Complaint::find($id);
        
        if (!$complaint) {
            return response()->json([
                'success' => false,
                'message' => 'Complaint not found'
            ], 404);
        }

        // Check if it's a status-only update
        if ($request->has('status') && count($request->except(['_method'])) === 1) {
            $validator = Validator::make($request->all(), [
                'status' => 'required|string|in:unanswered,answered',
            ]);

            if ($validator->fails()) {
                return response()->json($validator->errors(), 422);
            }

            $complaint->update(['status' => $request->status]);
        } else {
            // Full update validation
            $validator = Validator::make($request->all(), [
                'judul'      => 'required|string',
                'deskripsi'  => 'required|string',
                'status'     => 'required|string|in:unanswered,answered',
                'kategori'   => 'required|string',
                'foto_bukti' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120', // Max 5MB
            ]);

            if ($validator->fails()) {
                return response()->json($validator->errors(), 422);
            }

            $data = [
                'judul'     => $request->judul,
                'deskripsi' => $request->deskripsi,
                'status'    => $request->status,
                'kategori'  => $request->kategori,
            ];

            // Handle new photo upload
            if ($request->hasFile('foto_bukti')) {
                // Delete old photo if exists
                if ($complaint->foto_bukti && Storage::disk('public')->exists($complaint->foto_bukti)) {
                    Storage::disk('public')->delete($complaint->foto_bukti);
                }

                // Store new photo
                $file = $request->file('foto_bukti');
                $filename = time() . '_' . $file->getClientOriginalName();
                $path = $file->storeAs('complaints/photos', $filename, 'public');
                $data['foto_bukti'] = $path;
            }

            $complaint->update($data);
        }

        return new ComplaintResource(true, 'Data Complaint Berhasil Diubah!', $complaint);
    }

    /**
     * @OA\Delete(
     *     path="/api/complaint/{id}",
     *     summary="Delete complaint",
     *     tags={"Complaints"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         description="Complaint ID",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Data Complaint Berhasil Dihapus"
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Complaint not found"
     *     )
     * )
     */
    public function destroy($id)
    {
        $complaint = Complaint::find($id);
        if (!$complaint) {
            return response()->json([
                'success' => false,
                'message' => 'Complaint not found'
            ], 404);
        }

        // Photo will be automatically deleted by the model's boot method
        $complaint->delete();
        return new ComplaintResource(true, 'Data Complaint Berhasil Dihapus!', null);
    }
}