//import useState dan useEffect
import { useState, useEffect } from "react";

//import useNavigate dan useParams
import { useNavigate, useParams } from "react-router-dom";

//import API
import api from "../../api";

export default function PeminjamanEdit() {
  //state untuk field
  const [siswa_id, setSiswa_id] = useState("");
  const [buku_id, setBuku_id] = useState("");
  const [tgl_pinjam, setTgl_pinjam] = useState("");
  const [tgl_kembali, setTgl_kembali] = useState("");
  const [status, setStatus] = useState("");

  //state untuk error validasi
  const [errors, setErrors] = useState([]);
  const [bukus, setBukus] = useState([]);
  const [siswas, setSiswas] = useState([]);

  //navigasi & parameter
  const navigate = useNavigate();
  const { id } = useParams();

  //ambil data detail peminjaman
  const fetchDetailPeminjaman = async () => {
   
//fetch data
        await api.get(`/api/peminjamen/${id}`)
            .then(response => {
                
                //assign to state
                setSiswa_id(response.data.data.siswa_id);
                setBuku_id(response.data.data.buku_id);
                setTgl_pinjam(response.data.data.tgl_pinjam);
                setTgl_kembali(response.data.data.tgl_kembali);
                setStatus(response.data.data.status);

            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailPeminjaman();

    }, []);



  //method update peminjaman
  const updatePeminjaman = async (e) => {
    e.preventDefault();

    //buat FormData
    const formData = new FormData();
    formData.append("siswa_id", siswa_id);
    formData.append("buku_id", buku_id);
    formData.append("tgl_pinjam", tgl_pinjam);
    formData.append("tgl_kembali", tgl_kembali);
    formData.append("status", status);
    formData.append("_method", "PUT");

    //send data with API
        await api.post(`/api/peminjamen/${id}`, formData)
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
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-12">
          <div className="card border-0 rounded shadow">
            <div className="card-body">
              <form onSubmit={updatePeminjaman}>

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

                <div className="mb-3">
                  <label className="form-label fw-bold">Tanggal Pinjam</label>
                  <input
                    type="date"
                    className="form-control"
                    value={tgl_pinjam}
                    onChange={(e) => setTgl_pinjam(e.target.value)}
                  />
                  {errors.tgl_pinjam && (
                    <div className="alert alert-danger mt-2">
                      {errors.tgl_pinjam[0]}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Tanggal Kembali</label>
                  <input
                    type="date"
                    className="form-control"
                    value={tgl_kembali}
                    onChange={(e) => setTgl_kembali(e.target.value)}
                  />
                  {errors.tgl_kembali && (
                    <div className="alert alert-danger mt-2">
                      {errors.tgl_kembali[0]}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Keadaan</label>
                  <select
                    className="form-control"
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
                    <div className="alert alert-danger mt-2">
                      {errors.status[0]}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-md btn-primary rounded-sm shadow border-0"
                >
                  Pebarui
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
