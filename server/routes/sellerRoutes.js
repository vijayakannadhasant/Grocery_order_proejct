import express from 'express';
import 'dotenv/config.js';
import authSeller from '../middleware/authSeller.js';
import { isSellerAuth , sellerLogout } from '../controllers/sellerController.js';
import { sellerLogin as login } from '../controllers/sellerController.js';
const sellerRouter = express.Router();

sellerRouter.get('/is-auth' , authSeller , isSellerAuth);
sellerRouter.get('/logout', authSeller , sellerLogout)
sellerRouter.post('/login' , login);   

export default sellerRouter;
