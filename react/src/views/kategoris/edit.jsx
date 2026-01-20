//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function KategoriEdit() {

    //define state
    const [jenis_buku, setJenis_buku] = useState('');

    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //method fetchKategoriDetail
    const fetchKategoriDetail = async () => {
        
        //fetch data
        await api.get(`/api/kategoris/${id}`)
            .then(response => {
                
                //assign to state
                setJenis_buku(response.data.data.jenis_buku);
            })
    }

    useEffect(() => {
  fetchKategoriDetail();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [id]);

    //method update kategori
    const updateKategori = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('jenis_buku', jenis_buku);
        formData.append('_method', 'PUT')

        //send data with API
        await api.post(`/api/kategoris/${id}`, formData)
            .then(() => {

                //redirect to kategoris index
                navigate('/kategoris');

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
                            <form onSubmit={updateKategori}>
                
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Jenis Buku</label>
                                    <input type="text" className="form-control" value={jenis_buku} onChange={(e) => setJenis_buku(e.target.value)} placeholder="Jenis_buku Kategori"/>
                                    {
                                        errors.jenis_buku && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.jenis_buku[0]}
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