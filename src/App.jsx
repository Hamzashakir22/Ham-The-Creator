import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import HomePage from "./Pages/HomePage.jsx";
import Cart from "./Pages/Cart.jsx";
import MensCollection from "./Pages/MensCollection.jsx";
import WomensCollection from "./Pages/WomensCollection.jsx";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      <Routes>
      <Route path="/mens-collection"  element={<MensCollection/>}/>
      <Route path="/womens-collection" element={<WomensCollection/>}/>
      </Routes>
    </>
  );
};

export default App;
