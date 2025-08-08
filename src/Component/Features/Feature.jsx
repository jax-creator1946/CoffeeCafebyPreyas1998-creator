import React from 'react'
import coffee from '../../assets/images/coffee.jpg'
import './Feature.css'
import Button from '../Button/Button'
import ButtonHover from '../Button/ButtonHover'
const Feature = ({item,reverse}) => {
  return (
    <div className=" grid grid-cols-1 md:grid-cols-2  bg-white">
      {/* Left Content */}
<div className={`flex flex-col justify-center ${reverse ? "md:order-2 " : "md:order-1"} px-10 py-16 space-y-6`}>
        <p className="text-sm font-semibold text-amber-700 tracking-widest uppercase">
{item.l}    
    </p>

        <h2 className="text-5xl font-serif font-semibold text-gray-900 leading-snug">

{item.title}         </h2>

        <p className="text-gray-600 text-base max-w-md">
{item.description}</p>
        <div className="flex space-x-4 font-medium text-gray-800">
          {item.points.map((pt, index) => (
            <React.Fragment key={index}>
              <span className={index % 2 === 0 ? 'text-amber-800' : ''}>{pt}</span>
              {index < item.points.length - 1 && <span>•</span>}
            </React.Fragment>
          ))}
        </div>
        {/* <button className="mt-6 text-sm font-semibold btn-lg text-white bg-black  hover:opacity-75 inline-flex w-50  p-4 gap-1">

{item.btnLabel}          <span>➜</span>
        </button> */}
        <Button/>
        <ButtonHover/>
      </div>

      {/* Right Image */}
<div className={`w-full h-full flex items-center justify-center ${reverse ? "md:order-1" : "md:order-2"}`}>
        <div className="img w-full h-3/4">
        <img
          src={item.img}
          alt="Coffee"
          className="w-full h-full object-cover "
        />

        </div>
      </div>
    </div>
  )
}

export default Feature
