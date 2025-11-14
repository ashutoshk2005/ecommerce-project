import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbhar() {
    return (
        <>
            <header className="top-header">
                <nav className="navbar navbar-expand-xl w-100 navbar-dark container gap-3">
                    <a className="navbar-brand d-none d-xl-inline" href="index.html">
                        <img src="assets/images/logo.png" className="logo-img" alt="" /></a>
                    <a className="mobile-menu-btn d-inline d-xl-none" href="javascript:;" data-bs-toggle="offcanvas"
                        data-bs-target="#offcanvasNavbar">
                        <i className="bi bi-list"></i>
                    </a>
                    <div className="offcanvas offcanvas-start" tabIndex="-1" id="offcanvasNavbar">
                        <div className="offcanvas-header">
                            <div className="offcanvas-logo">
                                <img src="assets/images/logo.webp" className="logo-img" alt="" />
                            </div>
                            <button type="button" className="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                        </div>
                        <div className="offcanvas-body primary-menu">
                            <ul className="navbar-nav justify-content-start flex-grow-1 gap-1">
                                <li className="nav-item">
                                    <Link className="nav-link" to={"/"}>Home</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle dropdown-toggle-nocaret" href="tv-shows.html"
                                        data-bs-toggle="dropdown">
                                        Categories
                                    </a>
                                    <div className="dropdown-menu dropdown-large-menu">
                                        <div className="row">
                                            <div className="col-12 col-xl-4">
                                                <h6 className="large-menu-title">Fashion</h6>
                                                <ul className="list-unstyled">
                                                    <li><a href="javascript:;">Casual T-Shirts</a>
                                                    </li>
                                                    <li><a href="javascript:;">Formal Shirts</a>
                                                    </li>
                                                    <li><a href="javascript:;">Jackets</a>
                                                    </li>
                                                    <li><a href="javascript:;">Jeans</a>
                                                    </li>
                                                    <li><a href="javascript:;">Dresses</a>
                                                    </li>
                                                    <li><a href="javascript:;">Sneakers</a>
                                                    </li>
                                                    <li><a href="javascript:;">Belts</a>
                                                    </li>
                                                    <li><a href="javascript:;">Sports Shoes</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="col-12 col-xl-4">
                                                <h6 className="large-menu-title">Electronics</h6>
                                                <ul className="list-unstyled">
                                                    <li><a href="javascript:;">Mobiles</a>
                                                    </li>
                                                    <li><a href="javascript:;">Laptops</a>
                                                    </li>
                                                    <li><a href="javascript:;">Macbook</a>
                                                    </li>
                                                    <li><a href="javascript:;">Televisions</a>
                                                    </li>
                                                    <li><a href="javascript:;">Lighting</a>
                                                    </li>
                                                    <li><a href="javascript:;">Smart Watch</a>
                                                    </li>
                                                    <li><a href="javascript:;">Galaxy Phones</a>
                                                    </li>
                                                    <li><a href="javascript:;">PC Monitors</a>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="col-12 col-xl-4 d-none d-xl-block">
                                                <div className="pramotion-banner1">
                                                    <img src="assets/images/menu-img.webp" className="img-fluid" alt="" />
                                                </div>
                                            </div>

                                        </div>

                                    </div>
                                </li>
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle dropdown-toggle-nocaret" href="javascript:;" data-bs-toggle="dropdown">
                                        Shop
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li><Link className="dropdown-item" to={"cart"}>Cart</Link></li>
                                        <li><Link className="dropdown-item" to={"wishlist"}>Wishlist</Link></li>
                                        <li><Link className="dropdown-item" to={"productlist"}>Product Details</Link></li>
                                        <li><Link className="dropdown-item" to={"Payment"}>Payment Method</Link></li>
                                        <li><Link className="dropdown-item" to={"billing"}>Billing Details</Link></li>
                                        <li><a className="dropdown-item" href="address.html">Addresses</a></li>
                                        <li><a className="dropdown-item" href="shop-grid.html">Shop Grid</a></li>
                                        <li><a className="dropdown-item" href="shop-grid-type-4.html">Shop Grid 4</a></li>
                                        <li><a className="dropdown-item" href="shop-grid-type-5.html">Shop Grid 5</a></li>
                                        <li><a className="dropdown-item" href="search.html">Search</a></li>
                                    </ul>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to={"/aboutus"}>About</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to={"/contactus"}>Contact</Link>
                                </li>
                                  <li className="nav-item">
                                    <Link className="nav-link" to={"/feature"}>Features</Link>
                                </li>
                                  <li className="nav-item">
                                    <Link className="nav-link" to={"/Admin"}>Admin</Link>
                                </li>
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle dropdown-toggle-nocaret" href="javascript:;" data-bs-toggle="dropdown">
                                        <span>Amit Kumar</span>
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li><Link className="dropdown-item" to={"/dashboard"}>Dashboard</Link></li>
                                        <li><Link className="dropdown-item" to={"/orders"}>My Orders</Link></li>
                                        <li><Link className="dropdown-item" to={"/myprofile"}>My Profile</Link></li>
                                        <li><Link className="dropdown-item" to={"/editprofile"}>Edit Profile</Link></li>
                                        <li><Link className="dropdown-item" to={"/address"}>Addresses</Link></li>
                                        <li>
                                            <hr className="dropdown-divider" />
                                        </li>
                                        <li><Link className="dropdown-item" to={"/login"}>Login</Link></li>
                                        <li><Link className="dropdown-item" to={"/regisration"}>Register</Link></li>
                                        <li><Link className="dropdown-item" to={"/resetpassword"}>Password</Link></li>
                                    </ul>
                                </li>

                            </ul>
                        </div>
                    </div>
                    <ul className="navbar-nav secondary-menu flex-row">
                        <li className="nav-item">
                            <a className="nav-link dark-mode-icon" href="javascript:;">
                                <div className="mode-icon">
                                    <i className="bi bi-moon"></i>
                                </div>
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="search.html"><i className="bi bi-search"></i></a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="wishlist.html"><i className="bi bi-suit-heart"></i></a>
                        </li>
                        <li className="nav-item" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight">
                            <a className="nav-link position-relative" href="javascript:;">
                                <div className="cart-badge">8</div>
                                <i className="bi bi-basket2"></i>
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="account-dashboard.html"><i className="bi bi-person-circle"></i></a>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    )
}
