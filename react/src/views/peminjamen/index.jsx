// import React hooks
import { useState, useEffect } from "react";

// import api helper
import api from "../../api";

// import Link router
import { Link } from "react-router-dom";

export default function PeminjamanIndex() {
  // state data
  const [peminjamen, setPeminjamen] = useState([]);

  // ambil semua data peminjaman dari backend
  const fetchDataPeminjamen = async () => {
   //fetch data from API with Axios
        await api.get('/api/peminjamen')
            .then(response => {
                
                //assign response data to state "posts"
                setPeminjamen(response.data.data);
            })
        
    }

  //run hook useEffect
    useEffect(() => {
        
        //call method "fetchDataPosts"
        fetchDataPeminjamen();

    }, []);

    //method deletePost
    const deletePeminjaman = async (id) => {
        
        //delete with api
        await api.delete(`/api/peminjamen/${id}`)
            .then(() => {
                
                //call method "fetchDataPosts"
                fetchDataPeminjamen();

            })
    }

  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-12">
          <Link to="/peminjamen/create" className="btn btn-md btn-success rounded shadow border-0 mb-3">TAMBAH PEMINJAMAN BARU</Link>
          <div className="card border-0 rounded shadow">
            <div className="card-body">
                <table className="table table-bordered">
                  <thead className="bg-dark text-white">
                    <tr>
                      <th scope="col">Siswa</th>
                      <th scope="col">Buku</th>
                      <th scope="col">Tanggal Pinjam</th>
                      <th scope="col">Tanggal Kembali</th>
                      <th scope="col">Keadaan</th>
                      <th style={{ width: "15%" }}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                       peminjamen.length > 0 
                            ?    peminjamen.map((peminjaman, index) => (
                           <tr key={index}>
                          <td>{ peminjaman?.siswa.nama }</td>
                          <td>{ peminjaman?.buku.judul }</td>
                          <td>{ peminjaman.tgl_pinjam }</td>
                          <td>{ peminjaman.tgl_kembali }</td>
                          <td>
                            <span
                              className={`badge px-3 py-2 ${
                                peminjaman.status === "dipinjam"
                                  ? "bg-secondary text-dark"
                                  : peminjaman.status === "dikembalikan"
                                  ? "bg-success"
                                  : peminjaman.status === "ditolak"
                                  ? "bg-warning"
                                  : peminjaman.status === "terlambat"
                                  ? "bg-danger"
                                  : "bg-light text-dark"
                              }`}
                            >
                              {peminjaman.status || "Tidak diketahui"}
                            </span>
                          </td>
                          <td className="text-center">
                              <Link to={`/peminjamen/edit/${peminjaman.id}`} className="btn btn-sm btn-primary me-2 shadow-sm">EDIT</Link>
                              <button
                                onClick={() =>
                                  deletePeminjaman(peminjaman.id)
                                }
                                className="btn btn-sm btn-danger shadow border-0">
                                HAPUS
                              </button>
                          </td>
                        </tr>
                      ))

                :   <tr>
                        <td colSpan="4" className="text-center">
                          <div className="alert alert-danger mb-0">
                            Belum ada data peminjaman.
                          </div>
                        </td>
                      </tr>
}
                  </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
