<?php

namespace App\Http\Controllers\Api;

use App\Models\Siswa;
use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\SiswaResource;
use Illuminate\Support\Facades\Validator;

class SiswaController extends Controller
{
    public function index()
    {
        $siswas = Siswa::latest()->paginate(5);
        return new SiswaResource(true, 'List Data Siswas', $siswas);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nama'           => 'required',
            'kelas'          => 'required',
            'alamat'         => 'required',
            'telepon'        => 'required',
            'tempat_lahir'   => 'required',
            'tanggal_lahir'  => 'required|date',
            'nis'            => 'required',
            'email'          => 'required|email',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $siswa = Siswa::create([
            'nama'          => $request->nama,
            'kelas'         => $request->kelas,
            'alamat'        => $request->alamat,
            'telepon'       => $request->telepon,
            'tempat_lahir'  => $request->tempat_lahir,
            'tanggal_lahir' => Carbon::parse($request->tanggal_lahir)->format('Y-m-d'),
            'nis'           => $request->nis,
            'email'         => $request->email,
        ]);

        return new SiswaResource(true, 'Data Siswa Berhasil Ditambahkan!', $siswa);
    }

    public function show($id)
    {
        $siswa = Siswa::find($id);
        return new SiswaResource(true, 'Detail Data Siswa!', $siswa);
    }

    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'nama'           => 'required',
            'kelas'          => 'required',
            'alamat'         => 'required',
            'telepon'        => 'required',
            'tempat_lahir'   => 'required',
            'tanggal_lahir'  => 'required|date',
            'nis'            => 'required',
            'email'          => 'required|email',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $siswa = Siswa::find($id);
        if (!$siswa) {
            return response()->json([
                'success' => false,
                'message' => 'Data Siswa tidak ditemukan',
            ], 404);
        }

        $siswa->update([
            'nama'          => $request->nama,
            'kelas'         => $request->kelas,
            'alamat'        => $request->alamat,
            'telepon'       => $request->telepon,
            'tempat_lahir'  => $request->tempat_lahir,
            'tanggal_lahir' => Carbon::parse($request->tanggal_lahir)->format('Y-m-d'),
            'nis'           => $request->nis,
            'email'         => $request->email,
        ]);

        return new SiswaResource(true, 'Data Siswa Berhasil Diubah!', $siswa);
    }


    public function destroy($id)
    {
        $siswa = Siswa::find($id);
        $siswa->delete();

        return new SiswaResource(true, 'Data Siswa Berhasil Dihapus!', null);
    }
}
