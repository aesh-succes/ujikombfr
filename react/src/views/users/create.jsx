//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function UserCreate() {

    //define state
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    //state validation
    const [errors, setErrors] = useState({});

    //useNavigate
    const navigate = useNavigate();

    //method store user
    const storeUser = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('role', role);

        //send data with API
       await api.post('/api/users', formData)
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
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={storeUser}>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        value={name}
                                        onChange={(e) => setName(e.target.value)} 
                                        placeholder="Nama User"
                                    />
                                    {errors.name && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.name[0]}
                                        </div>
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Email</label>
                                    <input 
                                        type="email" 
                                        className="form-control" 
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)} 
                                        placeholder="Email User"
                                    />
                                    {errors.email && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.email[0]}
                                        </div>
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Kata sandi</label>
                                    <input 
                                        type="password" 
                                        className="form-control" 
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)} 
                                        placeholder="Password User"
                                    />
                                    {errors.password && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.password[0]}
                                        </div>
                                    )}
                                </div>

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
