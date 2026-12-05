//let nombre = prompt ("hola, dime tu nombre")
//alert ("Bienvenido" + nombre)


//calcualdora IMC -> peso entre altura al cuadrado
//Salida -> "Tu IMC es 25%"
//tip -> promts, console.log, parseInt(), parseFloat()

//promts (sirve para ingresar valores)
//let (es la definicion de variables en js)


//----------------------------------------------------------------------------------------

//Ejercicio calculadora IMC:

//Recopilacion de datos con Prompt y convertirlos a número
let nombre = prompt("ingresa tu nombre")
let peso = parseInt(prompt("Ingresa tu peso en kg (ej. 70):"), 10);
let altura = parseFloat(prompt("Ingresa tu altura en metros (ej. 1.75):"));

//Calcular el IMC: peso dividido entre altura al cuadrado
let imc = peso / (altura * altura);

//Calcular el 25% del IMC
let imc25 = imc * 0.25;

//Consola y alerta
console.log("Peso:", peso);
console.log("Altura:", altura);
console.log("IMC:", imc.toFixed(2));
console.log("25% del IMC:", imc25.toFixed(2));

alert(
  "Peso: " + peso + " kg\n" +
  "Altura: " + altura + " m\n" +
  "IMC: " + imc.toFixed(2) + "\n" +
  "25% del IMC: " + imc25.toFixed(2));