import adminModal from "../models/admin.js";
import coursesModal from "../models/courses.js";
import jwt from 'jsonwebtoken';
import express from 'express';


const router = express.Router();
// crud 
router.post('/courses',async(req,res)=>
    {

        try {
            let {title,description,price,imageLink,published} = req.body;
            let token =req.headers.authorization?.split(" ")[1];
        let {username} = await jwt.verify(token ,process.env.JWT_SECRET);
            let admin =await adminModal.findOne({
                username
            })
            if(!admin){
                return res.status(404).json({
                    message:"No admin is present please login again"
                })
            }
           let c= await coursesModal.create({
                title,description,price,imageLink,published
            })

            if(!c){
                return res.status(404).json({
                    message:"Unable to create the course currently"
                })
            }
            console.log(admin);
            admin.coursesOwned.push(c._id.toString());
            await admin.save();
            return res.status(201).json({
                message:"Course created successfully ",
                courseId:c._id
            })
        } catch (error) {
            return res.status(500).json({
                message:"Some error "+error
            })
        }
    }
)/*
{ 
  "title": "course title", 
  "description": "course description", 
  "price": 100, 
  "imageLink": "https://linktoimage.com", 
  "published": true 
}
*/

router.get('/courses',async(req,res)=>{
     try {
            let token =req.headers.authorization?.split(" ")[1];
        let {username} = await jwt.verify(token ,process.env.JWT_SECRET);
            let admin =await adminModal.findOne({
                username
            })
            if(!admin){
                return res.status(404).json({
                    message:"No admin is present please login again"
                })
            }
           let c= await coursesModal.find();

            if(!c || c.length === 0){
                return res.status(404).json({
                    message:"Unable to fetch any courses",
                    courses:[]
                })
            }
            await admin.save();
            return res.status(201).json({
                message:"Course fetched successfully",
                courses:c
            })
        } catch (error) {
            return res.status(500).json({
                message:"Some error "+error
            })
        }
})

router.put('/courses/:id',async(req,res)=>{
    let id=req.params.id;
    try {
        let {title,description,price,imageLink,published} = req.body;
         let token =req.headers.authorization?.split(" ")[1];
        let {username} = await jwt.verify(token ,process.env.JWT_SECRET);
            let admin =await adminModal.findOne({
                username
            })
            if(!admin){
                return res.status(404).json({
                    message:"No admin is present please login again"
                })
            }
            let match =false;
            
            for(let course of admin.coursesOwned){
       
              
                if(course==id){
                    match=true;
                }
            }
            if(!match){
                return res.status(403).json({
                    message:"Not allowed to edit others course"
                })
            }
            let course=await coursesModal.findByIdAndUpdate(
                id,
                {title,description,price,imageLink,published},
                {new:true}
            );
            if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        return res.status(200).json({
            message: "Course updated successfully",
            course
        });
        
    } catch (error) {
        return res.status(500).json({
            message:"Server Error "+error
        })
    }
} )
export default router;