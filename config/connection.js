import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

export const connection = ()=> {
    try{
      mongoose.connect(process.env.DBURI)
     .then(()=>{ console.log('db connected successfully') })
     .catch(()=>{ console.log('Something went wrong')  })
    }catch(e){
      console.log(e)
    }
} 
