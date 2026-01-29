"use strict";

function setResult(id, html) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = html;
}


function apartado1() {
  const precio = 12.5;      
  let cantidad = 3;        

  const totalInicial = precio * cantidad;


  cantidad++;

  const totalTrasIncremento = precio * cantidad;

  setResult("a1", `
    <p><strong>Inicial:</strong> precio = ${precio} €, cantidad = ${cantidad - 1}, total = ${totalInicial} €</p>
    <p><strong>Tras incremento:</strong> precio = ${precio} €, cantidad = ${cantidad}, total = ${totalTrasIncremento} €</p>
  `);
}


function apartado2() {
  const edad = 19;
  const tieneCarnet = true;

  const esMayorDeEdad = edad >= 18;
  const puedeConducir = esMayorDeEdad && tieneCarnet;

  setResult("a2", `
    <ul>
      <li><strong>Edad:</strong> ${edad}</li>
      <li><strong>Mayor de edad:</strong> ${esMayorDeEdad}</li>
      <li><strong>Tiene carnet:</strong> ${tieneCarnet}</li>
      <li><strong>Puede conducir:</strong> ${puedeConducir}</li>
    </ul>
  `);
}


function apartado3() {

  let x = 5;
  let y = x++;

  const casoPost = `Post-incremento (y = x++): x = ${x}, y = ${y}`;

  x = 5;
  y = ++x; 

  const casoPre = `Pre-incremento (y = ++x): x = ${x}, y = ${y}`;


  const exprSinParen = 2 + 3 * 4;      
  const exprConParen = (2 + 3) * 4;    

  setResult("a3", `
    <p>${casoPost}</p>
    <p>${casoPre}</p>
    <hr />
    <p><strong>Sin paréntesis:</strong> 2 + 3 * 4 = ${exprSinParen}</p>
    <p><strong>Con paréntesis:</strong> (2 + 3) * 4 = ${exprConParen}</p>
  `);
}


function apartado4() {
  const texto = "La edad es ";
  const numero = 20;

  const resultado = texto + numero;

  setResult("a4", `
    <p><strong>Concatenación:</strong> "${texto}" + ${numero} = "${resultado}"</p>
    <p><strong>typeof resultado:</strong> ${typeof resultado}</p>
  `);
}

// Eventos (click)
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btnA1")?.addEventListener("click", apartado1);
  document.getElementById("btnA2")?.addEventListener("click", apartado2);
  document.getElementById("btnA3")?.addEventListener("click", apartado3);
  document.getElementById("btnA4")?.addEventListener("click", apartado4);
});
