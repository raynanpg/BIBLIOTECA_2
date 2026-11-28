const db = require("../config/db.js");

module.exports = {
  criarConsulta: async (
    id_pet,
    data_consulta,
    hora_consulta,
    status,
  ) => {
    const sql = `INSERT INTO tb_consultas (id_pet, data_consulta, hora_consulta, status) 
                     VALUES (?, ?, ?, ?)`;
    const [resultado] = await db.execute(sql, [
      id_pet,
      data_consulta,
      hora_consulta,
      status,
    ]);
    return resultado.insertId;
  },
  listarConsultas: async () => {
    const sql = `
            SELECT 
                c.id_consulta,
                c.data_consulta,
                c.hora_consulta,
                c.status,
                p.nome_pet,
                p.especie,
                p.nome_tutor
            FROM tb_consultas c
            INNER JOIN tb_pets p ON c.id_pet = p.id_pet
            ORDER BY c.data_consulta ASC, c.hora_consulta ASC
        `;
    const [resultado] = await db.execute(sql);
    return resultado;
  },

  buscarConsultaPorId: async (id) => {
    const sql = `SELECT * FROM tb_consultas WHERE id_consulta = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado[0];
  },

  atualizarConsulta: async (
    id,
    id_pet,
    data_consulta,
    hora_consulta,
    status,
  ) => {
    const sql = `UPDATE tb_consultas 
                     SET id_pet = ?, data_consulta = ?, hora_consulta = ?, status = ? 
                     WHERE id_consulta = ?`;
    const [resultado] = await db.execute(sql, [
      id_pet,
      data_consulta,
      hora_consulta,
      status,
      id,
    ]);
    return resultado.affectedRows;
  },

  deletarConsulta: async (id) => {
    const sql = `DELETE FROM tb_consultas WHERE id_consulta = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado.affectedRows;
  },
};
