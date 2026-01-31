import express from "express"
import { addProduct } from "../controllers/productController.js"
import { productById } from "../controllers/productController.js"
import { productList } from "../controllers/productController.js"    
import authSeller from "../middleware/authSeller.js";
import { changeStock } from "../controllers/productController.js";
 import { upload } from "../configs/multer.js";
const productRouter = express.Router();

productRouter.post('/add' , upload.array(["images"]) ,authSeller ,  addProduct)
productRouter.get('/list',productList)
productRouter.get('/id', productById)
productRouter.post('/stock',authSeller , changeStock)

export default productRouter;