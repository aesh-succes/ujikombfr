//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function KategoriCreate() {

    //define state
    const [jenis_buku, setJenis_buku] = useState('');

    //state validation
    const [errors, setErrors] = useState({});

    //useNavigate
    const navigate = useNavigate();

    //method store kategori
    const storeKategori = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();
        formData.append('jenis_buku', jenis_buku);

        try {
            //kirim data ke API
            await api.post('/api/kategoris', formData);

            //redirect ke halaman index kategori
            navigate('/kategoris');

        } catch (error) {
            if (error.response && error.response.data) {
                setErrors(error.response.data.data || {});
            }
        }
    };

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <h4 className="fw-bold mb-3">Tambah Kategori</h4>

                            <form onSubmit={storeKategori}>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Jenis Buku</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={jenis_buku}
                                        onChange={(e) => setJenis_buku(e.target.value)}
                                        placeholder="Masukkan jenis buku"
                                    />
                                    {errors.jenis_buku && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.jenis_buku[0]}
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
