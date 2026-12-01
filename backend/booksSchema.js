import mongoose from 'mongoose';
const BookScheme= new mongoose.Schema({
    booktitle:{
     type:String,
     required:true   
    },
    PubYear:Number,
    author:String,
    Topic:String, 
    formate:String
    
    })
    
    export default mongoose.model('bookmodel', BookScheme, 'BookCollection2');
  