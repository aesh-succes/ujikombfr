//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function SiswaEdit() {

    //define state
    const [nama, setNama] = useState('');
    const [kelas, setKelas] = useState('');
    const [alamat, setAlamat] = useState('');
    const [telepon, setTelepon] = useState('');
    const [tempat_lahir, setTempat_lahir] = useState('');
    const [tanggal_lahir, setTanggal_lahir] = useState('');
    const [nis, setNis] = useState('');
    const [email, setEmail] = useState('');


    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //method fetchDetailPost
    const fetchDetailSiswa = async () => {
        
        //fetch data
        await api.get(`/api/siswas/${id}`)
            .then(response => {
                
                //assign to state
               setNama(response.data.data.nama); 
               setKelas(response.data.data.kelas); 
               setAlamat(response.data.data.alamat); 
               setTelepon(response.data.data.telepon); 
               setTempat_lahir(response.data.data.tempat_lahir); 
               setTanggal_lahir(response.data.data.tanggal_lahir); 
               setNis(response.data.data.nis); 
               setEmail(response.data.data.email);
         })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailSiswa();

    }, []);


    //method update post
    const updateSiswa = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append("nama", nama); 
        formData.append("kelas", kelas); 
        formData.append("alamat", alamat); 
        formData.append("telepon", telepon); 
        formData.append("tempat_lahir", tempat_lahir); 
        formData.append("tanggal_lahir", tanggal_lahir); 
        formData.append("nis", nis); 
        formData.append("email", email); 
        formData.append("_method", "PUT");

        //send data with API
        await api.post(`/api/siswas/${id}`, formData)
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
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={updateSiswa}>
                            

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input type="text" className="form-control" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Siswa"/>
                                    {
                                        errors.nama && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.nama[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3"> 
                                  <label className="form-label fw-bold">Kelas</label>
                                   <select value={kelas} onChange={(e) => setKelas(e.target.value)} className="w-full border rounded-lg p-2 focus:ring focus:ring-blue-300" > 
                                    <option value="">-- Pilih Kelas --</option> 
                                    <option value="X RPL 1">X RPL</option>
                                     <option value="XI RPL 1">XI RPL</option> 
                                     <option value="XII RPL 1">XII RPL 1</option> 
                                     <option value="XII RPL 2">XII RPL 2</option> 
                                     </select> {errors.kelas && ( <p className="text-red-500 text-sm mt-1">
                                      {errors.kelas[0]}</p> )} 
                                      </div>

                                 <div className="mb-3">
                                    <label className="form-label fw-bold">Alamat</label>
                                    <input type="text" className="form-control" value={alamat} onChange={(e) => setAlamat(e.target.value)} placeholder="Alamat Siswa"/>
                                    {
                                        errors.alamat && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.alamat[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Telepon</label>
                                    <input type="text" className="form-control" value={telepon} onChange={(e) => setTelepon(e.target.value)} placeholder="Telepon Siswa"/>
                                    {
                                        errors.telepon && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.telepon[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Tempat lahir</label>
                                    <input type="text" className="form-control" value={tempat_lahir} onChange={(e) => setTempat_lahir(e.target.value)} placeholder="Tempat lahir Siswa"/>
                                    {
                                        errors.tempat_lahir && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.tempat_lahir[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Tanggal lahir</label>
                                    <input type="text" className="form-control" value={tanggal_lahir} onChange={(e) => setTanggal_lahir(e.target.value)} placeholder="Tanggal lahir Siswa"/>
                                    {
                                        errors.tanggal_lahir && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.tanggal_lahir[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nis</label>
                                    <input type="text" className="form-control" value={nis} onChange={(e) => setNis(e.target.value)} placeholder="Nis Siswa"/>
                                    {
                                        errors.nis && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.nis[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Email</label>
                                    <input type="text" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Siswa"/>
                                    {
                                        errors.email && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.email[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0">Perbarui</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}