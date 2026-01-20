<?php

namespace App\Http\Controllers\Api;

use App\Models\Kategori;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\KategoriResource;
use Illuminate\Support\Facades\Validator;

class KategoriController extends Controller
{
    /**
     * index
     *
     * @return void
     */
    public function index()
    {
        //get all kategori
        $kategoris = Kategori::latest()->paginate(5);

        //return collection of kategori as a resource
        return new KategoriResource(true, 'List Data Kategori', $kategoris);
    }

    /**
     * store
     *
     * @param  mixed $request
     * @return void
     */
    public function store(Request $request)
    {
        //define validation rules
        $validator = Validator::make($request->all(), [
            'jenis_buku'     => 'required|string|max:255',
        ]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //create kategori
        $kategori = Kategori::create([
            'jenis_buku'     => $request->jenis_buku,
        ]);

        //return response
        return new KategoriResource(true, 'Data Kategori Berhasil Ditambahkan!', $kategori);
    }

    /**
     * show
     *
     * @param  mixed $post
     * @return void
     */
    public function show($id)
    {
        //find post by ID
        $kategori = Kategori::find($id);

        //return single post as a resource
        return new KategoriResource(true, 'Detail Data Kategori!', $kategori);
    }

    /**
     * update
     *
     * @param  mixed $request
     * @param  mixed $post
     * @return void
     */
    public function update(Request $request, $id)
    {
        //define validation rules
        $validator = Validator::make($request->all(), [
            'jenis_buku' => 'required|string|max:255',
]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //find kategori by ID
        $kategori = Kategori::find($id);

           if (!$kategori) {
            return response()->json(['message' => 'Kategori not found'], 404);
        }

           $kategori->update([
            'jenis_buku' => $request->jenis_buku,
        ]);

        return new KategoriResource(true, 'Data Kategori Berhasil Diubah!', $kategori);
    }

    /**
     * destroy
     *
     * @param  mixed $post
     * @return void
     */

        public function destroy($id)
    {

        $kategori = Kategori::find($id);

        $kategori->delete();

        return new KategoriResource(true, 'Data Kategori Berhasil Dihapus!', null);
    }
}

