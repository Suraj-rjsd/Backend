const express = require('express');
const connectDB = require('./db/db');
const Note = require('./models/note.model');
const dotenv = require('dotenv');
dotenv.config();


//DB Connection
connectDB();

const app = express();
app.use(express.json());


app.post('/notes',async(req, res)=>{
   const data = req.body

  await Note.create({
    title: data.title,
    age: data.age
   })
   res.status(201).json({
    message: "Note created successfully"
   })

})

app.get('/notes',async(req,res)=>{

    const notes = await Note.find()
    res.status(200).json({
        notes: notes
    });
})

app.delete('/notes/:id',async(req,res)=>{
    const id = req.params.id;

    await Note.findByIdAndDelete({
        _id: id
    });

    res.status(200).json({
        message: `Note with id ${id} deleted`
    });
    
})

app.patch('/notes/:id',async(req,res)=>{
    const id = req.params.id;
    const data = req.body;
    await Note.findByIdAndUpdate({
        _id: id
    }, data);

    res.status(200).json({
        message: `Note with id ${id} updated`
    });
    
})

module.exports = app;