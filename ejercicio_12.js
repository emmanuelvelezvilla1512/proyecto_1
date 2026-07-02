function calculargenero(hombres, mujeres){
    let total = hombres + mujeres;
    let porcentajeHombres = (hombres / total) * 100;
    let porcentajeMujeres = (mujeres / total) * 100;
    return "Porcentaje de hombres: " + porcentajeHombres + "%, Porcentaje de mujeres: " + porcentajeMujeres + "%";
}
console.log(calculargenero(10, 10));