import express from "express"

const app = express();
const port = 8000;

app.get('/user', (req, res) => {
    res.send('Hello World');
})

// app.post('/user', re)

app.listen(port, () => {
    console.log('exemplu server');
})
