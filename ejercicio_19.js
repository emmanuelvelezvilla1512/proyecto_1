function calcularestudiante(nombre, programa, ficha, nota1, nota2, nota3, nota4, nota5){
    let promedio = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;
return "Nombre: " + nombre +
" Programa: " + programa +
 " Ficha: " + ficha +
 " Promedio: " + promedio;
}

console.log(calcularestudiante("Emmanuel velez", "tecnico en programacion de software", 3489088, 5.0, 3.5, 4.5, 1.0, 3.2));