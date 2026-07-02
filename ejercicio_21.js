function calcularedad(nombre, direccion, nacimiento){
let edad = 2026 - nacimiento;
return "Nombre: " + nombre +
 " Direccion: " + direccion +
" Edad: " + edad;
}

console.log(calcularedad("Emmanuel", "Medellín", 2009));