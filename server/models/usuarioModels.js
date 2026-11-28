const db = require("../config/db.js");
module.exports = {
  login: async (email, senha) => {
    const sql = `SELECT * FROM tb_usuarios
                     WHERE email = ? AND senha = ?`;

    const [resultado] = await db.execute(sql, [email, senha]);

    return resultado[0] || null;
  },

  criarUsuario: async (nome, email, senha, perfil) => {
    const sql = `INSERT INTO tb_usuarios (nome, email, senha, perfil)
                     VALUES (?, ?, ?, ?)`;
    const [resultado] = await db.execute(sql, [nome, email, senha, perfil]);

    return resultado.insertId;
  },
  listarUsuarios: async () => {
    const sql = `SELECT * FROM tb_usuarios`;

    const [linhas] = await db.execute(sql);

    return linhas;
  },
  atualizarUsuario: async (id, nome, email, senha, perfil) => {
    const sql = `UPDATE tb_usuarios
                     SET nome = ?, email = ?, senha = ?, perfil = ?
                     WHERE id_usuario = ?`;

    const [resultado] = await db.execute(sql, [nome, email, senha, perfil, id]);

    return resultado.affectedRows;
  },
  deletarUsuario: async (id) => {
    const sql = `DELETE FROM tb_usuarios WHERE id_usuario = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado.affectedRows;
  },
  buscarPorId: async (id) => {
    const sql = `SELECT * FROM tb_usuarios WHERE id_usuario = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado[0];
  },
};
