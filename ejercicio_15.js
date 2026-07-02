function calcularventa(venta, pago){
    let iva = venta * 0.19;
    let total = venta + iva;
    let cambio = pago - total;
    return "iva: " + iva + " Total: " + total + " Cambio: " + cambio;
}

console.log(calcularventa(35000, 150000));