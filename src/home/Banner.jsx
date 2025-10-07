import React from 'react'
import Heading from '../components/Heading'
import Button from '../components/Button'
export default function Banner() {
  return (
     <section className="relative min-h-[600px] lg:h-[800px] flex items-center justify-center pt-6 ">
      {/* mt-24 remove */}
      <div className="mx-auto container xl:max-w-[1440px] px-4 text-white flex flex-col lg:flex-row items-center justify-between gap-12">
      <img
        src='./homeBanner.png'
        alt="banner"
           className="absolute inset-0 w-full h-full object-cover z-[-1]"
      />
      <div className="absolute top-1/2 left-[40%] transform -translate-x-1/2 -translate-y-1/2">
        <Heading className="!text-white !font-[700] !text-6xl pb-2" heading1={"Empowering Families Through"} heading2={" Expert Therapy  & Support  "} content={"Individualized programs for children, teens, and adults with developmental or behavioral challenges. "}/>
         <div className="flex items-center space-x-4 mt-4 pt-4">
              <Button title={"Book Free Consultation"} className={`button`}/>
              <Button title={"Explore Our Services"} className={`button-white`}/>
         </div>
      </div>
    </div>
    </section>
  )
}