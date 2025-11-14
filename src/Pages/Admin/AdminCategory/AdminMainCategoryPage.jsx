import React, { useEffect, useState } from 'react'
import Breadcrumb from '../../../Components/Breadcrumb'
import Siderbar from '../../../Components/Siderbar'
import { Link } from 'react-router-dom';
import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.min.css';
import 'datatables.net';

export default function AdminMainCategoryPage() {
    let [MaincategoryStateData, setMaincategoryStateData] = useState([])
    async function Deletedata(id) {
        if (confirm("Are you want delete")) {
            let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/maincategory/${id}`, {
                method: "DELETE",
                headers: {
                    "content-type": "application/json"
                }
            })
            response = await response.json()
            getAPIData()
        }
    }

    async function getAPIData() {
        let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/maincategory`, {
            method: "GET",
            headers: {
                "content-type": "application/json"
            }
        })
        response = await response.json()
        setMaincategoryStateData(response)
        // $('#DataTable').dataTable();
    }
    useEffect(() => {
        getAPIData()
    }, [])
    useEffect(() => {
        if (MaincategoryStateData.length > 0) {
            if ($.fn.DataTable.isDataTable('#DataTable')) {
                $('#DataTable').DataTable().destroy();
            }
            $('#DataTable').DataTable();
        }
    }, [MaincategoryStateData]);
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"Dashboard"}></Breadcrumb>

                <div className='container my-3'>
                    <div className='row'>
                        <div className='col-md-3'>
                            <Siderbar></Siderbar>

                        </div>
                        <div className='col-md-9'>

                            <div className='row'>
                                <h5 className='bg-dark text-light p-2 text-center'>Main Category
                                    <Link to="/admin/maincategory/create"><i className='bi bi-plus fs-3 float-end text-light'></i>
                                    </Link>
                                </h5>
                                <div className='col-md-6'>
                                    <table id="DataTable" className="table table-striped table-bordered" style={{ width: '100%' }}>
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Name</th>
                                                <th>Pic</th>
                                                <th>Active</th>
                                                <th>Edit</th>
                                                <th>Delete</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {MaincategoryStateData.map(item => (
                                                <tr key={item.id}>
                                                    <td>{item.id}</td>
                                                    <td>{item.name}</td>
                                                    <td>
                                                        {item.PIC ? (
                                                            <Link
                                                                to={`${import.meta.env.VITE_SITE_IMAGE_SERVER}/${item.PIC}`}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                            >
                                                                <img
                                                                    src={`${import.meta.env.VITE_SITE_IMAGE_SERVER}/${item.PIC}`}
                                                                    alt={item.name}
                                                                    style={{ height: '80px', width: '80px', objectFit: 'cover' }}
                                                                />
                                                            </Link>
                                                        ) : (
                                                            <span>No Image</span>
                                                        )}
                                                    </td>
                                                    <td>{item.active ? "Yes" : "No"}</td>
                                                    <td>
                                                        <Link to={`/admin/maincategory/edit/${item.id}`}>Edit</Link>
                                                    </td>
                                                    <td>
                                                        <button onClick={() => Deletedata(item.id)}>Delete</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>

                                </div>
                            </div>

                        </div>
                    </div>

                </div>

            </div>

        </>
    )
}
