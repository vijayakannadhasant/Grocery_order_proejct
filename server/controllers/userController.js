import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import 'dotenv/config.js';
export const register = async (req , res)=>{
    try{
        const {name , email , password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:"All fields are required"})
        }   
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(409).json({message:"User already exists"})
        }
       const hashedPassword = await bcrypt.hash(password , 10);
       const user = await User.create({name , email , password:hashedPassword})
       const token = jwt.sign({id:user._id}, process.env.JWT_SECRET , {expiresIn:'7d'})
       res.cookie('token' , token ,{
           httpOnly:true,
           secure:process.env.NODE_ENV === 'production',
           samesite:process.env.NODE_ENV === 'production' ? 'none' : 'strict',
           maxAge:7*24*60*60*1000,
       })   
       return res.status(200).json({success:true , user:{name:user.name , email:user.email}})
    } catch(error){
       console.log( error.message);
       res.status(500).json({success:false  , message:error.message})
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const passCheck = await bcrypt.compare(password, user.password);
        if (!passCheck) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: { name: user.name, email: user.email }
        });

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


//check : auth User
export const isAuth = async(req , res)=>{
    try{
        const userId = req.userId;
        const user = await User.findById(userId).select("-password");
        return res.json({success:true , user});
    }
    catch(error){
        console.log(error.message);
        return res.json({success:false , message:error.message})
    }
}

export const logout = (req , res)=>{
    try{
        res.clearCookie('token' , {
            httpOnly:true,
            secure:process.env.NODE_ENV === 'production',
            samesite:process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });
        return res.status(200).json({success:true , message:"logged out successfullyy"})
    }
    catch(error){
        console.log(error.message);
        return res.status(500).json({success:false , message:error.message})
    }
}

