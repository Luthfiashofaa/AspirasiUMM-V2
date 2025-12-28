<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class UserController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/users",
     *     summary="Get list of users",
     *     tags={"Users"},
     *     @OA\Response(
     *         response=200,
     *         description="List Data User"
     *     )
     * )
     */
    public function index()
    {
        $user = User::latest()->paginate(5);
        return new UserResource(true, 'List Data User', $user);
    }

    /**
     * @OA\Post(
     *     path="/api/users",
     *     summary="Register a new user",
     *     tags={"Users"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\MediaType(
     *             mediaType="multipart/form-data",
     *             @OA\Schema(
     *                 required={"name","nim","password","role","image"},
     *                 @OA\Property(property="name", type="string", example="John Doe"),
     *                 @OA\Property(property="nim", type="string", example="20231001"),
     *                 @OA\Property(property="password", type="string", example="password123"),
     *                 @OA\Property(property="role", type="string", example="mahasiswa"),
     *                 @OA\Property(
     *                     property="image",
     *                     type="string",
     *                     format="binary",
     *                     description="Upload user profile image"
     *                 )
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="User successfully registered"
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error"
     *     )
     * )
     */

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'name'     => 'required',
            'nim'   => 'required|unique:users',
            'password'   => 'required|min:8',
            'role'   => 'required',
        ]);

        if ($validator->fails()) {
            // inspect which rule failed so we only return 409 for unique constraint
            $failed = $validator->failed();
            if (isset($failed['nim']['Unique'])) {
                return response()->json(['message' => 'NIM sudah digunakan'], 409);
            }

            return response()->json($validator->errors(), 422);
        }

        $imageName = 'default.jpg';
        if ($request->hasFile('image')) {
            $image = $request->file('image');
            // store on the public disk under posts/ so tests can fake the 'public' disk
            Storage::disk('public')->putFileAs('posts', $image, $image->hashName());
            $imageName = $image->hashName();
        }

        $user = User::create([
            'image'     => $imageName,
            'name'     => $request->name,
            'nim'   => $request->nim,
            'password'   => Hash::make($request->password),
            'role'   => $request->role,

        ]);

        Log::info('Password received:', ['password' => $request->password]);

        return response()->json([
            'success' => true,
            'message' => 'User successfully registered!',
            'data' => $user,
        ], 201);
    }
   
    /**
     * @OA\Get(
     *     path="/api/users/{nim}",
     *     summary="Get user detail by NIM",
     *     tags={"Users"},
     *     @OA\Parameter(
     *         name="nim",
     *         in="path",
     *         required=true,
     *         description="NIM of the user",
     *         @OA\Schema(type="string", example="20231001")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="User detail"
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="User not found"
     *     )
     * )
     */
    public function show($nim)
    {
        $user = User::where('nim', $nim)->first();
        
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'User not found!',
            ], 404);
        }

        return new UserResource(true, 'Detail Data User!', $user);
    }
}
