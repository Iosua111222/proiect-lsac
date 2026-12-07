import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import mongoose from "mongoose";

import authRoutes from './routes/auth.js'
import vlogRoutes from './routes/vlog.js'

dotenv.config()

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/vlogs", vlogRoutes);

const port = process.env.PORT || 8000;

app.get('/user', (req, res) => {
    res.send('Hello Word');
})

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectat la MongoDB");
        app.listen(port, () => {
            console.log('Ceva');
        })
    } catch (error) {
        console.error("Eroare la conectare:", error);
    }
};

startServer();
