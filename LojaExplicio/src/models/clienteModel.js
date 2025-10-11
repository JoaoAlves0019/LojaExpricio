const {sql, getConnection} = require("../config/db");

// clienteModel: Busca de todos os clientes; Criação de clientes;
const clienteModel = {
    buscaClientes: async ()=>{
        try {
        const pool = await getConnection();
        let querySQL = "SELECT * FROM Clientes";
            const result = await pool.request().query(querySQL);
        return result.recordset;

        } catch (error) {
        console.error("Erro ao buscar produtos:", error);
        throw error;  
        }
    },

    buscarPorCPF: async (cpfCliente) => {
        try {
            const pool = await getConnection();
            const querySQL = "SELECT * FROM Clientes WHERE cpfCliente = @cpfCliente";
            const result = await pool.request()
                .input('cpfCliente', sql.VarChar(14), cpfCliente)
                .query(querySQL);
            return result.recordset[0]; // Retorna o cliente encontrado ou undefined
        } catch (error) {
            console.error("Erro ao buscar cliente por CPF:", error);
            throw error;
        }
    },

    criarClientes: async (nomeCliente, cpfCliente)=> {
        try {
        const pool = await getConnection();
        let querySQL = 'INSERT INTO Clientes (nomeCliente, cpfCliente) VALUES (@nomeCliente, @cpfCliente)';
        await pool.request()
            .input('nomeCliente', sql.VarChar(50), nomeCliente)
            .input('cpfCliente', sql.VarChar(14), cpfCliente)
            .query(querySQL);

        } catch (error) {
        console.error('Erro ao inserir produto:', error);
        throw error;
        }
    }
}

module.exports = {clienteModel}