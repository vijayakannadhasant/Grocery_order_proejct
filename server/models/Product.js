import mongoose from "mongoose"
import 'dotenv/config.js';

const  productSchema = new mongoose.Schema({
 name:{type:String , required:true},
 price:{type:Number , required:true},
 description:{type:Array , required:true},
 images:{type:Array , required:true},
 category:{type:String , required:true},
 inStock:{type:Boolean , default:true},  
 offerPrice:{type:Number , required:true},
}, {timestamps: true})

const Product = mongoose.models.product || mongoose.model('product',productSchema)
export default Product;