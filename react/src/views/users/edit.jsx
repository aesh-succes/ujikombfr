// import hooks React
import { useState, useEffect } from "react";

// import router
import { useNavigate, useParams } from "react-router-dom";

// import API axios
import api from "../../api";

export default function UserEdit() {
  // define state untuk input
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  // state untuk menampung pesan error validasi
  const [errors, setErrors] = useState({});

  // navigasi
  const navigate = useNavigate();

  // ambil ID dari parameter URL
  const { id } = useParams();

  // ambil data user berdasarkan ID
  const fetchDetailUser = async () => {

     await api.get(`/api/users/${id}`)
            .then(response => {
                
                //assign to state
                setName(response.data.data.name);
                setEmail(response.data.data.email);
                setPassword(response.data.data.password);
                setRole(response.data.data.role);

            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailUser();

    }, []);



const updateUser = async (e) => {
  e.preventDefault();

  const formData = new FormData();

        //append data
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('role', role);
        formData.append('_method', 'PUT')

        //send data with API
        await api.post(`/api/users/${id}`, formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/users');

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
              <h4 className="fw-bold mb-3">Edit Data User</h4>
              <form onSubmit={updateUser}>

                <div className="mb-3">
                  <label className="form-label fw-bold">Nama</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama user"
                  />
                  {errors.name && (
                    <div className="alert alert-danger mt-2">
                      {errors.name[0]}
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
                    placeholder="Masukkan email user"
                  />
                  {errors.email && (
                    <div className="alert alert-danger mt-2">
                      {errors.email[0]}
                    </div>
                  )}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Kata sandi</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Kosongkan jika tidak ingin mengubah password"
                  />
                  {errors.password && (
                    <div className="alert alert-danger mt-2">
                      {errors.password[0]}
                    </div>
                  )}
                </div>

                {/* Role */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Peran</label>
                  <select
                    className="form-select"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="">-- Pilih Peran --</option>
                    <option value="admin">Admin</option>
                    <option value="siswa">Siswa</option>
                  </select>
                  {errors.role && (
                    <div className="alert alert-danger mt-2">
                      {errors.role[0]}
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
  );
}
