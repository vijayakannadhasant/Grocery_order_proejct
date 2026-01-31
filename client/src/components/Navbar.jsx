    import React ,{useEffect} from 'react'
    import { NavLink } from 'react-router-dom'
    import {assets} from '../assets/assets'
    import { useAppContext } from '../context/AppContext'
    const Navbar = () => {
        const [open, setOpen] = React.useState(false)
        const {user, setuser , ShowUserLogin , setShowUserLogin , navigate , searchQuery , setSearchQuery , getCartCount} = useAppContext();
        const {axios , toast}  = useAppContext();    

     const logout = async () => {
  try {
    const { data } = await axios.get('/api/user/logout');

    if (data?.success) {
      toast.success(data.message);
      setuser(null);          // 🔥 triggers UI update immediately
      setShowUserLogin(false);
      navigate('/');
    }
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Logout failed"
    );
  }
};


        useEffect(()=>{
           if(searchQuery.length > 0){
            navigate('/products')
           }
        },[searchQuery])
        return (
        <nav className="flex justify-between px-8 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
                <NavLink to='/' onClick={()=>setOpen(false)}>
                    <img src={assets.logo} className="w-20 h-20 " alt=" Logo" />
                </NavLink>

                {/* Desktop Menu */}
                <div className="hidden sm:flex items-center gap-8">
                    <NavLink to='/'>Home</NavLink>
                    <NavLink to='/products'>All products</NavLink>
                 

                    <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-900 px-3 rounded-full">
                        <input onChange = {(e)=>setSearchQuery(e.target.value)} className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" type="text" placeholder="Search products" />
                        <img src={assets.search_icon} alt="Search Icon" className="w-4 h-4" />
                    </div>
                    <div onClick={()=>navigate("/cart")} className="relative cursor-pointer">
                        <img src={assets.nav_cart_icon} alt="Cart " className="w-6 opacity-90"/>
                        <button className="absolute -top-1 -right-4 text-xs text-white bg-blue-500 w-[18px] h-[18px] rounded-full">{getCartCount()}</button>
                    </div>
                    {!user ?
               
                    (
               <button onClick = {()=>setShowUserLogin(true)} className="cursort-pointer px-3 py-2 bg-indigo-300 hover:bg-primary-dull transisiton text-black rounded-full">
                        Login_user
                    </button> 
                     
                )
               

                    :
                    (   
                        <div className='relative group z-30'>
                            <img src={assets.profile_icon} alt="profile_icon" className='w-10'/>
                            <ul className='hidden group-hover:block absolute top-10 right-0 bg-white shadow border border-gray-400 py-2.5 W-30 rounded-md text-sm Z-40'>
                                <li onClick={()=> navigate("my-orders")} className='p-1.5 pl-3 hover:bg-primary-dull cursor-pointer' >My Order</li>
                                <li onClick={logout} className='p-1.5 pl-3 hover:bg-primary-dull  cursor-pointer ' >Logout</li>
                            </ul>
                        </div>
                    )
                    }
                </div>
          <div className='flex items-center gap-6 sm:hidden'>
                {/* Mobile only cart */}
                <div onClick={()=>navigate("/cart")} className="relative cursor-pointer">
                    <img src={assets.nav_cart_icon} alt="Cart " className="w-6 opacity-90"/>
                    <button className="absolute -top-1 -right-4 text-xs text-white bg-blue-500 w-[18px] h-[18px] rounded-full">
                    {getCartCount()}
                    </button>
                </div>

                {/* Mobile menu button */}
                <button onClick={() => setOpen(!open)} aria-label="Menu">
                    <img src={assets.menu_icon} alt="Menu Icon" />
                </button>
                </div>

                {/* Mobile Menu */}
                { open && (
  <div className="absolute top-[60px] left-0 w-full bg-white shadow-md py-4 
                  flex flex-col items-start gap-2 px-5 text-sm 
                  sm:hidden z-50">
                                        <NavLink to='/' onClick={()=> setOpen(false)}>Home</NavLink>
                    <NavLink to='/products' onClick={()=> setOpen(false)}>All products</NavLink>
                    {
                    user && 
                    <NavLink to='/products' onClick={()=> setOpen(false)}>My orders</NavLink>
                    }
                     
                    {!user ? (<button 
                    onClick={()=>{
                    setOpen(false)
                    setShowUserLogin(true)
                    }}className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm">
                        Login
                    </button>):
                    (<button onClick={logout} className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm">
                        Logout
                    </button>)
                    }
                </div>
    )}
            </nav>
    )
    }

    export default Navbar