import Address from "../models/Address.js"
import mongoose from "mongoose"

//add addrerss : /api/address/add
export const addAddress = async(req , res)=>{
  try{
    const userId = req.userId;
    const address = req.body
    console.log('UserId:', userId);
console.log('Address payload:', address);
   await Address.create({...address , userId})
   return res.json({success:true , message:"Address added successfully"})
  }
  catch(error)
  {
    console.log(error.message);
    return res.status(500).json({success:false , message:error.message})
  }
}

export const getAddress = async(req , res)=>{
 try{
    const userId = req.userId;  
   const addresses = await Address.find({userId})
   return res.json({success:true , addresses})
 }
 catch(error)
 {
 console.log(error.message);
    return res.status(500).json({success:false , message:error.message})
 }
}
