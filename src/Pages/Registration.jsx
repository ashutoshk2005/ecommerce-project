import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'

export default function Registration() {
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"Create Account"}></Breadcrumb>
                <section className="section-padding">
                    <div className="container">
                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-5 col-xxl-5 mx-auto">
                                <div className="card rounded-0">
                                    <div className="card-body p-4">
                                        <h4 className="mb-0 fw-bold text-center">Registration</h4>
                                        <hr />
                                        <p className="mb-2">Join / Sign Up using</p>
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
                                                    <label for="exampleName" className="form-label">Name</label>
                                                    <input type="text" className="form-control rounded-0" id="exampleName" />
                                                </div>
                                                <div className="col-12">
                                                    <label for="exampleMobile" className="form-label">Mobile</label>
                                                    <input type="text" className="form-control rounded-0" id="exampleMobile" />
                                                </div>
                                                <div className="col-12">
                                                    <label for="exampleEmail" className="form-label">Email ID</label>
                                                    <input type="text" className="form-control rounded-0" id="exampleEmail" />
                                                </div>
                                                <div className="col-12">
                                                    <label for="examplePassword" className="form-label">Password</label>
                                                    <input type="text" className="form-control rounded-0" id="examplePassword" />
                                                </div>
                                                <div className="col-12">
                                                    <div className="form-check">
                                                        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                        <label className="form-check-label" for="flexCheckDefault">
                                                            I agree to Terms and Conditions
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="col-12">
                                                    <hr className="my-0" />
                                                </div>
                                                <div className="col-12">
                                                    <button type="button" className="btn btn-dark rounded-0 btn-ecomm w-100">Sign Up</button>
                                                </div>
                                                <div className="col-12 text-center">
                                                    <p className="mb-0 rounded-0 w-100">Already have an account? <a href="javascript:;" className="text-danger">Sign In</a></p>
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
