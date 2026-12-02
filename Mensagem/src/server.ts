import express from "express";
import routes from "./Routes/routes";

const app = express();
app.use(express.json());
app.use(routes);

app.listen(3000, () => {
    console.log("Servidor Mensagem rodando na porta 3000");
});