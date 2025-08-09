const mongoose=require("mongoose");  
const Chat=require("./models/chats.js");
main()
.then((res)=>{
    console.log(res);
})
.catch((e)=>{
    console.log(e);
});

async function main() {                                       //define mongoose function 
    await mongoose.connect('mongodb://127.0.0.1:27017/fakeWhatsapp');
  
  }


  let allChats=[
    {
        from:"Neha",
        to:"preet",
        msg:"i love you",
        created_at:new Date()
    },
    {
        from:"Neha",
        to:"preet",
        msg:"i love you",
        created_at:new Date()
    },
    {
        from:"rohit",
        to:"mohit",
        msg:"teach us js callback",
        created_at:new Date()
    },
    {
        from:"anil",
        to:"sumit",
        msg:"where are you?",
        created_at:new Date()
    },
    {
        from:"anita",
        to:"radha",
        msg:"are you nuts ?",
        created_at:new Date()
    },
    {
        from:"tony",
        to:"peter",
        msg:"send me your exam sheets",
        created_at:new Date()
    },
    {
        from:"mahi",
        to:"sakshi",
        msg:"i am cuttong your relations",
        created_at: new Date() 
    }
  ];

//   Chat.insertMany(allChats)
//   .then((res)=>{
//     console.log("connection successful");
//   })
//   .catch((e)=>{
//     console.log(e);
//   })










