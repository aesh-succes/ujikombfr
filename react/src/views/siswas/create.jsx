// import hooks
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";

export default function SiswaCreate() {
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [alamat, setAlamat] = useState("");
  const [telepon, setTelepon] = useState("");
  const [tempatLahir, setTempatLahir] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [nis, setNis] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const storeSiswa = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nama", nama);
    formData.append("kelas", kelas);
    formData.append("alamat", alamat);
    formData.append("telepon", telepon);
    formData.append("tempat_lahir", tempatLahir);
    formData.append("tanggal_lahir", tanggalLahir);
    formData.append("nis", nis);
    formData.append("email", email);

    //send data with API
        await api.post('/api/siswas', formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/siswas');

            })
            .catch(error => {
                
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }


  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-8 offset-md-2">
          <div className="card border-0 rounded shadow">
            <div className="card-body">
              <h4 className="fw-bold mb-3">Tambah Data Siswa</h4>
              <form onSubmit={storeSiswa}>
                {/* Nama */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Nama</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Nama lengkap siswa"
                  />
                  {errors.nama && (
                    <div className="alert alert-danger mt-2">
                      {errors.nama[0]}
                    </div>
                  )}
                </div>

                {/* Kelas */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Kelas</label>
                  <select
                    className="form-select"
                    value={kelas}
                    onChange={(e) => setKelas(e.target.value)}
                  >
                    <option value="">-- Pilih Kelas --</option>
                    <option value="X RPL 1">X RPL</option>
                    <option value="XI RPL 1">XI RPL</option>
                    <option value="XII RPL 1">XII RPL 1</option>
                    <option value="XII RPL 2">XII RPL 2</option>
                  </select>
                  {errors.kelas && (
                    <div className="alert alert-danger mt-2">
                      {errors.kelas[0]}
                    </div>
                  )}
                </div>

                {/* Alamat */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Alamat</label>
                  <textarea
                    className="form-control"
                    value={alamat}
                    onChange={(e) => setAlamat(e.target.value)}
                    rows="2"
                    placeholder="Alamat siswa"
                  ></textarea>
                  {errors.alamat && (
                    <div className="alert alert-danger mt-2">
                      {errors.alamat[0]}
                    </div>
                  )}
                </div>

                {/* Telepon */}
                <div className="mb-3">
                  <label className="form-label fw-bold">No. Telepon</label>
                  <input
                    type="text"
                    className="form-control"
                    value={telepon}
                    onChange={(e) => setTelepon(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                  />
                  {errors.telepon && (
                    <div className="alert alert-danger mt-2">
                      {errors.telepon[0]}
                    </div>
                  )}
                </div>

                {/* Tempat & Tanggal Lahir */}
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Tempat Lahir</label>
                    <input
                      type="text"
                      className="form-control"
                      value={tempatLahir}
                      onChange={(e) => setTempatLahir(e.target.value)}
                      placeholder="Tempat lahir"
                    />
                    {errors.tempat_lahir && (
                      <div className="alert alert-danger mt-2">
                        {errors.tempat_lahir[0]}
                      </div>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Tanggal Lahir</label>
                    <input
                      type="date"
                      className="form-control"
                      value={tanggalLahir}
                      onChange={(e) => setTanggalLahir(e.target.value)}
                    />
                    {errors.tanggal_lahir && (
                      <div className="alert alert-danger mt-2">
                        {errors.tanggal_lahir[0]}
                      </div>
                    )}
                  </div>
                </div>

                {/* NIS */}
                <div className="mb-3">
                  <label className="form-label fw-bold">NIS</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nis}
                    onChange={(e) => setNis(e.target.value)}
                    placeholder="Nomor Induk Siswa"
                  />
                  {errors.nis && (
                    <div className="alert alert-danger mt-2">
                      {errors.nis[0]}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email siswa"
                  />
                  {errors.email && (
                    <div className="alert alert-danger mt-2">
                      {errors.email[0]}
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
  );
}
