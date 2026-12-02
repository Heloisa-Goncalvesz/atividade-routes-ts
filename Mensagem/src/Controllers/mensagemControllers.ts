import { Request, Response } from "express";

export const postMensagem = (req: Request, res: Response) => {
    try {
        const { nome, idade, time } = req.body;
        if (!nome || !idade || !time) {
            return res.status(400).json({ 
                error: "Preencha todos os campos obrigatórios" });
    }

    const mensagemFinal = `Olá, ${nome}! Você tem ${idade} anos e torce para o ${time}`;
        return res.status(200).json({ mensagem: mensagemFinal });
    } catch (error) {
        return res.status(500).json({ error: "Erro de processamento interno" });
    }
};