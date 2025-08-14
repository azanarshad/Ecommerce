import express from 'express';
import {placeOrder, placeOrderStripe,  allOrders, userOrders, updateOrderStatus, verifyStripe} from '../controllers/orderController.js'
import adminAuth from '../middleware/adminauth.js';
import authUser from '../middleware/auth.js';

const orderRouter = express.Router();

// Admin features
orderRouter.post('/list',adminAuth,allOrders);
orderRouter.post('/status',adminAuth,updateOrderStatus);

// Payment Features 

orderRouter.post('/place',authUser,placeOrder);
orderRouter.post('/stripe',authUser,placeOrderStripe);



// User features\
orderRouter.post('/userorders',authUser,userOrders);

// Verify stripe payment
orderRouter.post('/verifyStripe',authUser,verifyStripe);

export default orderRouter;