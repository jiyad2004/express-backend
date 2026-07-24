import userSchema from './model/user.js'
import prodectSchema from  './model/prodect.js'
import bcrypt from 'bcrypt'
import pkg from 'jsonwebtoken'
// import { response } from 'express'

const {sign} =pkg

export async function Register(req,res) {
const {name,email,password}=req.body    

if(!(name&&email&&password)){
    res.status(500).send({msg:"imvalid input"})

}else{
bcrypt.hash(password,10).then((hpwd)=>{
userSchema.create({name,email,password:hpwd}).then(()=>{
        res.status(200).send({msg:"success"})
    })
}).catch((err)=>{
        res.status(500).send({msg:"error"})
    })
}
}






export async function login(req,res) {
    const {email,password} = req.body
    if(!(email&&password))
        return res.status(400).send({msg:"invalid input"})
    const user=await userSchema.findOne({email})
if (!user)
    return res.status(404).send({msg:"user not found"});
const success =await bcrypt.compare(password,user.password)
if(success!==true)
    return res.status(401).send({msg:"password mismatch"})
const token = await sign({UserID:user._id},process.env.JWT_KEY,{expiresIn:'24h'})
res.status(200).send({token})

}




export async function Addprodect(req,res){

    const userid=req.user.UserID
const{title,price,image}=req.body

if (!(title&&price&&image)){
    return res.satus(400).send({msg:'invalid input'})
}else{
await prodectSchema.create({title,price,image,userid}).then(()=>{

    res.status(201).send({msg:"product added"})
}).catch((err)=>{
    res.status(500).send({msg:"error"})
})
}

}



export async function GetData(req,res){

    try {

        const data =await prodectSchema.find()
        return res.status(200).send(data)
        
    } catch (error) {
        return 
        res.status(500).send({msg:"error"})
    }


}





export async function GetSingleproduct(req,res) {

    try {
        const {id}=req.params;
        const data=await prodectSchema.findById(id)
        if(!data){
          return res.status(404).send({msg:"product not found"})
        }
        return res.status(200).send(data)
        
    } catch (error) {
        return res.status(500).send({msg:"server error"})
    }
    
}





export async function Updateproduct(req,res) {
    try {
      const {id}=req.params;
const{title,price,image}=req.body
 const userid=req.user.UserID
 if (!(title && price && image)) {
    return res.status(400).send({msg:"invalid input"})
 }

 const data =await prodectSchema.findOneAndUpdate(
{_id:id,userid},
{title,price,image}

 )
 if (!data) {
    return res.satus(404).send({msg:"data not found"})
    
 }
 return res.status(200).send({msg:"update successfully"})

 } catch (error) {
    return res.status(500).send({msg:"server error"})
}

}


    


export async function Deleteproduct(req,res) {
    try {
      const {id}=req.params;
const{title,price,image}=req.body
 const userid=req.user.UserID
 if (!(title && price && image)) {
    return res.status(400).send({msg:"invalid input"})
 }
 const data =await prodectSchema.findOneAndDelete(
{_id:id,userid},
{title,price,image}

 )
 if (!data) {
    return res.satus(404).send({msg:"data not found"})
    
 }
 return res.status(200).send({msg:"delete successfully"})
}catch (error){
return res.status(500).send({msg:"server error"})
}

}