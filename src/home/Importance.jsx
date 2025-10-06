import React from 'react'
import Heading from '../components/Heading';
import Card from '../components/Card';
import { GrCertificate } from "react-icons/gr";
import { TiSpiral } from "react-icons/ti";
import { FaRegHandshake } from "react-icons/fa";
import { TbBadge } from "react-icons/tb";
import Icon from '../components/Icon';
import { FaBeer } from 'react-icons/fa'; // 1. Import the icon

function Importance() {

   const features = [ 
    {
      "title": "Experienced Certified Therapists",
      "description": "Evidence-based behavioral interventions for skill development",
      "icon": <GrCertificate className="hover:bg-yellow-700 bg-[#4B9B711A] hover:text-white text-5xl min-h-[55px] rounded-full min-w-[55px] text-yellow-700 mb-2 border border-primary round-[10px] border-yellow-700 p-2"/>
    },
    {
      "title": "Age Specific, Individualized Care",
      "description": "Evidence-based behavioral interventions for skill development",
      "icon": <TiSpiral className="hover:bg-yellow-700 bg-[#4B9B711A] hover:text-white text-5xl min-h-[55px] rounded-full min-w-[55px] text-yellow-700 mb-2 border border-primary round-[10px] border-yellow-700 p-2"/>
    },
    {
      "title": "School & Healthcare Partnerships",
      "description": "Evidence-based behavioral interventions for skill development",
      "icon": <FaRegHandshake className="hover:bg-yellow-700 bg-[#4B9B711A] hover:text-white text-5xl min-h-[55px] rounded-full min-w-[55px] text-yellow-700 mb-2 border border-primary round-[10px] border-yellow-700 p-2"/>
    },
    {
      "title": "HIPAA-Compliant Privacy",
      "description": "Evidence-based behavioral interventions for skill development",
      "icon": <TbBadge className="hover:bg-yellow-700 bg-[#4B9B711A] hover:text-white text-5xl min-h-[55px] rounded-full min-w-[55px] text-yellow-700 mb-2 border border-primary round-[10px] border-yellow-700 p-2"/>
    }
  ]
console.log("features" ,features)

  return (
    <div className='bg-[#4B9B711A]'>
    <div className='container mx-auto '>
        <div className=''>
            <Heading className="text-black text-center" heading1={"Why Families Choose"} heading2={" BlueHaloHealth"} content={"Trusted expertise, personalized care, and proven results for every stage of development."}/>
        </div>
        <hr className="mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 ">
        {features?.map((feature) => (
          <Card className={`bg-white rounded-xl`} feature={feature} />
        ))} 
      </div>
    </div>
    </div>
  )
}

export default Importance;