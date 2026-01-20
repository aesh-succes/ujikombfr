// import useState dan useNavigate
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// import API helper
import api from "../../api";

export default function PeminjamanCreate() {
  // state input
  const [siswa_id, setSiswa_id] = useState("");
  const [buku_id, setBuku_id] = useState("");
  const [tgl_pinjam, setTgl_pinjam] = useState("");
  const [tgl_kembali, setTgl_kembali] = useState("");
  const [status, setStatus] = useState("");

  // state error
  const [errors, setErrors] = useState({});
  const [bukus, setBukus] = useState([]);  
  const [siswas, setSiswas] = useState([]);


  // navigate
  const navigate = useNavigate();

  // fungsi kirim data ke API
  const storePeminjaman = async (e) => {
    e.preventDefault();

    // kumpulkan data form
    const formData = new FormData();
    formData.append("siswa_id", siswa_id);
    formData.append("buku_id", buku_id);
    formData.append("tgl_pinjam", tgl_pinjam);
    formData.append("tgl_kembali", tgl_kembali);
    formData.append("status", status);

// ini
        await api.post('/api/peminjamen', formData)
         .then(() => {
                
                //redirect to posts index
                navigate('/peminjamen');

            })
            .catch(error => {
                
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }


const fetchDataBukus = async () => {
  
          //fetch data from API with Axios
          await api.get('/api/bukus')
              .then(response => {
                  
                  //assign response data to state "posts"
                  setBukus(response.data.data.data);
              })
              .catch(error => {
                  console.log('error', error);
              }
              );
          
      }
      //run hook useEffect
          useEffect(() => {
              
              //call method "fetchDataPosts"
              fetchDataBukus();
      
          }, []);

          const fetchDataSiswas = async () => {
  
          //fetch data from API with Axios
          await api.get('/api/siswas')
              .then(response => {
                  
                  //assign response data to state "posts"
                  setSiswas(response.data.data.data);
              })
              .catch(error => {
                  console.log('error', error);
              }
              );
          
      }
      //run hook useEffect
          useEffect(() => {
              
              //call method "fetchDataPosts"
              fetchDataSiswas();
      
          }, []);

  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-12">
          <div className="card border-0 rounded shadow">
            <div className="card-body">
              <form onSubmit={storePeminjaman}>

                <div className="mb-3">
                  <label className="form-label fw-bold">Siswa</label>
                  <select
                    className="form-select"
                    value={siswa_id}
                    onChange={(e) => setSiswa_id(e.target.value)}
                  >
                    <option>--Pilih Siswa--</option>
                    { siswas.length > 0
                    ? siswas.map((siswa) => (
                      <option key={siswa.id} value={siswa.id}>{siswa.nama}</option>
                    ))
                    : (
                    <option>Tidak Ada Siswa</option>

                    )}
                  </select>
                  {errors.siswa_id && (
                    <div className="alert alert-danger mt-2">
                      {errors.siswa_id[0]}
                    </div>
                  )}
                </div>

                

                {/* Buku ID */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Buku</label>
                  <select
                    className="form-select"
                    value={buku_id}
                    onChange={(e) => setBuku_id(e.target.value)}
                  >
                    <option>--Pilih Buku--</option>
                    { bukus.length > 0
                    ? bukus.map((buku) => (
                      <option key={buku.id} value={buku.id}>{buku.judul}</option>
                    ))
                    : (
                    <option>Tidak Ada Buku</option>

                    )}
      
                  </select>
                  {errors.buku_id && (
                    <div className="alert alert-danger mt-2">
                      {errors.buku_id[0]}
                    </div>
                  )}
                </div>

                {/* Tanggal Pinjam */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Tanggal Pinjam</label>
                  <input
                    type="date"
                    className="form-control"
                    value={tgl_pinjam}
                    onChange={(e) => setTgl_pinjam(e.target.value)}
                  />
                  {errors.tgl_pinjam && (
                    <div className="alert alert-danger mt-2 p-2">
                      {errors.tgl_pinjam[0]}
                    </div>
                  )}
                </div>

                {/* Tanggal Kembali */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Tanggal Kembali</label>
                  <input
                    type="date"
                    className="form-control"
                    value={tgl_kembali}
                    onChange={(e) => setTgl_kembali(e.target.value)}
                  />
                  {errors.tgl_kembali && (
                    <div className="alert alert-danger mt-2 p-2">
                      {errors.tgl_kembali[0]}
                    </div>
                  )}
                </div>

                {/* Status */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Keadaan</label>
                  <select
                    className="form-select"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="">-- Pilih Keadaan --</option>
                    <option value="dipinjam">Dipinjam</option>
                    <option value="dikembalikan">Dikembalikan</option>
                    <option value="ditolak">Ditolak</option>
                    <option value="terlambat">Terlambat</option>
                  </select>
                  {errors.status && (
                    <div className="alert alert-danger mt-2 p-2">
                      {errors.status[0]}
                    </div>
                  )}
                </div>

                {/* Tombol Simpan */}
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
