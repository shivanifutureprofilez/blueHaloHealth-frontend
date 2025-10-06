import React from 'react'
import Heading from './Heading';
import Icon from './Icon';

function Card({ feature, className }) {
  console.log("feature", feature)
  return (
    <div className={` text-[#F7F4F0] rounded-lg border border-gray-200 shadow-md overflow-hidden  h-auto justify-center items-center p-3 ${className}`}>
      <Icon icon={feature.icon} className=" hover:text-white  min-h-[55px] rounded-full min-w-[55px] text-black mb-2 border border-primary round-[10px] border-black p-2 md:ml-0 hover:bg-green-500 text-5xl" />
      {/* <Heading className="text-black" heading1={feature.title} content={feature.description}/> */}
      <h2 className='text-black'>
        {feature?.title}
      </h2>
      <p className='text-black space-x-4 '>
        {feature?.description}

      </p>
    </div>
  )
}
export default Card;