import React from 'react'

export default function Fotter() {
    return (
        <>
            <section className="footer-section bg-section-2 section-padding bg-dark">
                <div className="container">
                    <div className="row row-cols-1 row-cols-lg-4 g-4">
                        <div className="col">
                            <div className="footer-widget-6">
                                <img src="assets/images/logo.png"  className="logo-img mb-3" alt="" />
                                <h5 className="mb-3 fw-bold text-light">About Us</h5>
                                <p className="mb-2 text-light">E-commerce is buying and selling goods or services online, offering convenience, variety, global reach, and secure digital transactions anytime.</p>
                                
                            </div>
                        </div>
                        <div className="col">
                            <div className="footer-widget-7">
                                <h5 className="mb-3 fw-bold text-light">Explore</h5>
                                <ul className="widget-link list-unstyled text-light">
                                    <li><a href="javascript:;" className='text-light'>Fashion</a></li>
                                    <li><a href="javascript:;" className='text-light'>Women</a></li>
                                    <li><a href="javascript:;" className='text-light'>Furniture</a></li>
                                    <li><a href="javascript:;" className='text-light'>Shoes</a></li>
                                    <li><a href="javascript:;" className='text-light'>Topwear</a></li>
                                    <li><a href="javascript:;" className='text-light'>Brands</a></li>
                                    <li><a href="javascript:;" className='text-light'>Kids</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col">
                            <div className="footer-widget-8">
                                <h5 className="mb-3 fw-bold text-light">Company</h5>
                                <ul className="widget-link list-unstyled">
                                    <li><a href="javascript:;" className='text-light'>About Us</a></li>
                                    <li><a href="javascript:;" className='text-light'>Contact Us</a></li>
                                    <li><a href="javascript:;" className='text-light'>FAQ</a></li>
                                    <li><a href="javascript:;" className='text-light'>Privacy</a></li>
                                    <li><a href="javascript:;" className='text-light'>Terms</a></li>
                                    <li><a href="javascript:;" className='text-light'>Complaints</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col">
                            <div className="footer-widget-9">
                                <h5 className="mb-3 fw-bold text-light" >Follow Us</h5>
                                <div className="social-link d-flex align-items-center gap-2">
                                    <a href="javascript:;" className='text-light'><i className="bi bi-facebook"></i></a>
                                    <a href="javascript:;" className='text-light'><i className="bi bi-twitter"></i></a>
                                    <a href="javascript:;" className='text-light'><i className="bi bi-linkedin"></i></a>
                                    <a href="javascript:;" className='text-light'><i className="bi bi-youtube"></i></a>
                                    <a href="javascript:;" className='text-light'><i className="bi bi-instagram"></i></a>
                                </div>
                                <div className="mb-3 mt-3">
                                    <h5 className="mb-0 fw-bold text-light">Address</h5>
                                    <p className="mb-0 text-muted text-light">{import.meta.env.VITE_SITE_ADDRESS}</p>

                                </div>
                                <div className="mb-3 mt-3">
                                    <h5 className="mb-0 fw-bold text-light">Support</h5>
                                    <p className="mb-0 text-muted text-light">{import.meta.env.VITE_SITE_EMAIL}</p>
                                </div>
                                <div className="">
                                    <h5 className="mb-0 fw-bold text-light">Toll Free</h5>
                                    <p className="mb-0 text-muted text-light">{import.meta.env.VITE_SITE_PHONE}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="my-5"></div>
                    <div className="row">
                        <div className="col-12">
                            <div className="text-center">
                                <h5 className="fw-bold mb-3">Download Mobile App</h5>
                            </div>
                            <div className="app-icon d-flex flex-column flex-sm-row align-items-center justify-content-center gap-2">
                                <div>
                                    <a href="javascript:;" className='text-light'>
                                        <img src="assets/images/play-store.webp" width="160" alt="" />
                                    </a>
                                </div>
                                <div>
                                    <a href="javascript:;" className='text-light'>
                                        <img src="assets/images/apple-store.webp" width="160" alt="" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>


            <footer className="footer-strip text-center py-3 bg-section-2 border-top positon-absolute bottom-0">
                <p className="mb-0 text-muted">© 2022. www.example.com | All rights reserved.</p>
            </footer>

        </>
    )
}
