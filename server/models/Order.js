    import mongoose from 'mongoose';
    import Address from './Address.js';
    const orderSchema = new mongoose.Schema({
        userId:{type:String , required:true},
        amount:{type:Number , required:true},
       items: [
    {
      product: {
        type: String,
        ref: 'product',          // Product model name
        required: true,
      },
      quantity: { type: Number, required: true },
    },
  ],
        address:{type:String , required:true , ref:'address'},
        status:{type:String , default:"pending"},
        paymentType:{type:String , required:true},
        isPaid:{type:Boolean , default:false},
    },{timestamps:true})

    const Order = mongoose.models.order || mongoose.model('order',orderSchema)
    export default Order;
