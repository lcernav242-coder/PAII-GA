let curso = "Programacion apliacada 2"
let perio = "2026-2";
var anio = 2026;
const universidad = "UNC";
console.log(curso);
console.log(perio);
console.log(anio);
console.log(universidad);
/*este comentario es multilinea*/

perio = "2027-1";
console.log(perio);
console.log(typeof curso)
console.log(typeof anio)



//ejercicio 1
let nombre = "Luis";
let apellido = "Cerna";
let edad = 20;
let tieneMascota = true;

console.log(nombre);
console.log(apellido);
console.log(edad);
console.log(tieneMascota);

console.log(typeof nombre);
console.log(typeof apellido);
console.log(typeof edad);
console.log(typeof tieneMascota);



let numero1 = 10;
let numero2 = 20;
const suma = numero1 + numero2
console.log(suma);
console.log(numero1 + perio)


let nombre2 = prompt("ingrese su nombre")
alert("!hola mundo")

//ejercicio 2
let num1 = Number(prompt("Ingrese el primer numero:"));
let num2 = Number(prompt("Ingrese el segundo numero:"));

let sumar = num1 + num2;
let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;

console.log("Suma: ", sumar);
console.log("Resta: ", resta);
console.log("Multiplicacion: ", multiplicacion);ñ
console.log("Division: ", division);


// EJERCICIO 3: Saludo
let nom1 = prompt("Ingrese su nombre:");
console.log("¡Hola, " + nom1 + "!");

// EJERCICIO 4: Suma de números
let numGuardado = 10;
let num3 = parseInt(prompt("Ingrese un número:"));
let sum = numGuardado + num3;
console.log("El resultado es: " + sum);

// EJERCICIO 5
let texto1 = prompt("Ingrese el primer texto:");
let texto2 = prompt("Ingrese el segundo texto:");
let resultado = texto1 + " " + texto2;
alert(resultado);

// ejericio 6 
function saludar(nombre) {
    alert("Hola " + nombre + " " + apellido);
}

saludar("Luis", "Cerna");
saludar("Juan");


//ejercicio
const IGV = 0.18;      
let totalVenta = 0;    

function calcularTotal(monto) {
  let igvProducto = monto * IGV;
  let totalProducto = monto + igvProducto;

  totalVenta = totalVenta + totalProducto;   

  console.log("Monto: " + monto);
  console.log("IGV: " + igvProducto.toFixed(2));
  console.log("Total producto: " + totalProducto.toFixed(2));

  return totalProducto;
}

// Uso
calcularTotal(100);   
calcularTotal(50);    

console.log("Total de la venta: " + totalVenta.toFixed(2));
