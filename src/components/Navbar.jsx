import React from 'react'

const Navbar = () => {
  return (
   <nav className='flex justify-between px-6 border-b-[1px] border-zinc-700 py-6'>
    <div className="logo">
        <span className='text-xl text-blue-600 font-bold'>I <span className='italic font-bold text-fuchsia-500'>Taks</span></span>
    </div>
    <ul className="flex gap-10  ">
        <li className='cursor-pointer hover:text-fuchsia-300 transition-colors duration-200'>Home</li>
        <li className='cursor-pointer hover:text-fuchsia-300 transition-colors duration-200'>Your Tasks</li>
    </ul>
   </nav>
  )
}

export default Navbar