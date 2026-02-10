const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
    const { name, email, password } = req.body;
    
    const user = await userModel.create({ name, email, password });

    // const isUserAlreadyExists = await userModel.findOne({ email });

    // if (isUserAlreadyExists) {
    //     return res.status(409).json({
    //         message: "User already exists",
    //     });
    // }
    

    const token = jwt.sign({ 
        id: user._id },
        process.env.JWT_SECRET
    )

    res.cookie("token", token)

    res.status(201).json({
        success: true,
        message: "User registered successfully",
        user,
      
    });
   
}

module.exports = { registerUser };