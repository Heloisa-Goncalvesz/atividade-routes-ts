import { Request, Response } from "express";

export const postSoma = (req: Request, res: Response) => {
    try {
        const { num1, num2, num3 } = req.body;

        //Valida se os campos existem e se são números
        if (num1 === undefined || num2 === undefined || num3 === undefined ||
            typeof num1 !== 'number' || typeof num2 !== 'number' || typeof num3 !== 'number') 
    {
        return res.status(400).json({
            error: "Todos os 3 campos (num1, num2, num3) devem informados e precisam ser númericos"
        });
    }

    const soma = num1 + num2 + num3;

    return res.status(200).json({ soma });
    } catch (error) {
        return res.status(500).json({ error: "Erro interno ao processar soma" });
    }
};