import React from 'react'  
import {useEffect , useState} from 'react'                                                                                                                                                                                                                                      
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
const AllProducts = () => {

    const {searchQuery , setSearchQuery , products} = useAppContext()
    const [filterProducts , setFilterProducts] = useState([]);

    useEffect(()=>{
        if(searchQuery.length > 0){
            setFilterProducts(products.filter(
                product => product.name.toLowerCase().includes(searchQuery.toLowerCase())
            ))}
            else{
             setFilterProducts(products);
            }
    },[products , searchQuery]) 
  return (
    <div className='mt-20 flex flex-col border border-gray-600'>
        <div className='flex flex-col items-start w-max border border-indigo-600'>
        <p className='text-2xl font-medium uppercase'>All products</p>
        <div className='w-16 h-0.5 bg-primary rounded-full'></div>
        </div>

        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3  lg:grid-cols-5 gap-4 mt-5 border border-gray-600'>
           {filterProducts.filter((product) => product.inStock).map((product , index)=>(
            <ProductCard key={index} product={product}/>
           ))}
        </div>  
    </div>
  )
}

export default AllProducts