import { addAddress } from '../controllers/addressController.js';
import { getAddress } from '../controllers/addressController.js';
import express from 'express';
import authUser from '../middleware/authUser.js';

const addressRouter = express.Router();
addressRouter.post('/add',authUser , addAddress)
addressRouter.get('/get',authUser , getAddress)

export default addressRouter