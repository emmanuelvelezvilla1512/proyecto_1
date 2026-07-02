function calculardescuento(pago){
    let descuento = pago * 0.15;
let total = pago - descuento;
return total;
}
console.log(calculardescuento(200000));