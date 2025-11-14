import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'

export default function Orders() {
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"Order Page"}></Breadcrumb>
                <section className="section-padding">
                    <div className="container">
                        <div className="d-flex align-items-center px-3 py-2 border mb-4">
                            <div className="text-start">
                                <h4 className="mb-0 h4 fw-bold">Account - Orders</h4>
                            </div>
                        </div>
                        <div className="btn btn-dark btn-ecomm d-xl-none position-fixed top-50 start-0 translate-middle-y" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbarFilter"><span><i className="bi bi-person me-2"></i>Account</span></div>
                        <div className="row">
                            <div className="col-12 col-xl-3 filter-column">
                                <nav className="navbar navbar-expand-xl flex-wrap p-0">
                                    <div className="offcanvas offcanvas-start" tabindex="-1" id="offcanvasNavbarFilter" aria-labelledby="offcanvasNavbarFilterLabel">
                                        <div className="offcanvas-header">
                                            <h5 className="offcanvas-title mb-0 fw-bold text-uppercase" id="offcanvasNavbarFilterLabel">Account</h5>
                                            <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                                        </div>
                                        <div className="offcanvas-body account-menu">
                                            <div className="list-group w-100 rounded-0">
                                                <a href="account-dashboard.html" className="list-group-item"><i className="bi bi-house-door me-2"></i>Dashboard</a>
                                                <a href="account-orders.html" className="list-group-item active"><i className="bi bi-basket3 me-2"></i>Orders</a>
                                                <a href="account-profile.html" className="list-group-item"><i className="bi bi-person me-2"></i>Profile</a>
                                                <a href="account-edit-profile.html" className="list-group-item"><i className="bi bi-pencil me-2"></i>Edit Profile</a>
                                                <a href="account-saved-address.html" className="list-group-item"><i className="bi bi-pin-map me-2"></i>Saved Address</a>
                                                <a href="wishlist.html" className="list-group-item"><i className="bi bi-suit-heart me-2"></i>Wishlist</a>
                                                <a href="authentication-login.html" className="list-group-item"><i className="bi bi-power me-2"></i>Logout</a>
                                            </div>
                                        </div>
                                    </div>
                                </nav>
                            </div>
                            <div className="col-12 col-xl-9">

                                <div className="card rounded-0 mb-3 bg-light">
                                    <div className="card-body">
                                        <div className="d-flex flex-column flex-xl-row gap-3 align-items-center">
                                            <div className="">
                                                <h5 className="mb-1 fw-bold">All Orders</h5>
                                                <p className="mb-0">for anytime</p>
                                            </div>
                                            <div className="order-search flex-grow-1">
                                                <form>
                                                    <div className="position-relative">
                                                        <input type="text" className="form-control ps-5 rounded-0" placeholder="Search Product..." />
                                                        <span className="position-absolute top-50 product-show translate-middle-y"><i className="bi bi-search ms-3"></i></span>
                                                    </div>
                                                </form>
                                            </div>
                                            <div className="filter">
                                                <button type="button" className="btn btn-dark rounded-0" data-bs-toggle="modal" data-bs-target="#FilterOrders"><i className="bi bi-filter me-2"></i>Filter</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card rounded-0 mb-3">
                                    <div className="card-body">
                                        <div className="d-flex flex-column flex-xl-row gap-3">
                                            <div className="product-img">
                                                <img src="assets/images/featured-products/05.webp" width="120" alt="" />
                                            </div>
                                            <div className="product-info flex-grow-1">
                                                <h5 className="fw-bold mb-1">AKS - Checked Straight Kurta</h5>
                                                <p className="mb-0"> Women Pink & White Printed Straight Kurta</p>
                                                <div className="mt-3 hstack gap-2">
                                                    <button type="button" className="btn btn-sm border rounded-0">Size : XXL</button>
                                                    <button type="button" className="btn btn-sm border rounded-0">Qty : 2</button>
                                                </div>
                                            </div>
                                            <div className="d-none d-xl-block vr"></div>
                                            <div className="d-grid align-self-start align-self-xl-center">
                                                <button type="button" className="btn btn-outline-dark btn-ecomm">View Details</button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-footer rounded-0 bg-transparent">
                                        <div className="d-flex align-items-center gap-3">
                                            <p className="mb-1 fw-bold">Rate this Product</p>
                                            <div className="ratings">
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star h6"></i>
                                                <i className="bi bi-star h6"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card rounded-0 mb-3">
                                    <div className="card-body">
                                        <div className="d-flex flex-column flex-xl-row gap-3">
                                            <div className="product-img">
                                                <img src="assets/images/featured-products/02.webp" width="120" alt="" />
                                            </div>
                                            <div className="product-info flex-grow-1">
                                                <h5 className="fw-bold mb-1">AKS - Checked Straight Kurta</h5>
                                                <p className="mb-0"> Women Pink & White Printed Straight Kurta</p>
                                                <div className="mt-3 hstack gap-2">
                                                    <button type="button" className="btn btn-sm border rounded-0">Size : XXL</button>
                                                    <button type="button" className="btn btn-sm border rounded-0">Qty : 2</button>
                                                </div>
                                            </div>
                                            <div className="d-none d-xl-block vr"></div>
                                            <div className="d-grid align-self-start align-self-xl-center">
                                                <button type="button" className="btn btn-outline-dark btn-ecomm">View Details</button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-footer rounded-0 bg-transparent">
                                        <div className="d-flex align-items-center gap-3">
                                            <p className="mb-1 fw-bold">Rate this Product</p>
                                            <div className="ratings">
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star h6"></i>
                                                <i className="bi bi-star h6"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card rounded-0">
                                    <div className="card-body">
                                        <div className="d-flex flex-column flex-xl-row gap-3">
                                            <div className="product-img">
                                                <img src="assets/images/featured-products/06.webp" width="120" alt="" />
                                            </div>
                                            <div className="product-info flex-grow-1">
                                                <h5 className="fw-bold mb-1">AKS - Checked Straight Kurta</h5>
                                                <p className="mb-0"> Women Pink & White Printed Straight Kurta</p>
                                                <div className="mt-3 hstack gap-2">
                                                    <button type="button" className="btn btn-sm border rounded-0">Size : XXL</button>
                                                    <button type="button" className="btn btn-sm border rounded-0">Qty : 2</button>
                                                </div>
                                            </div>
                                            <div className="d-none d-xl-block vr"></div>
                                            <div className="d-grid align-self-start align-self-xl-center">
                                                <button type="button" className="btn btn-outline-dark btn-ecomm">View Details</button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-footer rounded-0 bg-transparent">
                                        <div className="d-flex align-items-center gap-3">
                                            <p className="mb-1 fw-bold">Rate this Product</p>
                                            <div className="ratings">
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star-fill text-warning h6"></i>
                                                <i className="bi bi-star h6"></i>
                                                <i className="bi bi-star h6"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>
                </section>

                <div className="modal" id="FilterOrders" tabindex="-1">
                    <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                        <div className="modal-content rounded-0">
                            <div className="modal-header">
                                <h5 className="modal-title fw-bold">Filter Orders</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                            </div>
                            <div className="modal-body">
                                <h6 className="mb-3 fw-bold">Status</h6>
                                <div className="status-radio d-flex flex-column gap-2">
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1" checked />
                                        <label className="form-check-label" for="flexRadioDefault1">
                                            All
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" />
                                        <label className="form-check-label" for="flexRadioDefault2">
                                            On the way
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault3" />
                                        <label className="form-check-label" for="flexRadioDefault3">
                                            Delivered
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault4" />
                                        <label className="form-check-label" for="flexRadioDefault4">
                                            Cancelled
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault5" />
                                        <label className="form-check-label" for="flexRadioDefault5">
                                            Returned
                                        </label>
                                    </div>
                                </div>
                                <hr />
                                <h6 className="mb-3 fw-bold">Time</h6>
                                <div className="status-radio d-flex flex-column gap-2">
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioTime" id="flexRadioDefault6" checked />
                                        <label className="form-check-label" for="flexRadioDefault6">
                                            Anytime
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioTime" id="flexRadioDefault7" />
                                        <label className="form-check-label" for="flexRadioDefault7">
                                            Last 30 days
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioTime" id="flexRadioDefault8" />
                                        <label className="form-check-label" for="flexRadioDefault8">
                                            Last 6 months
                                        </label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="flexRadioTime" id="flexRadioDefault9" />
                                        <label className="form-check-label" for="flexRadioDefault9">
                                            Last year
                                        </label>
                                    </div>
                                </div>

                            </div>
                            <div className="modal-footer">
                                <div className="d-flex align-items-center gap-3 w-100">
                                    <button type="button" className="btn btn-outline-dark btn-ecomm w-50">Clear Filters</button>
                                    <button type="button" className="btn btn-dark btn-ecomm w-50">Apply</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>



            </div>
        </>
    )
}
