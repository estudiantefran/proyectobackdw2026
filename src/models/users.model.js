//1 importar las dependencias 
import mongoose from 'mongoose';
// 2. crear el esquema de usuario
const userSchema=new mongoose.Schema({
name:{
type:String,
required:true
},
email:{
    type:String,
    required:true,
    unique:true
},
password:{
    type:String,
    required:true
    
}
});

//crear el modelo de usuario es el que nos permita definir las aacciones
//que creamos con los controladoress

export const userModel = mongoose.model("user", userSchema); 