const express = require("express");
const router = express.Router();
const petControllers = require("../controllers/petControllers.js");

router.get("/", petControllers.listar);
router.get("/cadastrar", petControllers.formCadastrar);
router.post("/cadastrar", petControllers.cadastrar);
router.get("/editar/:id", petControllers.formEditar);
router.post("/editar/:id", petControllers.editar);
router.post("/deletar/:id", petControllers.deletar);

module.exports = router;