import express from'express'
import dotenv from 'dotenv'
import connection from './connection.js'
import router from './router.js'

import cors from 'cors'   //frontend and backend connect cheyyan

dotenv.config()

const app =express()
app.use(express.json({limit:'50mb'}))
app.use(cors())
app.use('/api',router)



// console.log(process.env.PORT);

connection().then(()=>{
app.listen(process.env.PORT,()=>{

    console.log(`server created at http://localhost:${process.env.PORT}`);
    
})
}).catch((error)=>{
    console.log(error);
    
})
