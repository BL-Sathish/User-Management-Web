<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    /**
     * GET /api/users
     * Supports ?search=name&page=1&per_page=10
     */
    public function index(Request $request): JsonResponse
    {
        $perPage = (int) $request->input('per_page', 10);
        $perPage = $perPage > 0 && $perPage <= 100 ? $perPage : 10;

        $query = User::query()->with('addresses');

        if ($search = $request->input('search')) {
            $query->where('user_name', 'like', '%' . $search . '%');
        }

        $users = $query->orderBy('id', 'desc')->paginate($perPage);

        return response()->json([
            'status_code' => 200,
            'message' => 'Users list',
            'data' => [
                'data' => UserResource::collection($users->items()),
                'current_page' => $users->currentPage(),
                'last_page' => $users->lastPage(),
                'per_page' => $users->perPage(),
                'total' => $users->total(),
            ],
        ]);
    }

    /**
     * POST /api/users
     */
    public function store(StoreUserRequest $request): JsonResponse
    {
        $user = DB::transaction(function () use ($request) {
            $user = User::create($request->only(['user_name', 'mobile', 'dob', 'gender']));

            foreach ($request->input('addresses', []) as $address) {
                $user->addresses()->create($address);
            }

            return $user->load('addresses');
        });

        return response()->json([
            'status_code' => 201,
            'message' => 'User created successfully',
            'data' => new UserResource($user),
        ], 201);
    }

    /**
     * GET /api/users/{user}
     */
    public function show(User $user): JsonResponse
    {
        return response()->json([
            'status_code' => 200,
            'message' => 'User details',
            'data' => new UserResource($user->load('addresses')),
        ]);
    }

    /**
     * PUT /api/users/{user}
     */
    public function update(UpdateUserRequest $request, User $user): JsonResponse
    {
        DB::transaction(function () use ($request, $user) {
            $user->update($request->only(['user_name', 'mobile', 'dob', 'gender']));

            if ($request->has('addresses')) {
                $user->addresses()->delete();
                foreach ($request->input('addresses', []) as $address) {
                    $user->addresses()->create($address);
                }
            }
        });

        return response()->json([
            'status_code' => 200,
            'message' => 'User updated successfully',
            'data' => new UserResource($user->fresh('addresses')),
        ]);
    }

    /**
     * DELETE /api/users/{user}
     */
    public function destroy(User $user): JsonResponse
    {
        $user->delete();

        return response()->json([
            'status_code' => 200,
            'message' => 'User deleted successfully',
            'data' => null,
        ]);
    }
}
