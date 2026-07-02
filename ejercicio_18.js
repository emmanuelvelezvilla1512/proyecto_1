function calcularcuotas(matricula){
    let cuota1 = matricula * 0.40;
 let cuota2 = matricula * 0.25;
 let cuota3 = matricula * 0.20;
 let cuota4 = matricula * 0.15;

 return "Cuota 1: " + cuota1 +
 " Cuota 2: " + cuota2 +
" Cuota 3: " + cuota3 +
" Cuota 4: " + cuota4;
}

console.log(calcularcuotas(3000000));