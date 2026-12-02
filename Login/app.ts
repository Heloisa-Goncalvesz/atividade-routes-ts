import express from "express";
import router from "./src/routes/routes";
const app = express();
app.use(express.json());
app.use(router);

app.listen(3000, () => {
    console.log("Servidor Login rodando na porta 3000");
});