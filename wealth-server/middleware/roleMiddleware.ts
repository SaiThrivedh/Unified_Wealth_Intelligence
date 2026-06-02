import {Request, Response, NextFunction} from "express"
import { JwtUser } from "../types";


const isAdmin = (req:Request, res:Response, next:NextFunction) =>{
    const role = req.user?.role;

    if(role !== "ADMIN"){
         res.status(403).json({ message: "Only admin can access" });
         return;
    }
    
    next();
}

export default isAdmin