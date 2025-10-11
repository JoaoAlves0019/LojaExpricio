const express = require('express');
const app = express();
const {produtosroutes} = require("./src/routes/produtoRoutes");
const {clienteroutes} = require("./src/routes/clienteRoutes")
const PORT = 8081;

app.use(express.json());

app.use('/', produtosroutes);
app.use('/', clienteroutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});