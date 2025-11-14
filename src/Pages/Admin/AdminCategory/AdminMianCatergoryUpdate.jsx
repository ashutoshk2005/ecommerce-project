import React, { useEffect, useState } from 'react'
import Breadcrumb from '../../../Components/Breadcrumb'
import Siderbar from '../../../Components/Siderbar'
import { Link, Navigate, useParams } from 'react-router-dom'
import ImageValidator from '../../../validator/ImageValidator'
import FormValidator from '../../../validator/FormValidator'

export default function AdminMianCatergoryUpdate() {
    
    const { id } = useParams()
    let [data, setData] = useState({
        name: "",
        pic: "",
        active: true
    })
    let [errorMessage, seterrorMessage] = useState({
        name: "",
        pic: ""
    })
    let [show, setShow] = useState(false)
    function getInputData(e) {
        let name = e.target.name
        let value = e.target.files ? "maincategory/" + e.target.files[0].name : e.target.value
        seterrorMessage((old) => {
            return {
                ...old,
                [name]: name === "pic" ? ImageValidator(e) : FormValidator(e)
            }
        })


        setData((old) => {
            return {
                ...old,
                [name]: name === "active" ? (value === "1" ? true : false) : value
            }
        })
    }
    let [MaincategoryStateData, setMaincategoryStateData] = useState([])



    async function postData(e) {
        e.preventDefault()

        let error = Object.values(errorMessage).find(x => x !== "")
        if (error) {

            setShow(true)

        }
        else {

            let item = MaincategoryStateData.find(x => x.id !== id && x.name.toLowerCase() === data.name.toLocaleLowerCase())
            if (item) {
                seterrorMessage((old) => {
                    return {
                        ...old,
                        'name': "Main category already ex...."
                    }
                })
                setShow(true)
                return
            }

            let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/maincategory/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify({ ...data })
                })
            response = await response.json()
            if (response) {
                Navigate("/admin/maincategory")
            }
            else {
                alert('Check the fundamental')
            }
        }
    }

    useEffect(() => {
        (async () => {
            let response = await fetch(`${import.meta.env.VITE_SITE_BACKEND_SERVER}/maincategory`,
                {
                    method: "Get",
                    headers: {
                        "content-type": "application/json"
                    }
                })
            response = await response.json()
            setMaincategoryStateData(response);

            let item = response.find(x => x.id==id)
            console.log(item);
            if (item)
                setData({
                    ...item
                })
            else {
                Navigate("/admin/maincategory")
            }
        })()

    }, [])
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"Create Category"}></Breadcrumb>

                <div className='container my-3'>
                    <div className='row'>
                        <div className='col-md-3'>
                            <Siderbar></Siderbar>
                        </div>
                        <div className='col-md-9'>
                            <div className='row'>
                                <h4 className='bg-dark text-light p-3 text-center'>Edit Category
                                    <Link to='/admin/maincategory'>
                                        <i className='bi bi-arrow-left fs-3 float-end text-light'></i>
                                    </Link>
                                </h4>
                                <form onSubmit={postData}>
                                    <div className='row'>
                                        <div className='col-md-12 mb-3'>
                                            <label>Name *</label>

                                            <input
                                                type='text'
                                                name='name' value={data.name}
                                                placeholder='name'
                                                onChange={getInputData}
                                                className={`form-control ${show && errorMessage.name ? 'border-danger' : 'border-dark'}`}
                                            />

                                            {show && errorMessage.name ? <p className=' text-danger'>{errorMessage.name} </p> : null}
                                        </div>


                                        <div className='col-md-12 mb-3'>
                                            <label>Photo *</label>
                                            <input type='file' onChange={getInputData} name='pic'
                                                className={`form-control ${show && errorMessage.pic ? 'border-danger' : 'border-dark'}`}></input>
                                            {show && errorMessage.pic ? <p className=' text-danger'>{errorMessage.pic} </p> : null}
                                        </div>




                                        <div className='col-md-12 mb-3'>
                                            <label>Mode *</label>
                                            <select name='active' className='form-select border-dark' onChange={getInputData}>
                                                <option value={1}>Yes</option>
                                                <option value={0}>No</option>
                                            </select>
                                        </div>

                                        <div className='mb-3'>
                                            <button type=' submit' className='btn btn-dark w-100'>Update</button>
                                        </div>
                                    </div>

                                </form>


                            </div>


                        </div>
                    </div>

                </div>

            </div>
        </>
    )
}
