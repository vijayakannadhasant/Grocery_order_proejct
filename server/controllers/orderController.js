import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const placeOrderCOD = async(req , res)=>{
    try {
        const {userId, items, address} = req.body;
        if(!address || items.length === 0 ){
            
            return res.status(400).json({message:"Address and items are required"});
        }
        let amount = 0;
        for(let item of items)
        {
            let product = await Product.findById(item.product)
            amount = amount + (product.offerPrice * item.quantity)
        }
        //Add tax amount
        amount += Math.floor(amount * 0.02);
        await Order.create({
            userId,
            items,
            address,
            amount,
            paymentType:"COD",
            status:"placed",
        })
        return res.json({success:true ,message:"Order placed successfully"})
    }
 catch (error) {
    console.log(error.message);
    return res.status(500).json({message:"Error placing order"});
}
}

//Get Orders by user Id :/api/order/user
export const getUserOrders = async(req , res)=>{
    try{
      const userId = req.userId;      // ✅ from middleware
        const orders = await Order.find({userId,
            $or:[{paymentType:"COD"} , {isPaid:true}]
        }).populate('items.product address').sort({createdAt: -1})
       return res.json({success:true , orders})
    }
    catch(error)
    {
        return res.json({success:false , message:error.message})
    }
}   

//Get All Orders by user Id :/api/order/user
export const getAllOrders = async(req , res)=>{
    try{
         const orders = await Order.find({
            $or:[{paymentType:"COD"} , {isPaid:true}]
        }).populate('items.product address').sort({createdAt: -1})
       return res.json({success:true , orders})
    }
    catch(error)
    {
        return res.json({success:false , message:error.message})
    }
}   