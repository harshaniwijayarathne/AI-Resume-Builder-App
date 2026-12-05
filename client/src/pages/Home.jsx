import React from 'react'
import Banner from '../components/Banner'
import Hero from '../components/home/Hero'
import Features from '../components/Features'
import Testimonial from '../components/Testimonial'

const Home = () => {
    return (
        <div>
            <Banner />
            <Hero />
            <Features />
            <Testimonial /><div className="flex items-center gap-2 text-sm text-green-600 bg-green-400/10  rounded-full px-6 py-1.5">
                <Zap width={14} />
                <span>Simple Process</span>
            </div>
            <Title title='Build your resume' description='Our streamlined process helps you create a professional resume in minutes with intelligent AI-powered tools and features.' />

        </div>
    )
}

export default Home
