import express from "express";
import mongoose from "mongoose";
import Vlog from "../models/Vlog.js";
import verificaToken from "../middleware/verificaToken.js";

const router = express.Router();

router.post("/", verificaToken, async (req, res) => {

    try {

        const { title, description, tags, image } = req.body || {};

        if (!title || !description) {
            return res.status(400).json({ message: "Titlu si descriere sunt oblicatorii" });
        }

        let listaTaguri = [];
        if (Array.isArray(tags)) {
            listaTaguri = tags;
        } else if (typeof tags === "string") {
            listaTaguri = tags
                .split(",")
                .map((item) => item.trim())
                .filter((item) => item !== "")
        }

        const vlogNou = new Vlog({
            title,
            description,
            tags: listaTaguri,
            image,
            author: req.user.id
        });

        const vlogSalvat = await vlogNou.save();

        res.status(201).json({
            message: "vlogul sa incarcat",
            vlog: vlogSalvat
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "eroare server" });
    }
})

router.get("/", async (req, res) => {
    try {
        // tagurile pe care le selectez
        const taguriPrimite = req.query.tags;
        // ce scriu in search bar
        const textCautare = req.query.search;

        const filtru = {};

        if (taguriPrimite) {
            const listaTaguri = taguriPrimite
                .split(",")
                .map((item) => item.trim())
                .filter((item) => item !== "");

            if (listaTaguri.length > 0) {
                filtru.tags = { $in: listaTaguri };
            }
        }

        if (textCautare && textCautare.trim() !== "") {
            // regex cauta oriunde in titlu, $options: "i" ignora diferenta intre litere mari si mici
            filtru.title = { $regex: textCautare.trim(), $options: "i" };
        }

        const listaVloguri = await Vlog.find(filtru).populate("author", "name").sort({ createdAt: -1 });

        res.status(200).json({ vlogs: listaVloguri });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Eroare de server" });
    }
})

router.get("/tags", async (req, res) => {
    try {

        const textCautat = req.query.search;
        let listaTaguri = await Vlog.distinct("tags");

        if (textCautat && textCautat.trim() !== "") {
            const textMic = textCautat.trim().toLowerCase();
            listaTaguri = listaTaguri.filter((tag) => tag.toLowerCase().includes(textMic));
        }
        res.status(200).json({
            tags: listaTaguri,
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Eroare de server" });
    }
})

router.get("/leaderboard", async (req, res) => {
    try {
        const topLiked = await Vlog.find()
            .populate("author", "name")
            .sort({ likes: -1 })
            .limit(3);

        res.status(200).json({
            vlogs: topLiked,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Eroare de server" });
    }
})

// asta e pentru vizualizari
router.get("/:id", async (req, res) => {
    try {

        const idVlog = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(idVlog)) {
            return res.status(400).json({ message: "ID invalid" });
        }

        const vlogCuClick = await Vlog.findById(idVlog).populate("author", "name");
        if (!vlogCuClick) {
            return res.status(404).json({ message: "Vlog nu a fost gasit" });
        }
        vlogCuClick.views = vlogCuClick.views + 1;
        await vlogCuClick.save();

        res.status(200).json({ vlog: vlogCuClick });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Eroare de server" });
    }
})

// asta e pentru logica de like
router.post("/:id/like", verificaToken, async (req, res) => {
    try {
        // partea asta apare cand utilizatorul apasa pe like.
        // noi ne uitam in baza de date si daca a mai dat like la video inseamna 
        // ca a apasat pe like si likeul trebuie sters
        // asa ca modifica in baza de date sa sa nu mai apara dat like -1 like
        const idVlog = req.params.id;
        const idUtilizator = req.user.id;

        if (!mongoose.Types.ObjectId.isValid(idVlog)) {
            return res.status(400).json({ message: "ID invalid" });
        }

        const vlogCuClick = await Vlog.findById(idVlog).populate(
            "author",
            "name",
        );
        if (!vlogCuClick) {
            return res.status(404).json({ message: "Vlog nu a fost gasit" });
        }

        // .some((element) => conditie): 
        // Parcurge o listă și returnează true dacă măcar un element respectă condiția, altfel false.
        const aDatLikeDeja = vlogCuClick.likedBy.some((id) => id.toString() === idUtilizator);
        
        let aDatLikeAcum = false;

        if (aDatLikeDeja) {
            vlogCuClick.likedBy = vlogCuClick.likedBy.filter((id) => id.toString() !== idUtilizator);
            aDatLikeAcum = false;
        } else {
            vlogCuClick.likedBy.push(idUtilizator)
            aDatLikeAcum = true;
        }

        vlogCuClick.likes = vlogCuClick.likedBy.length;
        await vlogCuClick.save();

        res.status(200).json({
            message: aDatLikeAcum ? "Like adaugat" : "Like scos",
            likes: vlogCuClick.likes,
            liked: aDatLikeAcum,
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Eroare de server" });
    }
})

export default router;
