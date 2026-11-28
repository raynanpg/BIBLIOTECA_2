const express = require("express");
const router = express.Router();
const consultaControllers = require("../controllers/consultaControllers.js");

router.get("/", consultaControllers.listar);
router.get("/cadastrar", consultaControllers.formCadastrar);
router.post("/cadastrar", consultaControllers.cadastrar);
router.get("/editar/:id", consultaControllers.formEditar);
router.post("/editar/:id", consultaControllers.editar);
router.post("/deletar/:id", consultaControllers.deletar);

module.exports = router;