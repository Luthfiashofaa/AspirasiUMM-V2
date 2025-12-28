<?php

namespace App\Http\Controllers\Api;

use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use App\Models\Faq;
use App\Http\Controllers\Controller;
use App\Http\Resources\FaqResource;

class FaqController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/faqs",
     *     summary="Get list of FAQs",
     *     tags={"FAQs"},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation"
     *     )
     * )
     */
    public function index()
    {
        $posts = Faq::latest()->paginate(5);
        return new FaqResource(true, 'List Data FAQs', $posts);
    }

    /**
     * @OA\Post(
     *     path="/api/faqs",
     *     summary="Create new FAQ",
     *     tags={"FAQs"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"question","answer"},
     *             @OA\Property(property="question", type="string", example="Apa itu Laravel?"),
     *             @OA\Property(property="answer", type="string", example="Laravel adalah framework PHP.")
     *         )
     *     ),
     *     @OA\Response(response=201, description="FAQ created successfully"),
     *     @OA\Response(response=422, description="Validation error")
     * )
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'question' => 'required',
            'answer'   => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $post = Faq::create([
            'question' => $request->question,
            'answer'   => $request->answer,
        ]);

        return new FaqResource(true, 'FAQ created successfully', $post);
    }

    /**
     * @OA\Get(
     *     path="/api/faqs/{id}",
     *     summary="Get FAQ by ID",
     *     tags={"FAQs"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(response=200, description="FAQ detail"),
     *     @OA\Response(response=404, description="FAQ not found")
     * )
     */
    public function show($id) 
    { 
        $post = Faq::find($id); 
        return new FaqResource(true, 'Detail FAQ', $post); 
    } 

    /**
     * @OA\Put(
     *     path="/api/faqs/{id}",
     *     summary="Update FAQ",
     *     tags={"FAQs"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"question","answer"},
     *             @OA\Property(property="question", type="string", example="Apa itu PHP?"),
     *             @OA\Property(property="answer", type="string", example="PHP adalah bahasa pemrograman web.")
     *         )
     *     ),
     *     @OA\Response(response=200, description="FAQ updated successfully"),
     *     @OA\Response(response=422, description="Validation error")
     * )
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'question' => 'required',
            'answer'   => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $post = Faq::find($id);
        $post->update([
            'question' => $request->question,
            'answer'   => $request->answer,
        ]);

        return new FaqResource(true, 'FAQ updated successfully', $post);
    }

    /**
     * @OA\Delete(
     *     path="/api/faqs/{id}",
     *     summary="Delete FAQ",
     *     tags={"FAQs"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(response=200, description="FAQ deleted successfully"),
     *     @OA\Response(response=404, description="FAQ not found")
     * )
     */
    public function destroy($id)
    {
        $faq = Faq::find($id);
        $faq->delete();
        return new FaqResource(true, 'FAQ deleted successfully', null);
    }
}
