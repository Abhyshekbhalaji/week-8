
import connection from "../db/connect.js";

const adminSchema= new connection.Schema({
username:{type:String, unique:true
},
password:String,
coursesOwned:[String] ///_id
});

const adminModal = new connection.model("admins",adminSchema);
export default adminModal;