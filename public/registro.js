const form = document.getElementById("registroForm");
const resultado = document.getElementById("resultado");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// Validación en tiempo real
nombreInput.addEventListener(
  "input",
  () =>
    //cuando ocurra algo en el input se activa la función flecha que recibe 3 parámetros
    //input es un evento al igual que "click", "submit", "keydown", etc
    validarCampo(nombreInput, /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/, "errorNombre") //aquí pasamos los argumentos reales  que se almacenarán en las variables definidas en la función validarCampo
); //Cuando el usuario escriba en nombreInput (evento "input"), ejecuta la función flecha que llama a validarCampo con los parámetros: el input, la regex para validar y el id del mensaje de error.
emailInput.addEventListener("input", () =>
  validarCampo(emailInput, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "errorEmail")
); //le pasamos esos 3 parámetros a la función pq son los necesarios para validar el campo y mostrar su estado (u ocultarlo)
passwordInput.addEventListener("input", () =>
  validarCampo(
    passwordInput,
    /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
    "errorPassword"
  )
);

function validarCampo(input, regex, errorId) {
  //nombreInput se guarda dentro de la variable input, la regex en regex y "errorNombre" en errorId
  const errorElement = document.getElementById(errorId); //accedemos al errorPassword, errorEmail o errorNombre según el campo que se esté validando
  //lo mismo ocurre con emailInput y passwordInput
  if (regex.test(input.value)) {
    //regex.test() devuelve true si hay un valor en el input y es válido
    input.classList.remove("error"); //quita la clase error si la hay
    input.classList.add("success"); //añade la clase success
    errorElement.classList.remove("show"); //quita la clase show del mensaje de error para ocultarlo
  } else {
    input.classList.remove("success");
    if (input.value.length > 0) {
      input.classList.add("error");
      errorElement.classList.add("show");
    } else {
      input.classList.remove("error");
      errorElement.classList.remove("show");
    }
  }
}
//al formulario le añadimos un evento "submit" para enviar el formulario para pasarle el preventDefault y que no se recargue la página
//Creamos una función asíncrona para que éste proceso de enviar al servidor el formulario no bloquee la página y el usuario pueda seguir navegando por la página sin que se congele.
form.addEventListener("submit", async (e) => {
  //al formulario le añadimos un evento "submit" que ejecuta la función flecha async
  e.preventDefault(); //evitamos que se recargue la página al enviar el formulario y perdamos los datos escritos
  //usamos async porque dentro de la función usaremos await para esperar la respuesta del servidor
  resultado.classList.remove("show");
  const button = form.querySelector("button");
  button.disabled = true; //disabled desactiva el botón para evitar múltiples envíos
  button.textContent = "Enviando..."; //cambiamos el texto del botón mientras se envía el formulario
  //creamos un objeto javascript con los datos del formulario :
  const formData = {
    nombre: nombreInput.value,
    email: emailInput.value,
    password: passwordInput.value,
  };
  //try/catch/finally para manejar la petición fetch y posibles errores
  try {
    const response = await fetch("/register", {
      method: "POST", //usamos POST para enviar los datos al servidor.
      //como estamos haciendo post necesitamos los headers para indicar que el contenido es JSON
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData), //tb necesitamos el body con los datos del formulario convertidos a JSON
    });

    const data = await response.json();

    resultado.textContent = data.message;
    resultado.classList.add("show");

    if (data.success) {
      resultado.classList.remove("error");
      resultado.classList.add("success");
      form.reset(); //reseteamos el formulario si el registro fue exitoso
      nombreInput.classList.remove("success");
      emailInput.classList.remove("success");
      passwordInput.classList.remove("success");
    } else {
      resultado.classList.remove("success");
      resultado.classList.add("error");
    }
  } catch (err) {
    resultado.textContent = " Error al conectar con el servidor";
    resultado.classList.add("show", "error");
  } finally {
    button.disabled = false; //volvemos a activar el botón
    button.textContent = "Registrarse"; //y volvemos a poner el texto original
  }
});

/*Las expresiones regulares usadas:
/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/ para nombre (solo letras y espacios)
/^[^\s@]+@[^\s@]+\.[^\s@]+$/ para email 
/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/ para contraseña (mínimo 8 caracteres, al menos una letra y un número)
Las barras delimitan una expresión regular en JavaScript. 
El símbolo ^ indica el inicio de la cadena y $ el final.
Los corchetes [] definen un conjunto de caracteres permitidos.
El signo + indica que debe haber al menos uno o más caracteres del conjunto.
El punto . representa cualquier carácter excepto una nueva línea.
El asterisco * indica que el elemento anterior puede aparecer cero o más veces.
El paréntesis () se usa para agrupar partes de la expresión.
A-Z → letras mayúsculas/a-z → letras minúsculas/ÁÉÍÓÚ → vocales mayúsculas con tilde/áéíóú → vocales minúsculas con tilde
ñÑ → letra ñ minúscula y mayúscula/␣ (espacio al final) → permite espacios entre palabras
/^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
los corchetes son conjuntos de caracteres permitidos
[^\s@] → cualquier carácter excepto espacios en blanco (\s) y el símbolo @
+ → uno o más caracteres
@ → el símbolo @ debe estar presente
\. → el punto literal (.) debe estar presente
 /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
 [A-Za-z] → cualquier letra mayúscula o minúscula.
  \d → cualquier dígito (0-9).
  {8,} → al menos 8 caracteres de longitud.
  (?=.*[A-Za-z]) → asegura que haya al menos una letra en cualquier posición.

 */
