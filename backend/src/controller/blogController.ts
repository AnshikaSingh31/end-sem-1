import type { Request,Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../db";
import { createblogSchema,fetchblogSchema, fetchspecificSchema } from "../utils/type";
import { Authmiddleware, type Authrequest } from "./authmiddleware";

export const createblog = async(req:Authrequest,res:Response)=>{
    const{success,data,error}=createblogSchema.safeParse(req.body);
        if(!success){
            return res.status(400).json({message:error.message});
        }
        const {title,content} = data;
        const blog = await prisma.blog.create({
            data:{title,content, authorId : "sdfds", userId: Number(req.userId)}
        })
        return res.status(201).json({
            message:"blog created successfully!!",
            blog
        })
}

export const fetchblog = async(req:Authrequest,res:Response)=>{
    const {success,data,error}=fetchblogSchema.safeParse(req.body);
    if(!success){
        return res.status(400).json({message:error.message});
    }
    const fetchall = await prisma.blog.findMany({
        where:{
            userId:Number(req.userId)        
        }
    })
    return res.status(201).json({
        message:"blog fetch sucessfully",
        fetchblog
    })

}

