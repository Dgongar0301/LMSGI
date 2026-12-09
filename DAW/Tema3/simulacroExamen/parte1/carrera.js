const filas = document.querySelectorAll("#clasificacion tbody tr")

// 1. Número de corredores, primero y último
console.log("Corredores:", filas.length)
console.log("Primero:", filas[0].querySelector(".nombre").textContent)
console.log("Último:", filas[filas.length - 1].querySelector(".nombre").textContent)

// 2. Atributos del cartel y del enlace
const cartel = document.getElementById("cartel")
console.log("Imagen:", cartel.getAttribute("src"), "-", cartel.getAttribute("alt"))
console.log("Web:", document.getElementById("web").getAttribute("href"))

// 3. Tiempo de una fila como número
function leerTiempo(fila) {
  return Number(fila.querySelector(".tiempo").textContent)
}
console.log("Tiempo de la primera fila:", leerTiempo(filas[0]))

// 4. Tiempo medio
function tiempoMedio() {
  let suma = 0
  filas.forEach(fila => {
    suma += leerTiempo(fila)
  })
  return suma / filas.length
}
console.log("Tiempo medio:", tiempoMedio().toFixed(2))

// 5. Ganador
function ganador() {
  let mejor = filas[0]
  filas.forEach(fila => {
    if (leerTiempo(fila) < leerTiempo(mejor)) {
      mejor = fila
    }
  })
  return mejor.querySelector(".nombre").textContent
}
console.log("Ganador:", ganador())

// 6. Menores de edad
function contarMenores() {
  let menores = 0
  filas.forEach(fila => {
    if (Number(fila.dataset.edad) < 18) {
      menores++
    }
  })
  return menores
}
console.log("Menores:", contarMenores())

// 7. Categoría según la edad
function categoria(edad) {
  if (edad < 18) return "Juvenil"
  if (edad < 40) return "Sénior"
  return "Veterano"
}
filas.forEach(fila => {
  const nombre = fila.querySelector(".nombre").textContent
  const edad = Number(fila.dataset.edad)
  console.log(`${nombre} (${edad}): ${categoria(edad)}`)
})

// 8. Corredores más rápidos que un tiempo
function masRapidosQue(minutos) {
  const nombres = []
  filas.forEach(fila => {
    if (leerTiempo(fila) < minutos) {
      nombres.push(fila.querySelector(".nombre").textContent)
    }
  })
  return nombres
}
console.log("Menos de 40 min:", masRapidosQue(40))
console.log("Menos de 35 min:", masRapidosQue(35))
