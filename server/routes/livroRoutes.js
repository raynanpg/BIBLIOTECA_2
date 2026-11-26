const express = require("express");
const router = express.Router();
const livroControllers = require("../controllers/livroControllers.js");

router.get("/", livroControllers.listar);
router.get("/cadastrar", livroControllers.formCadastrar);
router.post("/cadastrar", livroControllers.cadastrar);
router.get("/editar/:id", livroControllers.formEditar);
router.post("/editar/:id", livroControllers.editar);
router.post("/deletar/:id", livroControllers.deletar);

module.exports = router;
