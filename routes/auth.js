import adminModal from "../models/admin.js";
import userModal from "../models/user.js";
import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';




const router = express.Router();


router.post('/admin/signup',async(req,res)=>{
 
    console.log(req.body);
    try {
        let {username,password}=req.body;
        let pass_hash=await bcrypt.hash(password,10);
        let admin=await adminModal.create({
            username:username,
            password:pass_hash
        })
        if(!admin){
            return res.status(404).json({
                message:"Username already available"
            })
        }

        return res.status(201).json({
            message:"Signed up"
        })


    } catch (error) {
        return res.status(500).json({
            message:"Server error"
        })
    }
})
router.post('/admin/signin',async(req,res)=>{ 
    try {
             let {username,password}=req.body;
             let user = await adminModal.findOne({
                username
             })
if( !user){
                return res.status(404).json({
                    message:"User not found"
                })
             }
             let check = await bcrypt.compare(password,user?.password);
             if(!check){
                 return res.status(404).json({
                    message:"Invalid creds"
                })
             }
             let token =jwt.sign({username},process.env.JWT_SECRET)
             return res.status(201).json({
                message:"Logged in",
                token:token
             }

             )
    } catch (error) {
        return res.status(500).json({
            message:"Server error"
        })
    }
})
router.post('/users/signup',async(req,res)=>{
    
    try {
        
              let {username,password}=req.body;
        let pass_hash=await bcrypt.hash(password,10);
        let user=await userModal.create({
            username:username,
            password:pass_hash
        })
        if(!user){
            return res.status(404).json({
                message:"Username already available"
            })
        }

        return res.status(201).json({
            message:"Signed up"
        })
    } catch (error) {
        return res.status(500).json({
            message:"Server error"
        })
    }
})
router.post('/users/signin',async(req,res)=>{
    try {
             let {username,password}=req.body;
             let user = await userModal.findOne({
                username
             })
if( !user){
                return res.status(404).json({
                    message:"User not found"
                })
             }
             let check = await bcrypt.compare(password,user?.password);
             if(!check){
                 return res.status(404).json({
                    message:"Invalid creds"
                })
             }
             let token =jwt.sign(username,process.env.JWT_SECRET)
             return res.status(201).json({
                message:"Logged in",
                token:token
             }

             )
    } catch (error) {
        return res.status(500).json({
            message:"Server error"
        })
    }
})

export default router;