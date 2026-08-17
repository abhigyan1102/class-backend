// // console.log('hello')
// import { log } from 'console'
// import fs from 'fs'
// // fs.writeFileSync("index.txt",'hiii')
// // fs.writeFileSync("index.html",'ye le')
// // let data = fs.readFileSync("index.txt")
// // console.log(data.toString(),"hello ji")
// console.log("1")
// fs.writeFile("index.css","hello ji",()={

// })
// // fs.mkdirSync("check")
// // fs.writeFileSync("new.txt","hiiiiiiiii")
// // fs.appendFileSync("new.txt","hello")
// // let data = fs.readFileSync("new.txt")
// // console.log(data.toString())
// // fs.unlinkSync("new.txt")
// // fs.rmdirSync("check")
// // fs.writeFile("home.txt","hello",()=>{
// //     console.log("meowww")
// // })
// // console.log("2")
// // console.log("A")
// // fs.appendFile
// // fs.un
// // setTimeout(()=>{
// //     console.log("Bob")
// // },2000)
// // let p = new Promise(()=>{
// //     console.log("yeah")
// // })
// // console.log('lets go')


// let os = require('os')
// console.log(os.totalmem()/1024/1024/1024)
// console.log(os.freemem()/1024/1024/1024)
// console.log(os.cpus())
// console.log(os.arch())
// console.log(os.uptime()/3600/24)
// console.log(os.userInfo());


// let https = require('http')
// let server = https.createServer((req,res)=>{
//     // console.log(req.url,'hiiiaiaiai')
//     // res.write("meow")
//     // res.end("kyuuuu")
//     // res.end("hanjiii")
//     if(req.url=="/"){
//     res.end("home")
//     }else if(req.url=="/about"){
//     res.end("about")
//     }
// })

// server.listen(3000,()=>{
//     console.log("server running...");
    
// })

let express = require('express')
let app = express()
// app.use(express.json())

// app.use((req,res,next)=>{
//     console.log("middleware");
//     next()
// })
// app.use((req,res,next)=>{
//     console.log("middleware 2");
//     next()
// })
app.post("/data",(req,res)=>{
    console.log(req.body,"body")
    res.send("Data Server")
})
app.get("/",(req,res)=>{
    res.send("home")
})
app.get("/about",(req,res)=>{
    res.send("about")
})
app.listen(3000,()=>{
    console.log("server running...");
})
app.get('/search',(req,res)=>{
    console.log(req.query,"hihihi")
    res.send("haiya")
    
})
app.get('/new/:id',(req,res)=>{
    let {id} = req.params
    res.send(id)
})
