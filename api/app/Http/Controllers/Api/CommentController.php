<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CommentResource;
use App\Models\Comment;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/comment",
     *     summary="Get paginated list of comments",
     *     tags={"Comments"},
     *     @OA\Response(
     *         response=200,
     *         description="List of comments retrieved successfully"
     *     )
     * )
     */
    public function index()
    {
        $comment = Comment::latest()->paginate(5);
        return new CommentResource(true, 'List Data Comment', $comment);
    }

    /**
     * @OA\Get(
     *     path="/api/complaint/{id}/comments",
     *     summary="Get all comments for a complaint",
     *     tags={"Comments"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         description="Complaint ID",
     *         required=true,
     *         @OA\Schema(type="integer", example=1)
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="List of comments for complaint retrieved successfully"
     *     )
     * )
     */
    public function getComplaintComments($complaintId)
    {
        try {
            $comments = Comment::with('user')
                ->where('pengaduan_id', $complaintId)
                ->orderBy('created_at', 'desc')
                ->get();

            return response()->json([
                'success' => true,
                'message' => 'Data comments retrieved successfully',
                'data' => $comments
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve comments',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * @OA\Post(
     *     path="/api/complaint/{id}/comment",
     *     summary="Add comment to a complaint",
     *     tags={"Comments"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         description="Complaint ID",
     *         required=true,
     *         @OA\Schema(type="integer", example=1)
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"user_id","isi_komentar","is_admin"},
     *             @OA\Property(property="user_id", type="string", example="20210001"),
     *             @OA\Property(property="isi_komentar", type="string", example="Komentar baru"),
     *             @OA\Property(property="is_admin", type="boolean", example=false)
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Comment created successfully"
     *     ),
     *     @OA\Response(response=422, description="Validation error")
     * )
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'pengaduan_id'  => 'required|exists:complaints,id',
            'user_id'       => 'required|exists:users,nim',
            'isi_komentar'  => 'required',
            'is_admin'      => 'required|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $comment = Comment::create([
            'pengaduan_id'  => $request->pengaduan_id,
            'user_id'       => $request->user_id,
            'isi_komentar'  => $request->isi_komentar,
            'is_admin'      => $request->is_admin,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Data Comment Berhasil Ditambahkan!',
            'data' => $comment
        ], 201);
    }

    /**
     * @OA\Get(
     *     path="/api/comment/{id}",
     *     summary="Get single comment by ID",
     *     tags={"Comments"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         description="Comment ID",
     *         required=true,
     *         @OA\Schema(type="integer", example=5)
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Comment detail retrieved successfully"
     *     )
     * )
     */
    public function show($id) 
    { 
        $comment = Comment::find($id); 
        return new CommentResource(true, 'Detail Data Comment!', $comment); 
    } 

    /**
     * @OA\Put(
     *     path="/api/complaint/comment/{id}",
     *     summary="Update comment by ID",
     *     tags={"Comments"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         description="Comment ID",
     *         required=true,
     *         @OA\Schema(type="integer", example=5)
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"isi_komentar"},
     *             @OA\Property(property="isi_komentar", type="string", example="Komentar diperbarui")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Comment updated successfully"
     *     ),
     *     @OA\Response(response=422, description="Validation error")
     * )
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'isi_komentar'  => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $comment = Comment::find($id);

        $comment->update([
            'isi_komentar' => $request->isi_komentar
        ]);

        return new CommentResource(true, 'Data Comment Berhasil Diubah!', $comment);
    }

    /**
     * @OA\Delete(
     *     path="/api/complaint/comment/{id}",
     *     summary="Delete comment by ID",
     *     tags={"Comments"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         description="Comment ID",
     *         required=true,
     *         @OA\Schema(type="integer", example=5)
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Comment deleted successfully"
     *     )
     * )
     */
    public function destroy($id)
    {
        $comment = Comment::find($id);
        $comment->delete();

        return new CommentResource(true, 'Data Comment Berhasil Dihapus!', null);
    }
}
