const petModels = require("../models/petModels.js");

module.exports = {
  listar: async (req, res) => {
    try {
      const listaPets = await petModels.listarPets();
      res.render("pets/listar", { listaPets });
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao listar pets." });
    }
  },

  formCadastrar: (req, res) => {
    res.render("pets/cadastrar");
  },

  cadastrar: async (req, res) => {
    const { nome_pet, especie, CPF_tutor, nome_tutor, telefone_tutor } = req.body;
    try {
      await petModels.criarPet(
        nome_pet,
        especie,
        CPF_tutor,
        nome_tutor,
        telefone_tutor,
      );
      res.redirect("/pets");
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao cadastrar pet." });
    }
  },

  formEditar: async (req, res) => {
    const { id } = req.params;
    try {
      const petEditado = await petModels.buscarPetPorId(id);
      res.render("pets/editar", { petEditado });
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao carregar edição." });
    }
  },

  editar: async (req, res) => {
    const { id } = req.params;
    const { nome_pet, especie, CPF_tutor, nome_tutor, telefone_tutor } = req.body;
    try {
      await petModels.atualizarPet(
        id,
        nome_pet,
        especie,
        CPF_tutor,
        nome_tutor,
        telefone_tutor,
      );
      res.redirect("/pets");
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao atualizar pet." });
    }
  },

  deletar: async (req, res) => {
    const { id } = req.params;
    try {
      await petModels.deletarPet(id);
      res.redirect("/pets");
    } catch (erro) {
      console.error(erro);
      if (erro.code === "ER_ROW_IS_REFERENCED_2") {
        return res.render("erro", {
          mensagem:
            "Não é possível excluir este pet pois ele possui consultas agendadas.",
        });
      }
      res.render("erro", { mensagem: "Erro ao deletar pet." });
    }
  },
};
