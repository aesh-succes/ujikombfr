<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index()
    {
        // Ambil semua data user (banyak data)
        $users = User::latest()->paginate(5);
        return new UserResource(true, 'List Data Users', $users);
    }

    public function store(Request $request)
{
    $validator = Validator::make($request->all(), [
        'name'     => 'required',
        'email'    => 'required|email|unique:users,email',
        'password' => 'required|min:6',
        'role'     => 'nullable|in:admin,siswa',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'success' => false,
            'message' => 'Validasi gagal',
            'data'    => $validator->errors()
        ], 422);
    }

    $input = $request->all();
    $input['password'] = Hash::make($input['password']);
    $user = User::create($input);

    return response()->json([
        'success' => true,
        'message' => 'User Berhasil Disimpan',
        'data'    => [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
            'token' => $user->createToken('authToken')->plainTextToken
        ]
    ], 201);
}

   public function show($id)
{
    $user = User::find($id);

    if (!$user) {
        return response()->json([
            'success' => false,
            'message' => 'User tidak ditemukan',
            'data' => null
        ], 404);
    }

    return response()->json([
        'success' => true,
        'message' => 'Detail Data User',
        'data' => [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role
        ]
    ], 200);
}


   public function update(Request $request, $id)
{
    // Validasi input
    $validator = Validator::make($request->all(), [
        'name'     => 'required|string|max:255',
        'email'    => 'required|email|unique:users,email,' . $id,
        'password' => 'nullable|min:6',
        'role'     => 'required|in:admin,siswa',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'success' => false,
            'message' => 'Ada kesalahan',
            'data'    => $validator->errors()
        ], 422);
    }

    // Cari user
    $user = User::find($id);
    if (!$user) {
        return response()->json([
            'success' => false,
            'message' => 'User tidak ditemukan',
            'data'    => null
        ], 404);
    }

    // Update data user
    $user->update([
        'name'     => $request->name,
        'email'    => $request->email,
        'password' => $request->password ? bcrypt($request->password) : $user->password,
        'role'     => $request->role,
    ]);

    // Return response
    return response()->json([
        'success' => true,
        'message' => 'Data User Berhasil Diubah!',
        'data'    => [
            'id'    => $user->id,
            'name'  => $user->name,
            'email' => $user->email,
            'role'  => $user->role
        ]
    ]);
}

public function destroy(User $user)
{
    $user->delete();

    return response()->json([
        'success' => true,
        'message' => 'User Berhasil Dihapus',
        'data'    => null
    ]);
}
}