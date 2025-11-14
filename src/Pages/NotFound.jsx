import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'
export default function NotFound() {
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"404 Not Found"}></Breadcrumb>
                <section className="section-padding">
                    <div className="container">
                        <div className="text-center pb-3">
                            <h3 className="mb-0 h3 fw-bold">!OOPS</h3>
                            <p className="mb-0 text-capitalize">Not Found </p>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
