import React from 'react'
import Breadcrumb from '../Components/Breadcrumb'
import AboutComp from '../Components/AboutComp'

export default function Aboutus() {
    return (
        <>
            <div className="page-content">
                <Breadcrumb title={"About Us"}></Breadcrumb>
                <AboutComp></AboutComp>
            </div>
        </>
    )
}
