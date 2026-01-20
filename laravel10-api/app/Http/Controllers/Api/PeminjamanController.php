<?php

namespace App\Http\Controllers\Api;

use App\Models\Peminjaman;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\PeminjamanResource;
use Illuminate\Support\Facades\Validator;

class PeminjamanController extends Controller
{
    /**
     * index
     *
     * @return \Illuminate\Http\JsonResponse
     */
    
public function index()
{
    $peminjamans = Peminjaman::with(['siswa', 'buku'])->get();
    return response()->json([
        'data' => $peminjamans
    ]);
}

    /**
     * store
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'siswa_id'      => 'required',
            'buku_id'       => 'required',
            'tgl_pinjam'    => 'required|date',
            'tgl_kembali'   => 'required|date',
            'status'        => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $peminjaman = Peminjaman::create([
            'siswa_id'      => $request->siswa_id,
            'buku_id'       => $request->buku_id,
            'tgl_pinjam'    => $request->tgl_pinjam,
            'tgl_kembali'   => $request->tgl_kembali,
            'status'        => $request->status,
        ]);

        return new PeminjamanResource(true, 'Data Peminjaman Berhasil Ditambahkan!', $peminjaman);
    }

    /**
     * show
     */
    public function show($id)
    {
        $peminjaman = Peminjaman::find($id);

        if (!$peminjaman) {
            return response()->json([
                'success' => false,
                'message' => 'Data Peminjaman Tidak Ditemukan!'
            ], 404);
        }

        return new PeminjamanResource(true, 'Detail Data Peminjaman', $peminjaman);
    }

    /**
     * update
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'siswa_id'      => 'required',
            'buku_id'       => 'required',
            'tgl_pinjam'    => 'required|date',
            'tgl_kembali'   => 'required|date',
            'status'        => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $peminjaman = Peminjaman::find($id);

        if (!$peminjaman) {
            return response()->json([
                'success' => false,
                'message' => 'Data Peminjaman Tidak Ditemukan!'
            ], 404);
        }

        $peminjaman->update([
            'siswa_id'      => $request->siswa_id,
            'buku_id'       => $request->buku_id,
            'tgl_pinjam'    => $request->tgl_pinjam,
            'tgl_kembali'   => $request->tgl_kembali,
            'status'        => $request->status,
        ]);

        return new PeminjamanResource(true, 'Data Peminjaman Berhasil Diupdate!', $peminjaman);
    }

    /**
     * destroy
     */
    public function destroy($id)
    {
        $peminjaman = Peminjaman::find($id);

        if (!$peminjaman) {
            return response()->json([
                'success' => false,
                'message' => 'Data Peminjaman Tidak Ditemukan!'
            ], 404);
        }

        $peminjaman->delete();

        return new PeminjamanResource(true, 'Data Peminjaman Berhasil Dihapus!', null);
    }
}
