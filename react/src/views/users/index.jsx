//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import api from '../../api';

//import Link
import { Link } from 'react-router-dom';

export default function UserIndex() {

    //ini state
    const [users, setUsers] = useState([]);

    //define method
    const fetchDataUsers = async () => {

        //fetch data from API with Axios
        await api.get('/api/users')
            .then(response => {

                //assign response data to state "users"
                setUsers(response.data.data.data);
            })
        
    }

    //run hook useEffect
    useEffect(() => {

        //call method "fetchDataUsers"
        fetchDataUsers();

    }, []);

    //method deleteUser
     const deleteUser = async (id) => {
        
        //delete with api
        await api.delete(`/api/users/${id}`)
            .then(() => {
                
                //call method "fetchDataPosts"
                fetchDataUsers();

            })
    }

    return (
        <div className="container mt-5 mb-5">
            <div className="row">
                <div className="col-md-12">
                    <Link to="/users/create" className="btn btn-md btn-success rounded shadow border-0 mb-3">TAMBAH USER BARU</Link>
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <table className="table table-bordered">
                                <thead className="bg-dark text-white">
                                    <tr>
                                        <th scope="col">Nama</th>
                                        <th scope="col">Email</th>
                                        <th scope="col">Peran</th>
                                        <th scope="col" style={{ 'width': '15%' }}>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        users.length > 0
                                            ?   users.map((user, index) => (
                                                    <tr key={ index }>
                                                        <td>{ user.name }</td>
                                                        <td>{ user.email }</td>
                                                        <td>{ user.role }</td>
                                                        <td className="text-center">
                                                            <Link to={`/users/edit/${user.id}`} className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <button onClick={() => deleteUser(user.id)} className="btn btn-sm btn-danger rounded-sm shadow border-0">HAPUS</button>
                                                        </td>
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