const express = require('express');
const router = express.Router();
const musicController = require('../controllers/music.controller');
const albumController = require('../controllers/album.controller');
const authMiddleware = require('../middlewares/auth.middleware');



const multer = require('multer');
const upload = multer({
    storage: multer.memoryStorage(),
});


router.post('/upload',authMiddleware.authMiddleware, upload.single('music'), musicController.createMusic); 
router.post('/album',authMiddleware.authMiddleware, albumController.createAlbum);

router.get('/',authMiddleware.authUser, musicController.getAllMusics);
router.get('/album',authMiddleware.authUser, albumController.getAllAlbums);

router.get('/album/:id',authMiddleware.authUser, albumController.getAlbumById);




module.exports = router;