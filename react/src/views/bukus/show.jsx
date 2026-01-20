// import React hooks
import { useState, useEffect } from "react";

// import router
import { useParams, Link } from "react-router-dom";

// import API
import api from "../../api";

export default function BukuShow() {
  // ambil ID dari URL
  const { id } = useParams();

  // state untuk data buku
  const [buku, setBuku] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ambil data dari API saat komponen di-mount
  useEffect(() => {
    const fetchBuku = async () => {
      try {
        const response = await api.get(`/bukus/${id}`);
        setBuku(response.data.data); // ambil data dari resource
      } catch (err) {
        console.error("Gagal mengambil data buku:", err);
        setError("Gagal memuat data buku");
      } finally {
        setLoading(false);
      }
    };

    fetchBuku();
  }, [id]);

  // jika loading
  if (loading) {
    return <div className="container mt-5">Memuat data...</div>;
  }

  // jika error
  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">{error}</div>
        <Link to="/bukus" className="btn btn-secondary mt-3">
          Kembali
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-8 offset-md-2">
          <div className="card border-0 rounded shadow">
            <div className="card-body">
              <h4 className="fw-bold mb-4">Detail Buku</h4>

              <div className="text-center mb-4">
                {buku.image ? (
                  <img
                    src={`http://localhost:8000/storage/${buku.image}`}
                    alt={buku.judul}
                    className="img-fluid rounded"
                    width="250"
                  />
                ) : (
                  <p>Tidak ada gambar</p>
                )}
              </div>

              <table className="table table-bordered">
                <tbody>
                  <tr>
                    <th>Judul</th>
                    <td>{buku.judul}</td>
                  </tr>
                  <tr>
                    <th>Pengarang</th>
                    <td>{buku.pengarang}</td>
                  </tr>
                  <tr>
                    <th>Penerbit</th>
                    <td>{buku.penerbit}</td>
                  </tr>
                  <tr>
                    <th>Tahun Terbit</th>
                    <td>{buku.tahun_terbit}</td>
                  </tr>
                  <tr>
                    <th>Stok</th>
                    <td>{buku.stok}</td>
                  </tr>
                  <tr>
                    <th>Kode Buku</th>
                    <td>{buku.kode_buku}</td>
                  </tr>
                  <tr>
                    <th>ISBN</th>
                    <td>{buku.isbn}</td>
                  </tr>
                  <tr>
                    <th>Kategori</th>
                    <td>{buku.kategori?.jenis_buku || buku.kategori_id}</td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-4">
                <Link to="/bukus" className="btn btn-secondary me-2">
                  Kembali
                </Link>
                <Link to={`/bukus/edit/${buku.id}`} className="btn btn-primary">
                  Edit Buku
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
