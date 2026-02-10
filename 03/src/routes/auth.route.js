const express = require('express');
const authController = require('../controllers/auth.controller');


const router = express.Router();


router.post('/register', authController.registerUser);

router.get('/login', (req, res) => {
    console.log(req.cookies);
    res.send("Login route", req.cookies);
});




module.exports = router;