
import userModal from "../models/user.js";
import coursesModal from "../models/courses.js";
import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();
 

router.get('/courses/purchasedCourses',async(req,res)=>{
try {
    let token=req.headers.authorization?.split(" ")[1];
    let decoded= jwt.verify(token,process.env.JWT_SECRET);

    let user =await userModal.find({
        username:decoded
    })
    if(!user){
        return res.status(404).json({
            message:"No user found"
        })
        }


        let courses=[];
        for(let id of user[0].purchasedCourses){
            console.log(id);
            let c =await coursesModal.findById(id)
            console.log(c);
            courses.push(c);
        }

        return res.status(201).json({
            message:"Courses are fetched",
            courses:courses
        })
} catch (error) {
    return res.status(500).json({
        message:error
    })
}
})

router.post('/courses/:courseId',async(req,res)=>{
try {
    let token=req.headers.authorization?.split(" ")[1];
    let id =req.params.courseId;
    console.log(token);
    let decoded= jwt.verify(token,process.env.JWT_SECRET);

    let user =await userModal.findOne({
       username:decoded
    })
    if(!user){
        return res.status(404).json({
            message:"No user found"
        })
        }



      if (user.purchasedCourses.some(course => course.toString() === id)) {
  return res.status(400).json({
    message: "You are not allowed to buy the same course again"
  });
}
user.purchasedCourses.push(id);
await user.save();
return res.status(201).json({
    message:"You have purchased the course",
    id:id
})

} catch (error) {
    return res.status(500).json({
        message:error
    })
}
})

router.get('/courses',async(req,res)=>{
try {
   let cs= await coursesModal.find();

   if(!cs || cs.length==0){
    return res.status(401).json({
        message:"No courses available"
    })
   }

   return res.status(201).json({
    message:"Courses are out",
    course:cs
   })
} catch (error) {
    return res.status(500).json({
        message:error
    })
}
})




export default router;