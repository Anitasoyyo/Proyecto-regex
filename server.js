const express = require("express");
const app = express();
const PORT = 3000;

// Usamos 2Middleware :uno para interpretar JSON y otro para servir archivos estáticos
app.use(express.json());
app.use(express.static("public")); // Servir HTML y JS
//los llamamos estáticos porque no cambian ,el servidor los sirve pero no los modifica

// Le indicamos la ruta /register para manejar las peticiones POST del formulario
// En un caso real, aquí se guardarían los datos en una base de datos
//req es la petición del cliente y res es la respuesta del servidor
app.post("/register", (req, res) => {
  const { nombre, email, password } = req.body; //desestructuramos el body de la petición para obtener los datos del formulario

  // Validaciones con regex:
  //necesitamos repetir la validación del lado del servidor porque el usuario podría desactivar el JS del navegador y enviar datos inválidos
  //es un método que añade seguridad al servidor
  const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóú ]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  //Añadimos validaciones para cada campo del formulario
  if (!nombreRegex.test(nombre)) {
    return res.json({ success: false, message: "Nombre inválido" });
  }
  if (!emailRegex.test(email)) {
    return res.json({ success: false, message: "Email inválido" });
  }
  if (!passwordRegex.test(password)) {
    return res.json({ success: false, message: "Contraseña inválida" });
  }

  // Si todo está correcto, respondemos con éxito
  return res.json({ success: true, message: "Registro exitoso!" });
});
// Iniciamos el servidor
app.listen(PORT, () =>
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
);
