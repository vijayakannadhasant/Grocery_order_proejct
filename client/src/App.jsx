import React from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import { Route , Routes, useLocation } from 'react-router-dom'
import {Toaster} from "react-hot-toast";
import Footer from './components/Footer';
import Login from './components/Login';
import { useAppContext } from './context/AppContext';
  const App = () => {
  const isSellerPath = useLocation().pathname.includes('/seller')
  const {ShowUserLogin} = useAppContext()
   return (
     <div>
      {isSellerPath ? null :  <Navbar/>}
      {ShowUserLogin ? <Login /> : null}
      
      <Toaster />
       {
       <div className={`${isSellerPath ? "" : "px-6 md:px-16 1g:px-24 x1:px-32"}`}>
         <Routes>
          <Route path='/' element={<Home />} />
         </Routes>
       </div>
       }
      {!isSellerPath &&<Footer />}
     </div>
   )
 }
 
 export default App