const express = require("express");
const app = express();

const path = require("path");

require("dotenv").config();

const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../client/views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const session = require("express-session");
app.use(
  session({
    secret: "petshop123",
    resave: false,
    saveUninitialized: false,
  }),
);

app.use((req, res, next) => {
  res.locals.usuario = req.session?.usuario || null;
  req.usuario = req.session?.usuario || null;
  next();
});

app.get("/login", (req, res) => {
  if (req.session?.usuario) {
    req.session.destroy();
  }
  res.render("login");
});

const usuarioRoutes = require("./routes/usuarioRoutes.js");
app.use("/usuarios", usuarioRoutes);

const petRoutes = require("./routes/petRoutes.js");
app.use("/pets", petRoutes);

const consultaRoutes = require("./routes/consultaRoutes.js");
app.use("/consultas", consultaRoutes);

app.get("/", (req, res) => {
  res.render("index");
});

const pool = require("./config/db.js");

(async () => {
  try {
    await pool.getConnection();
    console.log("Banco foi conectado");
    app.listen(port, () => {
      console.log(`Servidor na porta: ${port}`);
      console.log(`Link: http://localhost:${port}`);
    });
  } catch (erro) {
    console.log("Erro ao conectar com o banco", erro);
    process.exit(1);
  }
})();
