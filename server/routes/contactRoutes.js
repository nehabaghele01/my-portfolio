const express = require("express");

const Message = require("../models/Message");


const router = express.Router();


router.post("/", async(req,res)=>{

    try{

        const newMessage = new Message(req.body);

        await newMessage.save();


        res.status(201).json({
            success:true,
            message:"Message saved"
        });


    }
    catch(error){

        res.status(500).json({
            success:false,
            error:error.message
        });

    }

});


module.exports = router;