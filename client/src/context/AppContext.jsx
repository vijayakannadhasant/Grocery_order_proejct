import {createContext , useContext} from 'react'
import { useState , useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import { dummyProducts } from '../assets/assets';
import { toast } from 'react-hot-toast';
export const AppContext = createContext();
export const AppContextProvider = ({children}) => {
    const currency = import.meta.VITE_CURRENCY;
    const navigate = useNavigate(); 
    const [user , setuser] = useState(false)
    const [isSeller , setIsSeller] = useState(false)
    const {ShowUserLogin , setShowUserLogin} = useState(true)
    const [products , setProducts] = useState([])
    const [cartItems , setcartItems] = useState({})
    
    const fetchProducts = async()=>{
        setProducts(dummyProducts)
    }

    const addToCart = (itemId)=>{ 
        let cartData = structuredClone(cartItems)
        
        if(cartData[itemId]){
            cartData[itemId] += 1;
        }
        else{
            cartData[itemId] = 1;
        }
        setcartItems(cartData)
       toast.success("Added the cart");

    }
   const updateCartItme =(itemId , quantity)=>{
   let cartData = structuredClone(cartItems);
   cartData[itemId] = quantity;
   setcartItems(cartData)
   toast.success("updated successfully")
   }

   const removeFromCart=(itemId , quantity)=>{
   let cartData = structuredClone(cartItems);
   if(cartData[itemId]){
     cartData[itemId] -= 1;
     if(cartData[itemId] === 0){
        delete cartData(itemId);
     }
   }
  toast.success("removed from card successfully")
  setcartItems(cartData);
   }

    useEffect(()=>{
        fetchProducts();
    },[])
    const value = { user,setuser,navigate,isSeller,setIsSeller , products ,
         currency , addToCart , updateCartItme , removeFromCart , cartItems , ShowUserLogin , setShowUserLogin}
    return <AppContext.Provider value = {value}>
       {children}
    </AppContext.Provider>
}

export const useAppContext = () =>{
    return useContext(AppContext);
}