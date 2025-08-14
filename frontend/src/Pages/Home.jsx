import React from 'react'
import Hero from '../Components/Hero'
import LatestCollection from '../Components/LatestCollection'
import Bestseller from '../Components/Bestseller'
import OurPolicy from '../Components/OurPolicy'
import Newsletterbox from '../Components/Newsletterbox'

const Home = () => {
  return (
    <div>
       <Hero />
       <LatestCollection/>
       <Bestseller/>
       <OurPolicy/>
       <Newsletterbox/>
    </div>
  )
}

export default Home