<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{

    /**
 * @OA\Post(
 *     path="/api/login",
 *     summary="Login user",
 *     tags={"Auth"},
 *     @OA\RequestBody(
 *         required=true,
 *         @OA\JsonContent(
 *             required={"nim","password"},
 *             @OA\Property(property="nim", type="string", example="20210001"),
 *             @OA\Property(property="password", type="string", example="12345678")
 *         )
 *     ),
 *     @OA\Response(
 *         response=200,
 *         description="Successful login",
 *         @OA\JsonContent(
 *             @OA\Property(property="user", type="object"),
 *             @OA\Property(property="token", type="string", example="1|Xasd123...token_sanctum...")
 *         )
 *     ),
 *     @OA\Response(response=401, description="Invalid credentials")
 * )
 */
    public function login(Request $request)
    {
        try {
            $request->validate([
                'nim' => 'required|string',
                'password' => 'required|string'
            ]);

            $user = User::where('nim', $request->nim)->first();

            if (!$user || !Hash::check($request->password, $user->password)) {
                return response()->json([
                    'message' => 'Invalid credentials'
                ], 401);
            }

            $token = $user->createToken('auth-token')->plainTextToken;

            return response()->json([
                'user' => $user,
                'token' => $token
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            // Return validation errors with 422 so tests and clients receive proper feedback
            return response()->json($e->errors(), 422);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Server error occurred',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
    
