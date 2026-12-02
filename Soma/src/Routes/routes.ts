import { Router } from "express";   
import { postSoma } from "../Controllers/somaControllers";

const routes = Router();

routes.post('/soma', postSoma);

export default routes;