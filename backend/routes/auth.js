import express from "express"
import User from "../models/User.js";
import bcrypt from "bcryptjs";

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

        res.status(200).json({
            message: "Autentificare reusita",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });

    } catch(error) {
        console.error(error);
        res.status(500).json({ message: "Eroare de server" });
    }
    
})

export default router;
