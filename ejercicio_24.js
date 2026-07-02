function calcularprestamo(prestamo){
let interesAnual = prestamo * 0.05;
let interesTrimestre = interesAnual / 4;
let interesMes = interesAnual / 12;
let totalIntereses = interesAnual * 5;
let totalPagar = prestamo + totalIntereses;
return "Interés anual: " + interesAnual +
" Interés tercer trimestre: " + interesTrimestre +
" Interés primer mes: " + interesMes +
" Total a pagar: " + totalPagar;
}

console.log(calcularprestamo(20000000));