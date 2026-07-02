function calcularcolilla(salario, ahorro){
    let eps = salario * 0.125;
    let pension = salario * 0.16;
    let total = salario - ahorro - eps - pension;

    return "Salario: " + salario +
    " Ahorro: " + ahorro +
   " eps : " + eps +
   " Pension: " + pension +
   " Total a recibir: " + total;
}

console.log(calcularcolilla(5000000, 400000));