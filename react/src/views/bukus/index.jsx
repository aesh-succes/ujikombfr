// import React hooks
import { useState, useEffect } from "react";
// import axios instance
import api from "../../api";
// import Link from react-router-dom
import { Link } from "react-router-dom";

export default function BukuIndex() {
  // state untuk daftar buku
  const [bukus, setBukus] = useState([]);

  // ambil data buku dari API
  const fetchDataBukus = async () => {
  
       await api.get('/api/bukus')
        .then((response) => {
      // simpan data ke state
      setBukus(response.data.data.data);
    })
  }

  // jalankan saat pertama kali render
  useEffect(() => {
    fetchDataBukus();
  }, []);

  // hapus buku berdasarkan ID
  const deleteBuku = async (id) => {
        
        //delete with api
        await api.delete(`/api/bukus/${id}`)
            .then(() => {

                //call method "fetchDataBukus"
                fetchDataBukus();

            })
    }

  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-12">
          <Link
            to="/bukus/create"
            className="btn btn-md btn-success rounded-lg shadow border-2 mb-3"
          >
          TAMBAH BUKU BARU
          </Link>

          <div className="card border-0 rounded shadow">
            <div className="card-body">
              <table className="table table-bordered table-striped align-middle">
                <thead className="bg-white text-black text-center">
                  <tr>
                    <th scope="col">Gambar</th>
                    <th scope="col">Judul</th>
                    <th scope="col">Pengarang</th>
                    <th scope="col">Penerbit</th>
                    <th scope="col">Stok</th>
                    <th scope="col">Tahun Terbit</th>
                    <th scope="col">Kode Buku</th>
                    <th scope="col">ISBN</th>
                    <th scope="col">Kategori</th>
                    <th scope="col" style={{ width: "15%" }}>
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {bukus.length > 0 ? (
                    bukus.map((buku, index) => (
                      <tr key={index}>
                        <td className="text-center">
                          {buku.image ? (
                            <img
                              src={buku.image}
                              alt={buku.judul}
                              width="100"
                              className="rounded shadow-sm"
                            />
                          ) : (
                            <span className="text-muted">Tidak ada gambar</span>
                          )}
                        </td>
                        <td>{buku.judul}</td>
                        <td>{buku.pengarang}</td>
                        <td>{buku.penerbit}</td>
                        <td className="text-center">{buku.stok}</td>
                        <td className="text-center">{buku.tahun_terbit}</td>
                        <td>{buku.kode_buku}</td>
                        <td>{buku.isbn}</td>
                        <td>{buku?.kategori.jenis_buku}</td>
                        <td className="text-center">
                          <Link
                            to={`/bukus/edit/${buku.id}`}
                            className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2"
                          >
                            EDIT
                          </Link>
                          <button
                            onClick={() => deleteBuku(buku.id)}
                            className="btn btn-sm btn-danger rounded-sm shadow border-0"
                          >
                            HAPUS
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="10" className="text-center">
                        <div className="alert alert-danger mb-0">
                          Belum ada data buku!
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
