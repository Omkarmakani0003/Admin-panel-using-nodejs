import {admin} from '../Models/admin.js'
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config()

export const IsAuth = async(req,res,next) =>{

    const token = req.cookies.token
    
    if(!token){
        return res.redirect('/admin/')
    }
    try{
        const check = await jwt.verify(token,process.env.JWTSECRET)
        if(!check){
            req.flash('errors',"check feild")
            return res.status(401).redirect('login')
        }
        const admins = await admin.findById(check.id)
        if(!admins){
            req.flash('errors',"admin not found")
            return res.status(401).redirect('/admin/')
        }
        req.admin = admins
        next()
    }catch(error){
        if(error.message){
            res.clearCookie('token');
            req.admin = ''
            return res.redirect('/admin/')
        }
    }
}