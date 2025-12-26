import handleResponse from "../middleware/responseHandler.js";
import registerUserService from "../models/registerModel.js";

export const register = async (req,res,next)=>{
    const {username,password,role,sq1,sq2} = req.body;

    try{
        const newUser = await registerUserService(username,password,role,sq1,sq2);
        handleResponse(res,201,"User created successfully",newUser);
    }
    catch(err){
        next(err);
    }
};