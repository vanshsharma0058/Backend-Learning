const express=require('express');
const multer=require('multer')
const uploadFile=require('./services/storage.service')
const postModel=require("./models/post.model")
const cors=require('cors')
const app=express()
app.use(express.json())
app.use(cors())//use as a middleware for connect the frontend and backend
const upload=multer({storage:multer.memoryStorage()})

app.post('/create_post',upload.single('image'),async (req,res)=>{
const result=await uploadFile(req.file.buffer)
const post=await postModel.create({
    image:result.url,
    caption:req.body.caption
})
return res.status(201).json({
    message:"post is created",
    post:post,
})

})

app.get("/posts",async (req,res)=>{
    const posts=await postModel.find()

    return res.status(200).json({
        message:"Post fetch sucessfully ",
        posts
    })
})

app.delete("/posts/:id",async (req,res)=>{
    const id = req.params.id;
   const deletedPost= await postModel.findOneAndDelete({
        _id:id
    })
    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({
        message:"Post deleted successfully",
        post:deletedPost,
    })
})

module.exports=app