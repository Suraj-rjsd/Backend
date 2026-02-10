const mongoose = require('mongoose');

const noteSchema= new mongoose.Schema({
    title: String,
    age: Number
})

const Note = mongoose.model('Note', noteSchema);

module.exports = Note;