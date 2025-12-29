const express = require('express');
const app = express();
const Produtos = require("./models/Produtos");
const bodyParser = require('body-parser');

// app.get('/teste/:id/:data', function(req, res){
//     res.send("ID: " + req.params.id + " && Data: " + req.params.data);
// });

//Configurar o body-parser
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

app.post('/cadastro', function(req, res){
  Produtos.create({
    nome: req.body.nome,
    preco: req.body.preco,
    descricao: req.body.descricao
  }).then(function(){
    res.send("Produto criado com sucesso!");
  }).catch(function(erro){
    res.send("Houve um erro: " + erro);
  });
});

// // Listar todos os produtos
// app.get('/cadastro', function(req, res) {
//   try {
//     Produtos.findAll().then(function(produtos) {
//       res.status(200).send({produtos: produtos});
//     });
//   } catch (erro) {
//     res.status(500).send("Houve um erro: " + erro);
//   }
// });

// // Buscar produto por ID
// app.get('/cadastro/:produtoId', function(req, res) {
//   try {
//     const produto = Produtos.findByPk(req.params.produtoId);
//     if (!produto) {
//       return res.status(404).send("Produto não encontrado");
//     }
//     res.status(200).send({produto: produto});
//   } catch (erro) {
//     res.status(500).send("Houve um erro: " + erro);
//   }
// });


// Buscar produto por ID com query param
app.get('/buscar',  async function(req, res) {
  try {
    if (req.query.produtoId) {
      const produto = await Produtos.findByPk(req.query.produtoId);
      if (!produto) {
        return res.status(404).send("Produto não encontrado");
      }
      return res.status(200).json(produto);
    }
    else {
      return await Produtos.findAll().then(function(produtos) {
        res.status(200).send(produtos); //Tente também usar .send({produtos: produtos})
      });
    }
  } catch (erro) {
    res.status(500).send("Houve um erro: " + erro);
  }
});

app.patch('/atualizar/:produtoId', function(req, res) {
  Produtos.update({
    nome: req.body.nome,
    preco: req.body.preco,
    descricao: req.body.descricao},
    {where: {'id': req.params.produtoId}}
  ).then(function() {
    res.status(200).send("Produto atualizado com sucesso!");
  }).catch(function(erro) {
    res.status(500).send("Houve um erro: " + erro);
  });
});

app.delete('/deletar/:produtoId', function(req, res) {
  Produtos.destroy({where: {'id': req.params.produtoId}}).then(function() {
    res.status(200).send("Produto deletado com sucesso!");
  }).catch(function(erro) {
    res.status(500).send("Houve um erro: " + erro);
  });
});


app.listen(8081, function(){
  console.log("Server running on port 8081");
});