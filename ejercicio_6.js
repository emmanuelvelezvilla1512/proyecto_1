function calcularfactura(compra ) {
    let descuento = compra *0.10;
    let subtotal = compra - descuento;
    let iva = subtotal * 0.19;
    let total = subtotal + iva;
    return total;
}
console.log(calcularfactura(100000));