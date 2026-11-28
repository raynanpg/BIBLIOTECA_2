const db = require("../config/db.js");

module.exports = {
  criarPet: async (nome_pet, especie, CPF_tutor, nome_tutor, telefone_tutor) => {
    const sql = `INSERT INTO tb_pets (nome_pet, especie, CPF_tutor, nome_tutor, telefone_tutor) 
                     VALUES (?, ?, ?, ?, ?)`;
    const [resultado] = await db.execute(sql, [
      nome_pet,
      especie,
      CPF_tutor,
      nome_tutor,
      telefone_tutor,
    ]);
    return resultado.insertId;
  },

  listarPets: async () => {
    const sql = `SELECT * FROM tb_pets`;
    const [resultado] = await db.execute(sql);
    return resultado;
  },

  buscarPetPorId: async (id) => {
    const sql = `SELECT * FROM tb_pets WHERE id_pet = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado[0];
  },

  atualizarPet: async (
    id,
    nome_pet,
    especie,
    CPF_tutor,
    nome_tutor,
    telefone_tutor,
  ) => {
    const sql = `UPDATE tb_pets 
                     SET nome_pet = ?, especie = ?, CPF_tutor = ?, nome_tutor = ?, telefone_tutor = ? 
                     WHERE id_pet = ?`;
    const [resultado] = await db.execute(sql, [
      nome_pet,
      especie,
      CPF_tutor,
      nome_tutor,
      telefone_tutor,
      id,
    ]);
    return resultado.affectedRows;
  },

  deletarPet: async (id) => {
    const sql = `DELETE FROM tb_pets WHERE id_pet = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado.affectedRows;
  },
};
