function calculartiempo( horas, minutos ,segundos) {
    let totalsegundos = (horas *3600) + (minutos * 60) + segundos;
    return totalsegundos;
}
console.log(calculartiempo( 2, 50 ,28 ));