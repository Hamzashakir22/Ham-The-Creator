import React from 'react';
import { WomensData } from '../assets/WomenData'; // Ensure the path to your data file is correct

const WomensCollection = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <header className="py-16 px-4 border-b border-gray-100 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extralight tracking-[0.2em] uppercase text-gray-900">
            Women's Edit
          </h1>
          <p className="mt-4 text-gray-500 text-sm uppercase tracking-widest font-medium">
            Winter Collection 2025
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Product Count & Sort */}
        <div className="flex justify-between items-center mb-10 border-b pb-4">
          <p className="text-xs text-gray-400 uppercase font-bold tracking-tighter">
            {WomensData.length} Products Found
          </p>
          <select className="text-xs uppercase tracking-widest font-bold border-none bg-transparent focus:ring-0 cursor-pointer">
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-8 md:gap-y-16">
          {WomensData.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Image Aspect Ratio 3:4 for Fashion */}
              <div className="relative aspect-3/4 overflow-hidden bg-gray-100 rounded-sm">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Overlay Quick Add */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-white/90 backdrop-blur-sm">
                  <button className="w-full py-2 text-[10px] font-black uppercase tracking-widest border border-black hover:bg-black hover:text-white transition-colors">
                    Add to Bag
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-5 space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-[11px] md:text-xs font-bold text-gray-800 uppercase tracking-tight">
                    {product.name}
                  </h3>
                  <span className="text-xs font-black text-gray-900">
                    Rs.{product.price.toLocaleString()}
                  </span>
                </div>
                <p className="text-[10px] text-pink-500 font-semibold tracking-wider uppercase">
                  {product.color}
                </p>
                
                {/* Size Options */}
                <div className="flex gap-1.5 pt-2">
                  {product.sizes.map((size) => (
                    <span 
                      key={size} 
                      className="text-[9px] border border-gray-200 px-1.5 py-0.5 text-gray-400 font-medium group-hover:border-gray-400 group-hover:text-gray-900 transition-colors"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Simple Footer/Newsletter CTA */}
      <footer className="bg-gray-900 py-16 px-4 mt-20">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h2 className="text-xl font-light tracking-[0.3em] uppercase">Join the Club</h2>
          <p className="text-gray-400 text-xs mt-2 uppercase tracking-widest">Get 10% off your first order</p>
          <div className="mt-8 flex max-w-md mx-auto border-b border-gray-700 pb-2">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="bg-transparent border-none focus:ring-0 text-xs w-full tracking-widest"
            />
            <button className="text-xs font-bold tracking-widest uppercase">Sign Up</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WomensCollection;