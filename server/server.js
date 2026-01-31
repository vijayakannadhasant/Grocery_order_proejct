    import express from 'express'; 
    import cors from 'cors';
    import cookieParser from 'cookie-parser';
    import connectDB from './configs/db.js';
    import userRoute from './routes/userRoute.js';
    import sellerRouter from './routes/sellerRoutes.js';
    import connectCloudinary from './configs/cloudinary.js';
    import 'dotenv/config.js';
    import productRouter from './routes/productRoute.js';
    import cartRouter from './routes/cartRoute.js';
    import addressRouter from './routes/addressRoute.js';
    import orderRouter from './routes/OrderRoute.js';

    const app = express();
    const PORT  = process.env.PORT || 4000;
    await connectDB()
    await connectCloudinary();
    const allowedOrigins = ['http://localhost:5173']
        
    app.use(cors({origin: allowedOrigins , credentials: true}))
    app.use(express.json())
    app.use(cookieParser())

    app.get('/' , (req , res) => res.send("API is working SUCCESS.."));
    app.use('/api/user', userRoute);
    app.use('/api/seller', sellerRouter);
    app.use('/api/product', productRouter);
    app.use('/api/cart', cartRouter);
    app.use('/api/address', addressRouter);
    app.use('/api/order', orderRouter);
 


    app.listen(PORT , console.log(`Server is running on PORT ${PORT}`));