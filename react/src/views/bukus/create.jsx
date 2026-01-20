//import useState 
import { useState, useEffect } from "react"; 

//import useNavigate
import { useNavigate } from "react-router-dom"; 

//import API
import api from '../../api';

export default function BukuCreate() {

  //define state 
  const [image, setImage] = useState('');
  const [judul, setJudul] = useState('');
  const [pengarang, setPengarang] = useState('');
  const [penerbit, setPenerbit] = useState('');
  const [stok, setStok] = useState('');
  const [tahun_terbit, setTahunTerbit] = useState('');
  const [kode_buku, setKodeBuku] = useState('');
  const [isbn, setIsbn] = useState('');
  const [kategori_id, setkategori_id] = useState('');

  //state validation 
  const [errors, setErrors] = useState([]);
  const [kategoris, setKategoris] = useState([]);

  //useNavigate 
  const navigate = useNavigate();

  //method handle file change 
  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  //method store buku 
  const storeBuku = async (e) => {
    e.preventDefault();

    //init FormData 
    const formData = new FormData();

    //append data 
    formData.append("image", image);
    formData.append("judul", judul);
    formData.append("pengarang", pengarang);
    formData.append("penerbit", penerbit);
    formData.append("stok", stok);
    formData.append("tahun_terbit", tahun_terbit);
    formData.append("kode_buku", kode_buku);
    formData.append("isbn", isbn);
    formData.append("kategori_id", kategori_id);

    //send data with API 
    await api.post('/api/bukus', formData)
      .then(() => {
        //redirect to buku index 
        navigate("/bukus");
      })
      .catch((error) => {
        //set errors response to state "errors" 
        if (error.response && error.response.data) {
          setErrors(error.response.data);
        }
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
              <h4 className="fw-bold mb-3">Tambah Buku Baru</h4>

              <form onSubmit={storeBuku}>
                {/* Image */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Gambar Buku</label>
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
                  Simpan
                </button>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
