import React from 'react'
import './Navbar.css'
import basket from '../../assets/images/basket1.png'
function Navbar(){
  return (
    <>
    <div className="flex bg-zinc-100 justify-between ">
<div className="logo ">
  Preyas
</div>
<div className="menu flex items-center gap-5 ">
  <div className='links' >Home</div>
  <div className='links'>Menu</div>
  <div className='links'>Contact us</div>
  <div className='links'>jijiji</div>

</div>

<div className="buttons items-center me-5 flex gap-5 ">

<button className="p-2  hover:bg-gray-100">
  <img src={basket} alt="Basket" className="w-8 h-8 object-contain" />
</button>

  <button className='rounded-full login'>login</button>
</div>
</div>
    </>
  )
}

export default Navbar
