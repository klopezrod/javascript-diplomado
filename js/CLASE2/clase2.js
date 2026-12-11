// lowercase = minuscula     
// uppercase = mayuscula
    
// string " caracteres "
// and or not 
//  && || !

//for(inicio; limite o condicion) asigno, comparo, ejecuto, sumo
//while (si no se cumple la condicion de entrada puede que no se ejecute)
//dowhile (garantiza que se ejecute una vez)
    //let nombre = prompt("coloca tu nombre")

/*if(nombre == "kenny"){
    alert("bienvenido kenny")
}else{
    alert("no te conozco pero bienvenida/o"+ canombre)
}
//______________________________________________________________________________________

//Ejercicio calculadora IMC semana 2
Peso inferior al normal         menos de 18.5
Normal                          18.5 - 24.9
Peso superior al normal         25.0 - 29.9
Obesidad                        mas de 30.0 */

/*TABLA
TIP - TAUTOLOGIA 
V && V > V
V && F > F
F && V > F
F && F > F

OR - ||
V && V > V
V && F > V
F && V > V
F && F > F 

Switch -> sirve para comparar un solo valor, para usar 2 o mas se usa el if - else
____________________________________________________________ */

/*// Recopilación de datos con Prompt y convertirlos a número
let nombre = prompt("Ingresa tu nombre");
let peso = parseInt(prompt("Ingresa tu peso en kg (ej. 70):"), 10);
let altura = parseFloat(prompt("Ingresa tu altura en metros (ej. 1.75):"));

// Validar datos básicos antes de operar
if (!peso || !altura || peso <= 0 || altura <= 0) {
  alert("Por favor, ingresa valores válidos de peso y altura.");
} else {
  // Calcular el IMC: peso dividido entre altura al cuadrado
  let imc = peso / (altura * altura);

  // Calcular el 25% del IMC
  let imc25 = imc * 0.25;

  // Clasificación según rangos de IMC usando && y ||
  let clasificacionIMC = "";

  if (imc < 18.5) {
    clasificacionIMC = "Peso inferior al normal";
  } else if (imc >= 18.5 && imc <= 24.9) {
    clasificacionIMC = "Normal";
  } else if (imc >= 25.0 && imc <= 29.9) {
    clasificacionIMC = "Peso superior al normal";
  } else if (imc >= 30.0 || imc > 29.9) {
    clasificacionIMC = "Obesidad";
  }

  // Consola y alerta
  console.log("Nombre:", nombre);
  console.log("Peso:", peso);
  console.log("Altura:", altura);
  console.log("IMC:", imc.toFixed(2));
  console.log("25% del IMC:", imc25.toFixed(2));
  console.log("Clasificación IMC:", clasificacionIMC);

  alert(
    (nombre ? "Nombre: " + nombre + "\n" : "") +
    "Peso: " + peso + " kg\n" +
    "Altura: " + altura + " m\n" +
    "IMC: " + imc.toFixed(2) + "\n" +
    "25% del IMC: " + imc25.toFixed(2) + "\n" +
    "Clasificación: " + clasificacionIMC
  );
}

______________________________________________________ */

// Ejercicio carrito de compras

// Pregunta primer cliente
const primerCliente = confirm("¿Es tu primera vez comprando con nosotros?");
const descuento = 10;

// Recopilación de cantidad de productos con prompt y validación con while
let cantidadProductos = parseInt(prompt("¿Cuántos productos deseas agregar al carrito?"), 10);

while (!cantidadProductos || cantidadProductos <= 0) {
  cantidadProductos = parseInt(prompt("Ingresa un número válido mayor a 0 para la cantidad de productos:"), 10);
}

// Acumulador para el subtotal y variables finales
let subtotalPagar = 0;
let montoDescuento = 0;
let totalPagar = 0;

// Solicitar el precio de cada producto con for
for (let i = 1; i <= cantidadProductos; i++) {
  let precio = parseFloat(prompt("Ingresa el precio del producto #" + i + ":"));

  while (!precio || precio <= 0) {
    precio = parseFloat(prompt("Precio no válido. Ingresa el precio del producto #" + i + ":"));
  }

  subtotalPagar = subtotalPagar + precio;
}

// Aplicar descuento al finalizar la carga de productos
if (primerCliente) {
  montoDescuento = (subtotalPagar * descuento) / 100;
  totalPagar = subtotalPagar - montoDescuento;
} else {
  totalPagar = subtotalPagar;
}

// Consola y alerta final
console.log("Cantidad de productos:", cantidadProductos);
console.log("Subtotal:", subtotalPagar.toFixed(2));
console.log("Descuento aplicado:", montoDescuento.toFixed(2));
console.log("Total a pagar:", totalPagar.toFixed(2));

alert(
  "Productos agregados: " + cantidadProductos + "\n" +
  "Subtotal: $" + subtotalPagar.toFixed(2) + "\n" +
  (primerCliente ? "Descuento (" + descuento + "%): -$" + montoDescuento.toFixed(2) + "\n" : "") +
  "Total a pagar: $" + totalPagar.toFixed(2)
);