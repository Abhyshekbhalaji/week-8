import connection from "../db/connect.js";

const coursesSchema=new connection.Schema({
title:String,
description:String,
price:Number,
imageLink:String,
published:{type:Boolean ,default:false}
});
/*
"title": "updated course title", 
  "description": "updated course description", 
  "price": 100, 
  "imageLink": "https://updatedlinktoimage.com", 
  "published": false
 */

const coursesModal= new connection.model('courses',coursesSchema);
export default coursesModal;