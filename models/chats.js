const mongoose=require("mongoose");    //require mongoose

const chatschema=new mongoose.Schema({
from:{
    type:String,
    required:true,
},
to:{
    type:String,
    required:true,
},
msg:{
    type:String,
    maxLength:50,
},
created_at:{
    type: Date,     //Date function to generate date.              //we also have updated_at
    required:true,
},

});


const Chat=mongoose.model("Chat",chatschema);

module.exports=Chat;

