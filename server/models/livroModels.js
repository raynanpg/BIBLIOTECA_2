const db = require("../config/db.js");

module.exports = {
  // CREATE
  criarLivro: async (
    titulo,
    autor,
    ano_publicacao,
    genero,
    esta_disponivel,
  ) => {
    const sql = `INSERT INTO tb_livros (titulo, autor, ano_publicacao, genero, esta_disponivel) 
                     VALUES (?, ?, ?, ?, ?)`;
    const [resultado] = await db.execute(sql, [
      titulo,
      autor,
      ano_publicacao,
      genero,
      esta_disponivel,
    ]);
    return resultado.insertId;
  },

  // READ (Todos)
  listarLivros: async () => {
    const sql = `SELECT * FROM tb_livros`;
    const [resultado] = await db.execute(sql);
    return resultado;
  },

  // READ (Por ID)
  buscarLivroPorId: async (id) => {
    const sql = `SELECT * FROM tb_livros WHERE id_livro = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado[0];
  },

  // UPDATE
  atualizarLivro: async (
    id,
    titulo,
    autor,
    ano_publicacao,
    genero,
    esta_disponivel,
  ) => {
    const sql = `UPDATE tb_livros 
                     SET titulo = ?, autor = ?, ano_publicacao = ?, genero = ?, esta_disponivel = ? 
                     WHERE id_livro = ?`;
    const [resultado] = await db.execute(sql, [
      titulo,
      autor,
      ano_publicacao,
      genero,
      esta_disponivel,
      id,
    ]);
    return resultado.affectedRows;
  },

  // DELETE
  deletarLivro: async (id) => {
    const sql = `DELETE FROM tb_livros WHERE id_livro = ?`;
    const [resultado] = await db.execute(sql, [id]);
    return resultado.affectedRows;
  },
};
