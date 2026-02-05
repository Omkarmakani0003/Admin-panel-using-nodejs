import mongoose from 'mongoose'

const adminSchema = new mongoose.Schema({
    name:{
        type : String,
        require : true
    },
    email:{
        type : String,
        require : true
    },
    password:{
        type : String,
        require : true
    },
},
  {timestamps: true}
) 
export const admin = mongoose.model('admin',adminSchema)

