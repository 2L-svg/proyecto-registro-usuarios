const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

bconst pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});


app.post("/registro", async (req, res) => {

  console.log(req.body);
  

  const usuario = req.body.nombre;
  const password = req.body.password;

  try{
    const resultado = await pool.query(

      "INSERT INTO mis_usuarios(nombre,password) VALUES ($1,$2)",
      [usuario, password]);
      

      res.json({mensaje: "Usuario registrado correctamente"});
  } catch (error) {
    console.error(error);
    res.json({mensaje: " usuario no registrado"});

}
});
app.post("/login", async (req, res) => {

  const usuario = req.body.usuario;
  const password = req.body.password;

  try {

    const result = await pool.query(
      "select * from mis_usuarios where nombre = $1 and password = $2",
      [usuario, password]
    );

if (result.rows.length > 0) {
  res.json({ mensaje: "correcto" });
} else {
  res.json({ mensaje: "error" });
}

  } catch (error) {
    console.error(error);
    res.send("error en el servidor");
  }

});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
