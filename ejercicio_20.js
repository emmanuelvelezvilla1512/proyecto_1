function calcularproducto(precio, cantidad){
let subtotal = precio * cantidad;
 let iva = subtotal * 0.19;
let total = subtotal + iva;
return "Subtotal: " + subtotal +
 " IVA: " + iva +
 " Total: " + total;
}

console.log(calcularproducto(76000, 4));