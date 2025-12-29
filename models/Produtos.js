const db = require("./db");

const Produtos = db.sequelize.define("produtos", {
  nome: {
    type: db.Sequelize.STRING,
    allowNull: false
  },
  preco: {
    type: db.Sequelize.DOUBLE,
    allowNull: false
  },
  descricao: {
    type: db.Sequelize.TEXT,
    allowNull: true
  },
});

Produtos.sync({force: false}); //Cria apenas uma vez a tabela no banco de dados

module.exports = Produtos;