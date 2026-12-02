import { Router } from "express";   
import { postMensagem } from "../Controllers/mensagemControllers.ts";

const routes = Router();

routes.post('/mensagem', postMensagem);

export default routes;