const {clienteModel} = require('../models/clienteModels');

const clienteController = 
/* 
LISTAR TODOS OS CLIENTES GET /clientes
*/
    {
        listarClientes: async (req, res)=>{
            try {
                const clientes = await clienteModel.buscaClientes();
                res.json(clientes);

            } catch (error) {
                console.error("Erro ao listar produtos:", error);
                res.status(500).json({error: "Erro ao listar produtos"});
            }
        },

/* 
CADASTRO NOVO CLIENTE
POST /clientes
BODY:
{
    "nomeCliente": "nome",
    "cpfCliente": "333.111.222-13"
}
*/
        criarCliente: async (req, res)=>{
            try {
                const {nomeCliente, cpfCliente} = req.body;
                if (nomeCliente == undefined || cpfCliente == undefined /*|| cpfCliente == */) {
                    return res.status(400).json({erro: 'Campos obrigatórios não preenchidos!'});
                }
            // Verifica se CPF já existe
                const clienteExistente = await clienteModel.buscarPorCPF(cpfCliente);
                if (clienteExistente) {
                return res.status(409).json({ erro: 'CPF já cadastrado!' });
            }

                await clienteModel.criarClientes(nomeCliente, cpfCliente);
                res.status(201).json({message: "Cliente cadastrado com sucesso!"})

            } catch (error) {
                console.error('Erro ao cadastrar cliente:', error);
                res.status(500).json({erro: 'Erro ao cadastrar cliente.'});
            }
        }
    }

module.exports = {clienteController};