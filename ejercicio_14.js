function calcularcompra(articulo1, articulo2, articulo3, articulo4){
    let subtotal = articulo1 + articulo2 + articulo3 + articulo4;
    let iva = subtotal * 0.19;
    let total = subtotal + iva;

    return total;
}

console.log(calcularcompra(35000, 20000, 10000, 5000));