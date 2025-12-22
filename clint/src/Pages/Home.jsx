import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import { Exclusiveoffers } from '../components/Exclusiveoffers'
import { Testimonial } from '../components/Testimonial'
import Newsletter from '../components/Newsletter'

const Home = () => {
    return (
        <>
            <Hero />
            <FeaturedDestination/>
            <Exclusiveoffers/>
            <Testimonial/>
            <Newsletter/>
        </>
    )
}

export default Home