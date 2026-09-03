const express = require('express')
const app = express();
const fs = require('fs')
app.set("'view engine",'ejs')

app.get("/",(req,res)=>{
    fs.readdir('./files',(err,files)=>{
        if(err) return res.status(500).res.send(err);
        res.render("index", { files });
        
    })
    res.send("kyu re")
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000")

})