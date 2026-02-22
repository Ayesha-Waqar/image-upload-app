const express = require('express')
const multer = require('multer')
const cors = require('cors')
const uploadFile = require('./services/storage.service')
const postModels = require('./models/post.model')

const app = express();
app.use(cors())
app.use(express.json());


const storage = multer.memoryStorage()
const upload = multer({ storage: storage })// middleware for img format 

app.post('/createPost' ,upload.single("image"), async(req,res)=>{
    // console.log(req.body)
    // console.log(req.file)
    const result = await uploadFile(req.file.buffer);
    console.log(result);
    const post = await postModels.create({
        caption : req.body.caption,
        image : result.url
    })

    return res.status(201).json({
        message : "post created ",
        post 


    })

})

app.get('/createPost' , async(req,res)=>{
    const posts = await postModels.find() 

    return res.status(200).json({
        message : "fetched data" ,
        posts
    })
})

module.exports= app;