const express=require("express");
const app=express();
let users=[
    {
        id:1,name:"sreehari"
    }
]
app.get("/",(req,res)=>{
    res.json({message:"rest api is reunning"});
});
app.get("/users",(req,res)=>{
    res.json({users});
})
app.post("/login",(req,res)=>{
    let name1=req.get("name");
    if(name1===users.name);
    res.json("login successfull")

});

app.listen(4000,()=>{
    console.log(" Server running on port 4000");
});

