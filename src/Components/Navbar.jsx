import React from "react";
import { CiSearch, CiMenuFries, CiShoppingCart } from "react-icons/ci";
import {Link} from 'react-router-dom'

const Navbar = () => {


  return (
    <nav className="flex justify-between items-center p-5 max-w-7xl mx-auto">
      {/* Left: Navigation (Using ul for semantics) */}
      <ul className="flex gap-5 items-center flex-1">
        <li className="flex items-center gap-2 cursor-pointer hover:text-gray-600 transition-colors">
          <CiMenuFries strokeWidth={1} />
          <span className="hidden md:inline">Menu</span>
        </li>
        <li className="flex items-center gap-2 cursor-pointer hover:text-gray-600 transition-colors">
          <CiSearch strokeWidth={1} />
          <span className="hidden md:inline">Search</span>
        </li>
      </ul>

      {/* Center: Branding */}
      <div className="font-bold text-2xl tracking-tighter whitespace-nowra">
        HAM THE CREATOR
        <hr />
      </div>

      {/* Right: Actions */}
      <div className="flex gap-5 items-center flex-1 justify-end">
        {/* Fixed the tel: protocol for the phone number */}
        <a 
          href="tel:+923259109176" 
          className="text-sm font-medium hover:underline hidden sm:block"
        >
          Call Us.
        </a>
        <Link to='/cart'>
          <div className="relative cursor-pointer hover:text-gray-600 transition-colors">
            <CiShoppingCart size={24} />
            {/* Optional: Small badge for cart items */}
            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
              0
            </span>
          </div>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;