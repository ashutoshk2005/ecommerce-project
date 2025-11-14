import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'

export default function Billingdetails() {
    <>
        <div className="page-content">
        <Breadcrumb title={"User Billing Detail"}></Breadcrumb>
        <section className="section-padding">
            <div className="container">
                <div className="d-flex align-items-center px-3 py-2 border mb-4">
                    <div className="text-start">
                        <h4 className="mb-0 h4 fw-bold">Billing Details</h4>
                    </div>
                </div>
                <div className="row g-4">
                    <div className="col-12 col-lg-8 col-xl-8">

                        <h6 className="fw-bold mb-3 py-2 px-3 bg-light">Personal Details</h6>
                        <div className="card rounded-0 mb-3">
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-12 col-lg-6">
                                        <div className="form-floating">
                                            <input type="text" className="form-control rounded-0" id="floatingFirstName" placeholder="First Name" />
                                            <label for="floatingFirstName">First Name</label>
                                        </div>
                                    </div>
                                    <div className="col-12 col-lg-6">
                                        <div className="form-floating">
                                            <input type="text" className="form-control rounded-0" id="floatingLastName" placeholder="Last Name" />
                                            <label for="floatingLastName">Last Name</label>
                                        </div>
                                    </div>
                                    <div className="col-12 col-lg-6">
                                        <div className="form-floating">
                                            <input type="text" className="form-control rounded-0" id="floatingEmail" placeholder="Email" />
                                            <label for="floatingEmail">Email</label>
                                        </div>
                                    </div>

                                    <div className="col-12 col-lg-6">
                                        <div className="form-floating">
                                            <input type="text" className="form-control rounded-0" id="floatingMobileNo" placeholder="Mobile No" />
                                            <label for="floatingMobileNo">Mobile No</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <h6 className="fw-bold mb-3 py-2 px-3 bg-light">Shipping Details</h6>
                        <div className="card rounded-0">
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-12 col-lg-12">
                                        <div className="form-floating">
                                            <input type="text" className="form-control rounded-0" id="floatingStreetAddress" placeholder="Street Address" />
                                            <label for="floatingStreetAddress">Street Address</label>
                                        </div>
                                    </div>
                                    <div className="col-12 col-lg-4">
                                        <div className="form-floating">
                                            <input type="text" className="form-control rounded-0" id="floatingZipCode" placeholder="Zip Code" />
                                            <label for="floatingZipCode">Zip Code</label>
                                        </div>
                                    </div>
                                    <div className="col-12 col-lg-4">
                                        <div className="form-floating">
                                            <input type="text" className="form-control rounded-0" id="floatingCity" placeholder="City" />
                                            <label for="floatingCity">City</label>
                                        </div>
                                    </div>
                                    <div className="col-12 col-lg-4">
                                        <div className="form-floating">
                                            <input type="text" className="form-control rounded-0" id="floatingCountry" placeholder="Country" />
                                            <label for="floatingCountry">Country</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </div>
                    <div className="col-12 col-lg-4 col-xl-4">
                        <div className="card rounded-0 mb-3">
                            <div className="card-body">
                                <h5 className="fw-bold mb-4">Order Summary</h5>
                                <div className="hstack align-items-center justify-content-between">
                                    <p className="mb-0">Bag Total</p>
                                    <p className="mb-0">$599.00</p>
                                </div>
                                <hr />
                                <div className="hstack align-items-center justify-content-between">
                                    <p className="mb-0">Bag discount</p>
                                    <p className="mb-0 text-success">- $178.00</p>
                                </div>
                                <hr />
                                <div className="hstack align-items-center justify-content-between">
                                    <p className="mb-0">Delivery</p>
                                    <p className="mb-0">$29.00</p>
                                </div>
                                <hr />
                                <div className="hstack align-items-center justify-content-between fw-bold text-content">
                                    <p className="mb-0">Total Amount</p>
                                    <p className="mb-0">$393.00</p>
                                </div>
                                <div className="d-grid mt-4">
                                    <button type="button" className="btn btn-dark btn-ecomm py-3 px-5">Continue</button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    </div>
    </>
  
}
