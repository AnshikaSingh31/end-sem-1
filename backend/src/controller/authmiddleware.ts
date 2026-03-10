import type { Request,Response,NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { id } from "zod/locales";

export interface Authrequest extends Request{
    userId? :string
};

export function Authmiddleware(
    req:Authrequest,
    res:Response,
    next:NextFunction
){
    const token = req.headers.authorization;
    if(!token){
        res.status(404).json("token missing");
        return;
    }
    const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET as string
    ) as JwtPayload

    req.userId=decoded.userId;
    next()
}

