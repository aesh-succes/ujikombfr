//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import api from '../../api';

//import Link
import { Link } from 'react-router-dom';

export default function KategoriIndex() {

    //ini state
    const [kategoris, setKategoris] = useState([]);

    //define method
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

    //method deletePost
    const deleteKategori = async (id) => {
        
        //delete with api
        await api.delete(`/api/kategoris/${id}`)
            .then(() => {
                
                //call method "fetchDataPosts"
                fetchDataKategoris();

            })
    }


    return (
        <div className="container mt-5 mb-5">
            <div className="row">
                <div className="col-md-12">
                    <Link to="/kategoris/create" className="btn btn-md btn-success rounded shadow border-0 mb-3">ADD NEW KATEGORI</Link>
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <table className="table table-bordered">
                                <thead className="bg-dark text-white">
                                    <tr>
                                        <th scope="col">Jenis buku</th>
                                        <th scope="col" style={{ 'width': '15%' }}>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        kategoris.length > 0
                                            ?   kategoris.map((kategori, index) => (
                                                    <tr key={ index }>
                                                        <td>{ kategori.jenis_buku }</td>
                                                        <td className="text-center">
                                                            <Link to={`/kategoris/edit/${kategori.id}`} className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                        <button onClick={() => deleteKategori(kategori.id)} className="btn btn-sm btn-danger rounded-sm shadow border-0">HAPUS</button>                                                        </td>
                                                    </tr>
                                                ))

                                            :   <tr>
                                                    <td colSpan="4" className="text-center">
                                                        <div className="alert alert-danger mb-0">
                                                            Data Belum Tersedia!
                                                        </div>
                                                    </td>
                                                </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}