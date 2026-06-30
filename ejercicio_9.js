function calcularsueldo(sueldobase , venta1, venta2, venta3) {
    let totalventas = venta1 + venta2 + venta3;
    let comision = totalventas * 0.10;
    let totalmes = sueldobase + comision;
    return totalmes;

}
 console.log(calcularsueldo( 100, 1000, 10000, 100000));