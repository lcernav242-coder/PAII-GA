let titulo= document.querySelector("h1")
let parrafo = document.querySelector("#parrafo")
console.log(titulo)
console.log(parrafo)
console.log(titulo.textContent);

function saludar(){
    alert("Hola Unc")
}


let btnSaludar = document.getElementById("btnsaludar");
console.log(btnSaludar)
//btnSaludar.addEventListener("click", saludar)  se usa cuando click es una varible

//btnSaludar.onclick= saludar   se q voy aprobar con un click
//funcion anonima no tiene nombre
btnSaludar.onclick= () => {
alert("Hola sistemas")
}