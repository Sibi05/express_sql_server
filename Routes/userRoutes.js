import {createUserController,getAllUsersController,updateUserPasswordController,deleteUserController} from "../Controller/userController.js";
import express from 'express'

const userRoute = express.Router(); //post get put delete

userRoute.post('/signup', createUserController);
userRoute.get('/users', getAllUsersController); //newly added
userRoute.put('/updatepassword/:id', updateUserPasswordController); 
userRoute.delete('/delete/:id', deleteUserController);
export default userRoute