import express from 'express';
import { login } from '../controllers/userController.js';
import 'dotenv/config.js';
import authUser from '../middleware/authUser.js';
import { isAuth , logout } from '../controllers/userController.js';
import { register } from '../controllers/userController.js';
const userRoute = express.Router();

userRoute.get('/is-auth' , authUser , isAuth);
userRoute.get('/logout' , logout)
userRoute.post('/register', register);
userRoute.post('/login' , login);   



export default userRoute;

  