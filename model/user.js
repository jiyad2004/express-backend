import mongoose from "mongoose";

const userschema =new mongoose.Schema({                 //used for adding the datas to database with structure schema
name:{type:String},
email:{type:String},
password:{type:String}


})
export default mongoose.models.users||mongoose.model('user',userschema)