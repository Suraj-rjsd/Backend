const musicModel = require('../models/music.model');
const { uploadMusic } = require('../services/storage.service');


const createMusic = async (req, res) => {

        const { title } = req.body;
        const file = req.file;

        const result = await uploadMusic(file.buffer.toString('base64'));
        const music = await musicModel.create({
            title,
            url: result.url,
            artist: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Music created successfully",
            music:{
                id: music._id,
                title: music.title,
                url: music.url,
                artist: music.artist
            }
        });
    
}

const getAllMusics = async (req, res) => {
    const musics = await musicModel.find().limit(1).populate('artist');

    res.status(200).json({
        success: true,
        message: "Musics fetched successfully",
        musics
    });
}

module.exports = { createMusic, getAllMusics };