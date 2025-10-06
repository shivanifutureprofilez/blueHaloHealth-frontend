import React from 'react'
import Layout from '../components/Layout'
import Banner from './Banner'
import About from './About'
import Importance from './Importance'

export default function Page() {
  return (
   <Layout>
        <Banner/>
    {/* <div class="hero_bg pt-[118px] lg:pt-[128px] pb-[50px] lg:pb-[98px]">
        <div class="mx-auto container sm:container md:container lg:container 
        xl:max-w-[1230px]  px-4">
            </div>
            </div> */}
        <About/>
        <Importance/>
   </Layout>
  )
}
