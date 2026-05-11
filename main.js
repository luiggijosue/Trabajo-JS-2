// EJERCICIO 1: Entrada discoteca

let edad = Number(prompt("¿Cuantos años tienes?"));

if (edad >= 18) {
  document.write(" Bienvenido a una nueva experiencia!<br><br> ");
  console.log("Puedes Entrar");
} else {
  document.write(
    " Lo siento, solo tienes " +
      edad +
      " años, ya llegara tu oprtunidad 😉<br><br>",
  );
  console.log("No Puede entrar");
}
// EJERCICIO 2: Cinco colores
let color = prompt("Elige un color: azul, verde, rojo, amarillo o violeta");

if (color === "azul") {
  document.write(
    "Azul: <br><br> Tienes la inmensidad del cielo y la calma del mar.<br/><br/>",
  );
} else if (color === "verde") {
  document.write(
    "Verde: <br></br> Tienes un espíritu feliz nada fácil de someter y eres capaz de encontrar la calma en los pequeños detalles de la vida. <br><br>",
  );
} else if (color === "rojo") {
  document.write(
    "Rojo: <br><br> Eres una persona que tiene un espíritu despierto, un gran ímpetu y que se lanza a la aventura sin pensárselo dos veces. <br><br> ",
  );
} else if (color === "amarillo") {
  document.write(
    "Amarillo: <br><br> Simbolizado por un sol, el componente amarillo te describe cómo una persona que influye e interactúa con otros. Este comportamiento es el resultado de una orientación hacia la acción en un entorno de apoyo percibido. <br><br>",
  );
} else if (color === "violeta") {
  document.write(
    "Violeta: <br><br> Tienes unos gustos muy particulares y no te llama la atención cualquier nimiedad. Eres también un líder, pero tu fuerza no es el ímpetu del color rojo, sino tu intuición. Eres alguien con sed de conocimiento, de búsqueda de crecimiento y con alto sentido de la justicia, de ahí que muchos perciban tu autoridad moral. <br><br> ",
  );
} else {
  document.write("elige una de las opciones 😜");
}
//EJERCICIO 3: Lampara no enciende

let enchufada = prompt("¿la lampara esta enchufada? (si/no)"); //pregunta al usuario

if (enchufada === "no") {
  document.write("Deberias conectarla<br><br>");
} else {
  let bombilla = prompt("¿esta la bombilla quemada?");
  if (bombilla === "Si") {
    document.write("cambia la bombilla <br><br>");
  } else {
    document.write("compra una lampara nueva <br><br>");
  }
}
