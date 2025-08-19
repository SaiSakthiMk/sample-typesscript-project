import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { UserModel } from "./db";

const app = express();
app.use(express.json()); 
app.post("/api/v1/signup",async(req,res)=>{
    //zod manipulation ,hash the password
    const Username = req.body.Username
    const password = req.body.password
    await UserModel.create({
        Username:Username,
        password:password
    })

    res.json({
        message:"User Signed up"
    })
})
app.post("/api/v1/signIn",(req,res)=>{


})
app.post("/api/v1/content",(req,res)=>{


})
app.delete("/api/v1/content",(req,res)=>{

    
})
app.get("/api/v1/brain/:sharelink",(req,res)=>{


})
app.listen(3000);

