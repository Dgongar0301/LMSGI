const filas = document.querySelectorAll("clasificacion tbody tr"); 

function leerPuntos(fila){
    return Number(fila.querySelector(".puntos").textContent)
}
console.log("primera fila: " + leerPuntos(filas[0]))

function puntosMedios(){
    let suma = 0
    let media = 0
  filas.forEach(fila => {
    suma += leerPuntos(fila)
  })
  media = suma / filas.length;
  return media
}
console.log("Los puntos medios son: " + puntosMedios())

function campeon(){
    let mayor = 0
  filas.forEach(fila => {
    if (leerPuntos(fila) < leerPuntos(mayor)) {
      mayor = fila
    }
  })
  return mayor.textContent
}
console.log("El campeon es: " + campeon())

function contarAdultos(){
    let adultos = 0
  filas.forEach(fila => {
    if (Number(fila.dataset.edad) > 18) {
      adultos++
    }
  })
  return adultos
}
console.log("Son mayores de edad: " + contarAdultos())

function categoria(edad){
    if(edad < 18) return "Junior"
    if(edad < 60) return "Absoluto"
    if(edad > 60) return "Senior"
    
    let nombre = document.querySelector(".nombre");

    filas.forEach(fila => {
    console.log(nombre + " (" + fila.dataset.edad + "):" + edad)
  })
}
console.log(categoria(17));