import express from "express"

import User from "../models/User.js";
import Vlog from "../models/Vlog.js";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import verificaToken from '../middleware/verificaToken.js'

const router = express.Router()

router.post("/register", async (req, res) => {
    try {

        const { name, phone, email, password } = req.body || {};

        if (!(name && phone && email && password)) {
            return res.status(400).json({ message: "campurile sunt obligatorii" });
        }

        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(409).json({ message: "Email deja inregistrat" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            name: name,
            phone: phone,
            email: email,
            password: hashedPassword,
        });

        res.status(201).json({
            message: "Date valide",
            id: newUser._id,
            email: newUser.email,
        });

    } catch(error) {
        console.error(error);
        res.status(500).json({ message: "Eroare de server" });
    }
    
});

router.post("/login", async (req, res) => {
    try {

        const date = req.body || {};
        const emailPrimit = date.email;
        const parolaPrimita = date.password;

        if (!(emailPrimit && parolaPrimita)) {
            return res.status(400).json({ message: "toate campurile sunt obligatorii"});
        }

        const user = await User.findOne({ email: emailPrimit });

        if (!user) {
            return res.status(401).json({ message: "Nu exista cont cu acest mail" });
        }

        const parolaCorecta = await bcrypt.compare(parolaPrimita, user.password);

        if (!parolaCorecta) {
            return res.status(401).json({ message: "Parola e gresita" });
        }

        const dateInToken = {
            id: user._id,
            role: user.role,
        };

        const token = jwt.sign(dateInToken, process.env.JWT_SECRET, { expiresIn: "7d"});

        res.status(200).json({
            message: "Autentificare reusita",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
            },
        });

    } catch(error) {
        console.error(error);
        res.status(500).json({ 
            message: "Eroare de server",
        });
    }
    
})

router.get("/profile", verificaToken, async (req, res) => {
    try {
        const idUtilizator = req.user.id;
        // cautam userul dupa id, daca il gaseste ne returneaza obiectul user
        const utilizator = await User.findById(idUtilizator);

        if (!utilizator) {
            return res.status(404).json({ message: "Contul nu a fost gasit" })
        }

        const listaVloguri = await Vlog.find({ author: idUtilizator })

        res.status(200).json({
            utilizator: {
                id: utilizator._id,
                name: utilizator.name,
                phone: utilizator.phone,
                email: utilizator.email,
                role: utilizator.role,
            },
            vlogs:listaVloguri
        });

    } catch(error) {
        console.error(error);
        res.status(500).json({ message: "Eroare de Server"})
    }
});

export default router;
