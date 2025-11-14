import React from 'react'
import BannerSlider from '../Components/BannerSlider'
import FeaturedProducts from '../Components/FeaturedProducts'
import LatestProducts from '../Components/LatestProducts'
import LatestOffer from '../Components/LatestOffer'
import TopCategories from '../Components/TopCategories'
import Newslater from '../Components/Newslater'

export default function HomePage() {
    return (
        <>
            <div className="page-content">
                <BannerSlider></BannerSlider>
                <FeaturedProducts></FeaturedProducts>
                <LatestProducts></LatestProducts>
                <LatestOffer></LatestOffer>
                <TopCategories></TopCategories>
                <Newslater></Newslater>
            </div>
        </>
    )
}
