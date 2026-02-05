import bcrypt from 'bcrypt';
import { admin } from '../../Models/admin.js';
import jwt from 'jsonwebtoken';


export const LoadLogin = async(req,res) => {
   res.render('admin/login',{error : req.flash('errors')});
}

export const Login = async(req,res) => {

     try{
          const {email,password} = req.body;
    
          if(!email || !password){
             req.flash('errors',"Email and password are required")
             return res.redirect('/admin/')
          }
          const isExist = await admin.findOne({email})
          
          if(!isExist){
             req.flash('errors',"Email or password incorrect")
             return res.redirect('/admin/')
          }

           const password_verify = await bcrypt.compare(password,isExist.password)
           
           if(!password_verify){
             req.flash('errors',"Email or password incorrect")
             return res.redirect('/admin/')
           }
           const playload = {
               id: isExist._id,
               name : isExist.name,
               email : isExist.email
           }

           const token = jwt.sign(playload,process.env.JWTSECRET,{expiresIn:'1d'})
           res.cookie('token', token, {
                                    httpOnly: true,
                                    secure: false,
                                    sameSite: 'lax',
                                    maxAge: 24 * 60 * 60 * 1000 // 1 day
                              })
           req.flash('success',"Admin login successfully")
           return res.redirect('/admin/dashboard')

     }catch (e){
          console.log(e.message)
     }
}

export const Logout = (req,res) => {
    res.clearCookie('token')
    req.admin = ''
    return res.redirect('/admin/') 
}