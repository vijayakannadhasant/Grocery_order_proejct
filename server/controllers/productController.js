import {v2 as cloudinary} from 'cloudinary'
import connectCloudinary from "../configs/cloudinary.js"
import Product from '../models/Product.js'
import { upload } from '../configs/multer.js'

//Add Product : /api/product/add
export  const addProduct = async(req , res)=>{
  try{
    let productData = JSON.parse(req.body.productData)
    const images = req.files
    let imageUrl = await Promise.all( 
        images.map(async (item)=>{
            let result = await cloudinary.uploader.upload(item.path , {resource_type: 'image'})
            return result.secure_url;
        })
    )
    await Product.create({...productData , images : imageUrl})
    return res.json({success:true , message:"Product added successfully"})
  }
  catch(error){
  return res.status(500).json({success:false , message:error.message})
  }
}

//productList : /api/product/list
export const productList = async(req , res)=>{
 try{
  const products = await Product.find({})
  return res.json({success:true , products})
 }
 catch(error)
 {
     return res.status(500).json({success:false , message:error.message}) 
 }
}

//productById : /api/product/id
export const productById = async(req , res)=>{
  try{
   const {id} = req.body
   const product = await Product.findById(id)
   return res.json({success:true , product})
  }
  catch(error)
  {
    return res.status(500).json({success:false , message:error.message}) 
  }
}

//changeStock : /api/product/stock
export const changeStock = async(req , res)=>{
   try{
    const {id , inStock} = req.body
    await Product.findByIdAndUpdate(id , {inStock})
    return res.json({success:true , message:"Product stock status updated successfully"}) 
   }
   catch(error)
   {
    console.log(error.message);
    return res.status(500).json({success:false , message:error.message}) 
   }
}

 