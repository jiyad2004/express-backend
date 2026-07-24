import { Router } from "express";           //router for api path
// import { Register,login,Addprodect } from "./requesthandler.js";
import * as rh from "./requesthandler.js"
import {Auth} from "./middleware/Auth.js"

const router= Router()
console.log("router loaded");

router.route('/register').post(rh.Register)
router.route('/login').post(rh.login)
router.route('/add').post(Auth,rh.Addprodect)
router.route('/display').get(rh.GetData)
router.route('/display/:id').get(rh.GetSingleproduct)
router.route('/update/:id').put(Auth,rh.Updateproduct)
router.route('/delete/:id').delete(Auth,rh.Deleteproduct)
export default router