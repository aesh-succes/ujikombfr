// import hooks React
import { useState, useEffect } from "react";

// import router
import { useNavigate, useParams } from "react-router-dom";

// import API instance
import api from "../../api";

export default function BukuEdit() {

  // define state untuk input
  const [image, setImage] = useState("");
  const [judul, setJudul] = useState("");
  const [pengarang, setPengarang] = useState("");
  const [penerbit, setPenerbit] = useState("");
  const [stok, setStok] = useState("");
  const [tahun_terbit, setTahunTerbit] = useState("");
  const [kode_buku, setKodeBuku] = useState("");
  const [isbn, setIsbn] = useState("");
  const [kategori_id, setkategori_id] = useState("");

  // error state
  const [errors, setErrors] = useState({});
  const [kategoris, setKategoris] = useState([]);

  // navigate
  const navigate = useNavigate();

  // ambil id dari parameter URL
  const { id } = useParams();

   // handle ganti file gambar
  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  // ambil data detail buku
  const fetchDetailBuku = async () => {
     //fetch data
        await api.get(`/api/bukus/${id}`)
            .then(response => {
                
                //assign to state
                setJudul(response.data.data.judul);
                setPengarang(response.data.data.pengarang);
                setPenerbit(response.data.data.penerbit);
                setStok(response.data.data.stok);
                setTahunTerbit(response.data.data.tahun_terbit);
                setKodeBuku(response.data.data.kode_buku);
                setIsbn(response.data.data.isbn);
                setkategori_id(response.data.data.kategori_id);
            })
            .catch(error => {
                console.log('error', error);
            });
  };

  // jalankan fetch saat halaman di-load
  useEffect(() => {
    fetchDetailBuku();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

 

  // update data buku
  const updateBuku = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append('image', image);
    formData.append("judul", judul);
    formData.append("pengarang", pengarang);
    formData.append("penerbit", penerbit);
    formData.append("stok", stok);
    formData.append("tahun_terbit", tahun_terbit);
    formData.append("kode_buku", kode_buku);
    formData.append("isbn", isbn);
    formData.append("kategori_id", kategori_id);
    formData.append("_method", "PUT");

    //send data with API
      await api.post(`/api/bukus/${id}`, formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/bukus');

            })
            .catch(error => {
                
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }

  const fetchDataKategoris = async () => {
    
            //fetch data from API with Axios
            await api.get('/api/kategoris')
                .then(response => {
                    
                    //assign response data to state "posts"
                    setKategoris(response.data.data.data);
                })
                .catch(error => {
                    console.log('error', error);
                }
                );
            
        }
        //run hook useEffect
            useEffect(() => {
                
                //call method "fetchDataPosts"
                fetchDataKategoris();
        
            }, []);

  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-10 offset-md-1">
          <div className="card border-0 rounded shadow">
            <div className="card-body">
              <h4 className="fw-bold mb-3">Edit Data Buku</h4>

              <form onSubmit={updateBuku}>
                {/* Gambar */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Gambar</label>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="form-control"
                  />
                  {errors.image && (
                    <div className="alert alert-danger mt-2">
                      {errors.image[0]}
                    </div>
                  )}
                </div>

                {/* Judul */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Judul</label>
                  <input
                    type="text"
                    className="form-control"
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    placeholder="Masukkan judul buku"
                  />
                  {errors.judul && (
                    <div className="alert alert-danger mt-2">
                      {errors.judul[0]}
                    </div>
                  )}
                </div>

                {/* Pengarang */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Pengarang</label>
                  <input
                    type="text"
                    className="form-control"
                    value={pengarang}
                    onChange={(e) => setPengarang(e.target.value)}
                    placeholder="Masukkan nama pengarang"
                  />
                  {errors.pengarang && (
                    <div className="alert alert-danger mt-2">
                      {errors.pengarang[0]}
                    </div>
                  )}
                </div>

                {/* Penerbit */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Penerbit</label>
                  <input
                    type="text"
                    className="form-control"
                    value={penerbit}
                    onChange={(e) => setPenerbit(e.target.value)}
                    placeholder="Masukkan nama penerbit"
                  />
                  {errors.penerbit && (
                    <div className="alert alert-danger mt-2">
                      {errors.penerbit[0]}
                    </div>
                  )}
                </div>

                {/* Stok */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Stok</label>
                  <input
                    type="number"
                    className="form-control"
                    value={stok}
                    onChange={(e) => setStok(e.target.value)}
                    placeholder="Masukkan jumlah stok"
                  />
                  {errors.stok && (
                    <div className="alert alert-danger mt-2">
                      {errors.stok[0]}
                    </div>
                  )}
                </div>

                {/* Tahun Terbit */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Tahun Terbit</label>
                  <input
                    type="text"
                    className="form-control"
                    value={tahun_terbit}
                    onChange={(e) => setTahunTerbit(e.target.value)}
                    placeholder="Masukkan tahun terbit"
                  />
                  {errors.tahun_terbit && (
                    <div className="alert alert-danger mt-2">
                      {errors.tahun_terbit[0]}
                    </div>
                  )}
                </div>

                {/* Kode Buku */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Kode Buku</label>
                  <input
                    type="text"
                    className="form-control"
                    value={kode_buku}
                    onChange={(e) => setKodeBuku(e.target.value)}
                    placeholder="Masukkan kode buku"
                  />
                  {errors.kode_buku && (
                    <div className="alert alert-danger mt-2">
                      {errors.kode_buku[0]}
                    </div>
                  )}
                </div>

                {/* ISBN */}
                <div className="mb-3">
                  <label className="form-label fw-bold">ISBN</label>
                  <input
                    type="text"
                    className="form-control"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    placeholder="Masukkan nomor ISBN"
                  />
                  {errors.isbn && (
                    <div className="alert alert-danger mt-2">
                      {errors.isbn[0]}
                    </div>
                  )}
                </div>

                {/* Kategori */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Kategori</label>
                  <select
                    className="form-select"
                    value={kategori_id}
                    onChange={(e) => setkategori_id(e.target.value)}
                  >
                    <option>--Pilih Kategori--</option>
                    { kategoris.length > 0
                    ? kategoris.map((kategori) => (
                      <option key={kategori.id} value={kategori.id}>{kategori.jenis_buku}</option>
                    ))
                    : (
                    <option>Tidak Ada Kategori</option>

                    )}
      
                  </select>
                  {errors.kategori_id && (
                    <div className="alert alert-danger mt-2">
                      {errors.kategori_id[0]}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-md btn-primary rounded-sm shadow border-0"
                >
                  Perbarui
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
