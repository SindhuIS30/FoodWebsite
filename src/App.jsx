import React from 'react';
import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './Pages/HomePage/Home';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Profile from './Pages/Profile/Profile';
import { CartProvider } from "./CartContext";
import About from './Pages/AboutPage/About';
import { WishlistProvider } from "./WishlistContext";
import Wishlist from './Pages/Wishlist';
import OrderComponent from './Pages/order/OrderComponent';

const App = () => {
  return (
    <div>
      <CartProvider>
        <WishlistProvider>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/order' element={<OrderComponent/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/wishlist' element={<Wishlist />} />
      </Routes>
      <Footer/>
      </BrowserRouter>
      </WishlistProvider>
      </CartProvider>
    </div>
  )
}

export default App;
