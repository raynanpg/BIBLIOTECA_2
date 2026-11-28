const consultaModels = require("../models/consultaModels.js");
const petModels = require("../models/petModels.js");

module.exports = {
  listar: async (req, res) => {
    try {
      const listaConsultas = await consultaModels.listarConsultas();
      res.render("consultas/listar", { listaConsultas });
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao listar consultas." });
    }
  },

  formCadastrar: async (req, res) => {
    try {
      const listaPets = await petModels.listarPets();
      res.render("consultas/cadastrar", { listaPets });
    } catch (erro) {
      console.error(erro);
      res.render("erro", {
        mensagem: "Erro ao carregar consulta.",
      });
    }
  },

  cadastrar: async (req, res) => {
    const { id_pet, data_consulta, hora_consulta, motivo, status } = req.body;
    try {
      await consultaModels.criarConsulta(
        id_pet,
        data_consulta,
        hora_consulta,
        status || "Agendada",
      );
      res.redirect("/consultas");
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao agendar consulta." });
    }
  },

  formEditar: async (req, res) => {
    const { id } = req.params;
    try {
      const consultaEditada = await consultaModels.buscarConsultaPorId(id);
      const listaPets = await petModels.listarPets();
      res.render("consultas/editar", { consultaEditada, listaPets });
    } catch (erro) {
      console.error(erro);
      res.render("erro", {
        mensagem: "Erro ao carregar edição.",
      });
    }
  },

  editar: async (req, res) => {
    const { id } = req.params;
    const { id_pet, data_consulta, hora_consulta, status } = req.body;
    try {
      await consultaModels.atualizarConsulta(
        id,
        id_pet,
        data_consulta,
        hora_consulta,
        status,
      );
      res.redirect("/consultas");
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao atualizar consulta." });
    }
  },

  deletar: async (req, res) => {
    const { id } = req.params;
    try {
      await consultaModels.deletarConsulta(id);
      res.redirect("/consultas");
    } catch (erro) {
      console.error(erro);
      res.render("erro", { mensagem: "Erro ao excluir consulta." });
    }
  },
};
