function calcularcalificacion(parcial1, parcial2, parcial3, examen, trabajo){
    let promedio = (parcial1 + parcial2 + parcial3) / 3;
    let totalparciales = promedio * 0.55;
    let totalexamen = examen * 0.3;
    let totaltrabajo = trabajo * 0.15;

    return totalparciales + totalexamen + totaltrabajo;
}

console.log(calcularcalificacion(3.4, 3.3, 3, 2.0, 5.0));