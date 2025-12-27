import React from 'react'
import Women from '../assets/womens.jpg'
import Men from '../assets/mens.jfif'
import { Link } from 'react-router-dom'

const Collection = () => {
  return (
    <div className='text-center py-10 bg-white'>
      {/* Your bold Red Header */}
      <h1 className='font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl p-5 text-red-600 tracking-tighter underline' >
        COLLECTION
              </h1>
      
      <div className='flex flex-col md:flex-row justify-around gap-10 p-10'>
        
        {/* Mens Collection Card */}
        <Link to='/mens-collection'>
        <div className='relative group cursor-pointer flex-1 overflow-hidden h-150 bg-gray-100 rounded-2xl'>
          <img 
          src={Men}
            alt="Mens" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className='absolute inset-0 bg-black/20 flex flex-col justify-end p-8 text-left'>
            <h2 className='text-white text-3xl font-bold'>MENS COLLECTION</h2>
            <p className='text-white underline mt-2'>Shop Now</p>
          </div>
        </div>
        </Link>

        {/* Womens Collection Card */}
        <Link to='/womens-collection'>
        <div className='relative group cursor-pointer flex-1 overflow-hidden h-150 bg-gray-100 rounded-2xl'>
          <img 
            src={Women} 
            alt="Womens" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className='absolute inset-0 bg-black/20 flex flex-col justify-end p-8 text-left'>
            <h2 className='text-white text-3xl font-bold'>WOMENS COLLECTION</h2>
            <p className='text-white underline mt-2 font'>Shop Now</p>
          </div>
        </div>
        </Link>

      </div>
    </div>
  )
}

export default Collection