const express = require('express');
const connectDB = require('./db/db');
const post = require('./models/post.model');
const multer = require('multer');
const uploadImage = require('./services/storage.service');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }))


const upload = multer({storage: multer.memoryStorage()})

app.post('/create-post',upload.single('image'), async (req, res) => {

    const result = await uploadImage(req.file.buffer);

    await post.create({
        imageUrl: result.url,
        content: req.body.content
    })
    res.status(201).json({
        message: "Post created successfully"
    })

    
})

app.get('/posts',async (req,res)=>{
    const posts = await post.find();
    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
})

app.delete('/posts/:id', async(req,res)=>{
    const id = req.params.id;
    await post.findByIdAndDelete({
        _id: id
    });
    res.status(200).json({
        message: "Post deleted successfully"
    })
})






module.exports = app;