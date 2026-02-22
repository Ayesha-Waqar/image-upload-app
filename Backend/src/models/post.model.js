const mongoose= require('mongoose')

const postSchema= new mongoose.Schema({
    image : String,
    caption : String
})
const postModel= mongoose.model("post",postSchema) //post ka data post mai add hoga

module.exports=postModel