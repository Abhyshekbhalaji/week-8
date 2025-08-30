
import mongoose from "mongoose";
import connection from "../db/connect.js";

const userSchema= new connection.Schema({
username:String,
password:String,
purchasedCourses:[{ type: mongoose.Schema.Types.ObjectId, ref: "courses",unique:true }]
});

const userModal = new connection.model("users",userSchema);
export default userModal;