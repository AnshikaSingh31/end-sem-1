import { Router } from "express";
import {fetchblog,createblog } from "../controller/blogController";
import { Authmiddleware } from "../controller/authmiddleware";

const router = Router();

router.post("/blogs",Authmiddleware ,fetchblog);
router.get("/blogs", Authmiddleware, createblog);


export default router;