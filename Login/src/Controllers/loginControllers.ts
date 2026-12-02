import { Request, Response } from 'express';

const USUARIO_VALIDO = 'admin';
const SENHA_VALIDA = '123456';

export const postLogin = (req: Request, res: Response) => {
    try {
        const { usuario, senha } = req.body;

        if (!usuario || !senha) {
            return res.status(400).json({ 
                erro: 'Usuário e senha são obrigatórios.' 
            });
        }

        if (usuario !== USUARIO_VALIDO || senha !== SENHA_VALIDA) {
            return res.status(401).json({ 
                erro: 'Usuário ou senha inválidos. Verifique as credenciais informadas.' 
            });
        }

        return res.status(200).json({ 
            sucesso: true, 
            mensagem: 'Login realizado com sucesso!' 
        });
    } catch (error) {
        return res.status(500).json({ erro: 'Erro interno ao realizar o login.' });
    }
};