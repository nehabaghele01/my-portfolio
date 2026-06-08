const dns = require("dns");

dns.setDefaultResultOrder("ipv4first");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const app = express();


// middleware
app.use(cors());
app.use(express.json());


// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log("Mongo Error:", error.message);
});


// test route
app.get("/", (req,res)=>{
    res.send("Portfolio Backend Running");
});


// routes
const contactRoutes = require("./routes/contactRoutes");

app.use("/api/contact", contactRoutes);



const PORT = 5000;

app.listen(PORT, ()=>{
    console.log(`Server running on ${PORT}`);
});