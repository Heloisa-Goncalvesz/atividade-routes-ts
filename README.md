## 📌 Sobre a atividade

Esta atividade tem como objetivo desenvolver conhecimentos sobre a criação e execução de servidores utilizando o framework **Express.js**, trabalhando com rotas HTTP do tipo POST, leitura do corpo das requisições (body), manipulação de arquivos JSON e utilização de códigos de status HTTP.

Os exercícios foram desenvolvidos separadamente, mas organizados em um único repositório no GitHub.

## 🎯 Objetivos

- Criar e executar servidores básicos utilizando Express.js.
- Criar e testar rotas do tipo POST.
- Realizar a leitura de dados enviados no corpo das requisições.
- Trabalhar com leitura de arquivos JSON.
- Utilizar respostas com diferentes status HTTP.
- Implementar tratamento de erros durante a execução.
- Organizar projetos e realizar versionamento utilizando Git e GitHub.

## 🗂️ Projetos desenvolvidos

### 1. Projeto – Mensagem

**Rota:** `POST /mensagem`

Recebe três informações pelo corpo da requisição:

- Nome;
- Idade;
- Time favorito.

Após receber os dados, o servidor retorna uma mensagem personalizada.

**Exemplo de requisição:**

```json
{
  "nome": "Carlos",
  "idade": 18,
  "time": "Real Madrid"
}
