import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'
import FeaturedProducts from '../Components/FeaturedProducts'

export default function Feature() {
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"Latest Feature"}></Breadcrumb>
                <FeaturedProducts></FeaturedProducts>
            </div>
        </>
    )
}
