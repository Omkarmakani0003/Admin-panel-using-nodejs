import express from 'express'
const router = express.Router();
import { LoadLogin,Login,Logout } from '../../Controllers/AdminControllers/LoginController.js'
import { dashboard } from '../../Controllers/AdminControllers/DashboardController.js';
import { IsAuth } from '../../middleware/isAuth.js'

const Isloggein = (req,res,next) =>{
    if(req.cookies.token){
        return res.redirect('/admin/dashboard')
    }
    next()
}
router.get('/',Isloggein,LoadLogin)
router.post('/login',Isloggein,Login)

router.get('/dashboard',IsAuth,dashboard)
router.get('/logout',Logout)

router.use((req, res, next) => {
    res.render('admin/404')
})

export const admin = router;