import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'

export default function Login() {
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"Login"}></Breadcrumb>
                <section className="section-padding">
                    <div className="container">

                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-5 col-xxl-4 mx-auto">
                                <div className="card rounded-0">
                                    <div className="card-body p-4">
                                        <h4 className="mb-0 fw-bold text-center">User Login</h4>
                                        <hr />
                                        <p className="mb-2">Join / Sign In using</p>
                                        <div className="social-login mb-4">
                                            <div className="row g-4">
                                                <div className="col-xl-6">
                                                    <button type="button" className="btn bg-facebook btn-ecomm w-100 text-white"><i className="bi bi-facebook me-2"></i>Facebook</button>
                                                </div>
                                                <div className="col-xl-6">
                                                    <button type="button" className="btn bg-pinterest btn-ecomm w-100 text-white"><i className="bi bi-google me-2"></i>Google</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="separator mb-4">
                                            <div className="line"></div>
                                            <p className="mb-0 fw-bold">Or</p>
                                            <div className="line"></div>
                                        </div>
                                        <form>
                                            <div className="row g-4">
                                                <div className="col-12">
                                                    <label for="exampleUsername" className="form-label">Username</label>
                                                    <input type="text" className="form-control rounded-0" id="exampleUsername" />
                                                </div>
                                                <div className="col-12">
                                                    <label for="examplePassword" className="form-label">Password</label>
                                                    <input type="text" className="form-control rounded-0" id="examplePassword" />
                                                </div>
                                                <div className="col-12">
                                                    <a href="javascript:;" className="text-content btn bg-light rounded-0 w-100"><i className="bi bi-lock me-2"></i>Forgot Password</a>
                                                </div>
                                                <div className="col-12">
                                                    <hr className="my-0" />
                                                </div>
                                                <div className="col-12">
                                                    <button type="button" className="btn btn-dark rounded-0 btn-ecomm w-100">Login</button>
                                                </div>
                                                <div className="col-12 text-center">
                                                    <p className="mb-0 rounded-0 w-100">Don't have an account? <a href="javascript:;" className="text-danger">Sign Up</a></p>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

            </div>
        </>
    )
}
