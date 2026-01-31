import React from 'react'
import { assets } from '../assets/assets'
import { useState } from 'react'    
import { useEffect } from 'react'
import { useAppContext } from '../context/AppContext'
const InputField = ({type , placeholder , name , handleChange , address})=>(
    <input className='w-full px-2 py-2.5 border border-gray-800 rounded outline-none text-gray-500 focus:border-primary transistion'
    type={type}
    placeholder={placeholder}
    onChange={handleChange}
    name={name}
    value={address[name]}
    required/>
)
const AddAddress = () => {

  const {axios , navigate , user , toast} = useAppContext(); 
  const [address , setAddress] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    zipCode:'',
    country:'',
    phone:'',
  })

  const handleChange = (e) =>{
    const {name , value} = e.target;
    setAddress((prevAddress)=>({
      ...prevAddress,
      [name]:value,
    }))
  }
  
  const onSubmitHandler = async(e)=>{
    e.preventDefault();
    try{
       const {data} = await axios.post('/api/address/add' , address)
       if(data.success)
       {
        toast.success(data.message)
        navigate('/cart')
       }
       else{
        toast.error(data.message)
       }
    }
    catch(error)
    {
       toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(!user)
    {
      navigate('/cart')
    }
  },[])
  return (
    <div className='mt-16 pb-16  '>
     <p className='text-2xl md:text-3xl text-gray-500'>Add Shipping
       <span className='font-semibold text-primary'>Address</span></p>
     <div className='flex flex-col-reverse md:flex-row justify-between mt-10  '>
        <div className=' flex-1 max-w-md  '>
         <form onSubmit={onSubmitHandler} className='space-y-3 mt-6 text-sm'>
          <div className='grid grid-cols-2 gap-3'>

          <InputField handleChange={handleChange} address={address} name='firstName' type="text" placeholder="firstname" />
          <InputField handleChange={handleChange} address={address} name='lastName' type="text" placeholder="LastName" />
          </div>
          <InputField handleChange={handleChange} address={address} name='email' type="email" placeholder="emailaddress" />
          <InputField handleChange={handleChange} address={address} name='street' type="text" placeholder="street" />

          <div className='grid grid-cols-2 gap-3'>
             <InputField handleChange={handleChange} address={address} name='city' type="text" placeholder="city" />
             <InputField handleChange={handleChange} address={address} name='state' type="text" placeholder="state" />
          </div>

          <div className='grid grid-cols-2 gap-3'>
             <InputField handleChange={handleChange} address={address} name='zipCode' type="text" placeholder="zip code" />
             <InputField handleChange={handleChange} address={address} name='country' type="text" placeholder="country" />
          </div>
            <InputField handleChange={handleChange} address={address} name='phone' type="text" placeholder="phone" />

            <button className='w-full mt-6 bg-primary-dull text-white py-3 hover:bg-primary-dull transistion cursor-pointer uppercase'>
               save address
            </button>
          </form> 
           
        </div>
        <img className='md:mr-16 mb-16 md:mt-0' src={assets.add_address_image} alt='Add Address'/>
     </div>
    </div>
    )
    }


export default AddAddress