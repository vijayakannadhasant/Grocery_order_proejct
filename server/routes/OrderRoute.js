
import express from 'express';
import { getUserOrders, getAllOrders, placeOrderCOD } from '../controllers/orderController.js';
import authUser from '../middleware/authUser.js';
import authSeller from '../middleware/authSeller.js';

const orderRouter = express.Router();
orderRouter.get('/user', authUser, getUserOrders);
orderRouter.get('/seller', authSeller, getAllOrders);
orderRouter.post('/cod', authUser, placeOrderCOD);

export default orderRouter;