import express from "express";

const app = express()
const port = 3000;

app.listen(port, executaApi)

function executaApi() {
    console.log(`API funcionando na porta ${port}`)
}