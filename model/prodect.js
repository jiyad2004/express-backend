import mongoose from "mongoose";

const prodectSchema = new mongoose.Schema({
title:{type:String},
price:{type:String},
image:{type:String},
userid:{type:String}

})
export default mongoose.models.prodect||mongoose.model('prodect',prodectSchema)