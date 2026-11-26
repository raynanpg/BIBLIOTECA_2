const livroModels = require("../models/livroModels.js");

module.exports = {
  // Renderizar página de listagem
  listar: async (req, res) => {
    try {
      const livros = await livroModels.listarLivros();
      res.render("livros/listar", { livros });
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao listar livros." });
    }
  },

  // Renderizar formulário de cadastro
  formCadastrar: (req, res) => {
    res.render("livros/cadastrar");
  },

  // Processar cadastro
  cadastrar: async (req, res) => {
    const { titulo, autor, ano_publicacao, genero, esta_disponivel } = req.body;
    try {
      await livroModels.criarLivro(
        titulo,
        autor,
        ano_publicacao,
        genero,
        esta_disponivel,
      );
      res.redirect("/livros");
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao cadastrar livro." });
    }
  },

  // Renderizar formulário de edição
  formEditar: async (req, res) => {
    const { id } = req.params;
    try {
      const livro = await livroModels.buscarLivroPorId(id);
      res.render("livros/editar", { livro });
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao carregar livro para edição." });
    }
  },

  // Processar edição
  editar: async (req, res) => {
    const { id } = req.params;
    const { titulo, autor, ano_publicacao, genero, esta_disponivel } = req.body;
    try {
      await livroModels.atualizarLivro(
        id,
        titulo,
        autor,
        ano_publicacao,
        genero,
        esta_disponivel,
      );
      res.redirect("/livros");
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao atualizar livro." });
    }
  },

  // Processar exclusão
  deletar: async (req, res) => {
    const { id } = req.params;
    try {
      await livroModels.deletarLivro(id);
      res.redirect("/livros");
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao deletar livro." });
    }
  },
};
