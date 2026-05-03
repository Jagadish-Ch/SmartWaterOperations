const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// const {AdminModel, UserModel, ReportModel} = require('./models/MySchema');
const { connectDB } = require('./config/mongooseDB');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const reportRoutes = require('./routes/reportRoutes');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000

app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: process.env.CLIENT_URL, credentials:true}));
connectDB();

app.get("/", (req,res) =>{
    res.send(`
        <center>
            <b><h1><i>WPM Server Api Redirect Links</i></h1></b>
            <br/>
            <a href="/api/admin"><h2>/admin</h2></a>\n\n
            <a href="/api/user"><h2>/user</h2></a>\n\n
            <a href="/api/report"><h2>/report</h2></a>
        </center>`
    )
});


// Routes
app.use("/api/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/user", userRoutes);
app.use("/report", reportRoutes);

app.listen(PORT, ()=>{
    console.log(`Server Running on PORT ${PORT}`);
});