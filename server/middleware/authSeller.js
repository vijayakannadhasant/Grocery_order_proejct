import jwt from "jsonwebtoken";

const authSeller = async(req , res , next)=>{
    const {sellerToken} = req.cookies;
    try{
        if(!sellerToken)
        {
            return res.json({success:false , message: 'Not Authorized'});
        }
         const decoded = jwt.verify(sellerToken , process.env.JWT_SECRET);
                if(decoded.email === process.env.SELLER_EMAIL){
                    next(); 
                }
                else{
                    return res.status(401).json({success:false , message:"unauthoreized"})
                }
            }   
        catch(error){
            console.log(error.message);
            return res.status(401).json({success:false , message:"unauthoreized"})
        }
    }
export default authSeller;
