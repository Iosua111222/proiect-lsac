import jwt from "jsonwebtoken";

const verificaToken = (req, res, next) => {
    const antet = req.headers.authorization;

    // daca antet nu exista sau nu incepe cu "Bearer "
    if (!antet || !antet.startsWith("Bearer ")) { 
        return res.status(401).json({ message: "Nu esti logat (lipseste token-ul)"})
    }

    // imparte in unde are spatii. algem dupa [1] pt ca token e dupa spatiu.
    const token = antet.split(" ")[1];

    try {
        // Dacă token-ul a fost semnat de serverul tău și nu a 
        // expirat -> returnează obiectul pe care l-ai pus în el la Login 
        // (adică { id: "...", role: "user", ... })
        const dateDecodate = jwt.verify(token, process.env.JWT_SECRET);
        req.user = dateDecodate;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token invalid sau expirat" });
    }
}

export default verificaToken
