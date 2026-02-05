import express from 'express'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import cookieParser from 'cookie-parser'
import session from 'express-session'
import flash from 'connect-flash'
import {connection} from './config/connection.js'
import {admin} from './Routers/web/admin.route.js'

dotenv.config()
connection()

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended : true }))

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(session({
   secret:'thisissecret',
   resave: false,
   saveUninitialized: true,
}))

app.use(flash())
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));



app.use('/admin/',admin)

app.listen(process.env.PORT,()=>{
    console.log('server is running',process.env.PORT)
})