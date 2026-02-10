const albumModel = require('../models/album.model');
const jwt = require('jsonwebtoken');

async function createAlbum(req, res) {

        const { title,musics } = req.body;

        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics: musics
        });
        res.status(201).json({
            success: true,
            message: "Album created successfully",
            album:{
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics
            }
        });
    
}
async function getAllAlbums(req, res) {
    const albums = await albumModel.find().populate('artist').populate('musics');
    res.status(200).json({
        success: true,
        message: "Albums fetched successfully",
        albums
    });
}

async function getAlbumById(req, res) {
    const { id } = req.params;
    const album = await albumModel.findById(id).populate('artist').populate('musics');
    if (!album) {
        return res.status(404).json({
            message: "Album not found",
        });
    }
    res.status(200).json({
        success: true,
        message: "Album fetched successfully",
        album
    });
}

module.exports = { createAlbum, getAllAlbums, getAlbumById };