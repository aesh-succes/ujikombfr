<?php
namespace App\Http\Controllers\Api;


use App\Models\Buku;
use App\Models\Kategori;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\BukuResource;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class BukuController extends Controller
{
    /**
     * index
     *
     * @return void
     */
    public function index()
    {
        $bukus = Buku::with('Kategori')->latest()->paginate(5);

        //return collection of posts as a resource
        return new BukuResource(true, 'List Data Bukus', $bukus);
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
            'image'     => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'judul'     => 'required',
            'pengarang'   => 'required',
            'penerbit'   => 'required',
            'stok'   => 'required',
            'tahun_terbit'   => 'required',
            'kode_buku'   => 'required',
            'isbn'   => 'required',
            'kategori_id'   => 'required',

        ]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //upload image
        $image = $request->file('image');
        $image->storeAs('public/bukus', $image->hashName());

        //create post
        $buku = Buku::create([
            'image'     => $image->hashName(),
            'judul'     => $request->judul,
            'pengarang'   => $request->pengarang,
            'penerbit'   => $request->penerbit,
            'stok'   => $request->stok,
            'tahun_terbit'   => $request->tahun_terbit,
            'kode_buku'   => $request->kode_buku,
            'isbn'   => $request->isbn,
            'kategori_id'   => $request->kategori_id,
        ]);

        //return response
        return new  BukuResource(true, 'Data Buku Berhasil Ditambahkan!', $buku);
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
        $buku = Buku::find($id);

        if (!$buku) {
            return response()->json([
                'success' => false,
                'message' => 'Data Buku Tidak Ditemukan!',
            ], 404);
        }

        //return single post as a resource
        return new BukuResource(true, 'Detail Data Buku!', $buku);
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
        $buku = Buku::find($id);

        if (!$buku) {
            return response()->json([
                'success' => false,
                'message' => 'Data Buku Tidak Ditemukan!',
            ], 404);
        }
        
        //define validation rules
        $validator = Validator::make($request->all(), [
            'judul'     => 'required',
            'pengarang'   => 'required',
            'penerbit'     => 'required',
            'stok'     => 'required',
            'tahun_terbit'     => 'required',
            'kode_buku'     => 'required',
            'isbn'     => 'required',
            'kategori_id'     => 'required',
        ]);

        //check if validation fails
        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        //find post by ID
        $buku = Buku::find($id);

        //check if image is not empty
        if ($request->hasFile('image')) {

            //upload image
            $image = $request->file('image');
            $image->storeAs('public/bukus', $image->hashName());

            //delete old image
            Storage::delete('public/bukus/'.basename($buku->image));

            //update post with new image
            $buku->update([
                'image'     => $image->hashName(),
                'judul'     => $request->judul,
                'pengarang'   => $request->pengarang,
                'penerbit'     => $request->penerbit,
                'stok'     => $request->stok,
                'tahun_terbit'     => $request->tahun_terbit,
                'kode_buku'     => $request->kode_buku,
                'isbn'     => $request->isbn,
                'kategori_id'     => $request->kategori_id,
            ]);
        } else {
            //update post without image
            $buku->update([
                'judul'     => $request->judul,
                'pengarang'   => $request->pengarang,
                'penerbit'     => $request->penerbit,
                'stok'     => $request->stok,
                'tahun_terbit'     => $request->tahun_terbit,
                'kode_buku'     => $request->kode_buku,
                'isbn'     => $request->isbn,
                'kategori_id'     => $request->kategori_id,
            ]);
        }

        //return response
        return new BukuResource(true, 'Data Buku  Berhasil Diubah!', $buku);
    }

    /**
     * destroy
     *
     * @param  mixed $post
     * @return void
     */
    public function destroy($id)
    {

        //find post by ID
        $buku = Buku::find($id);

        //delete image
        Storage::delete('public/bukus/'.basename($buku->image));

        //delete post
        $buku->delete();

        //return response
        return new BukuResource(true, 'Data Buku Berhasil Dihapus!', null);
    }
}