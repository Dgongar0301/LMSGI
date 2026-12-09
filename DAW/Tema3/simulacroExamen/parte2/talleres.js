const lista = document.getElementById("talleres")
const titulo = document.getElementById("titulo")

// 1. Plazas libres de cada taller (CE c)
function plazasLibres(taller) {
  return Number(taller.dataset.plazas) - Number(taller.dataset.inscritos)
}
document.querySelectorAll(".taller").forEach(t => {
  console.log(t.textContent, "- plazas libres:", plazasLibres(t))
})

// 2. Cambiar el título y el aviso (CE d)
titulo.textContent = "Talleres extraescolares"
document.getElementById("aviso").innerHTML =
  "Inscripción abierta hasta el <strong>viernes</strong>"

// 3. Crear talleres (CE d)
function crearTaller(nombre, plazas) {
  const li = document.createElement("li")
  li.textContent = nombre
  li.classList.add("taller")
  li.setAttribute("data-plazas", plazas)
  li.setAttribute("data-inscritos", 0)
  return li
}
lista.append(crearTaller("Cocina", 12))
lista.prepend(crearTaller("Música", 16))
console.log("Talleres tras añadir:", lista.children.length)

// 4. Inscribir alumnado (CE d)
function inscribir(nombre, cantidad) {
  let hecho = false
  document.querySelectorAll(".taller").forEach(t => {
    if (t.textContent === nombre) {
      const nuevos = Number(t.dataset.inscritos) + cantidad
      if (nuevos <= Number(t.dataset.plazas)) {
        t.setAttribute("data-inscritos", nuevos)
        hecho = true
      }
    }
  })
  return hecho
}
console.log("Teatro +4:", inscribir("Teatro", 4))
console.log("Ajedrez +20:", inscribir("Ajedrez", 20))
console.log("Cocina +5:", inscribir("Cocina", 5))

// 5. Eliminar los talleres sin inscritos (CE e)
function eliminarSinInscritos() {
  let eliminados = 0
  document.querySelectorAll(".taller").forEach(t => {
    if (Number(t.dataset.inscritos) === 0) {
      t.remove()
      eliminados++
    }
  })
  return eliminados
}
console.log("Sin inscritos eliminados:", eliminarSinInscritos())

// 6. Cerrar un taller (CE e)
function cerrarTaller(nombre) {
  let cerrado = false
  document.querySelectorAll(".taller").forEach(t => {
    if (t.textContent === nombre) {
      t.remove()
      cerrado = true
    }
  })
  return cerrado
}
console.log("Cerrar Ajedrez:", cerrarTaller("Ajedrez"))
console.log("Cerrar Natación:", cerrarTaller("Natación"))

// 7. Vaciar las noticias y añadir una nueva (CE e y d)
const noticias = document.getElementById("noticias")
noticias.replaceChildren()
const noticia = document.createElement("li")
noticia.textContent = "Plazas actualizadas"
noticias.append(noticia)
console.log("Noticias:", noticias.children.length)

// 8. Estilo del título (CE f)
titulo.style.backgroundColor = "teal"
titulo.style.color = "white"
titulo.style.padding = "10px"

// 9. Marcar el estado de cada taller (CE f)
function marcarEstado() {
  document.querySelectorAll(".taller").forEach(t => {
    const libres = plazasLibres(t)
    if (libres === 0) {
      t.classList.add("completo")
    } else if (libres <= 3) {
      t.classList.add("pocas-plazas")
    }
  })
}
marcarEstado()

// 10. Destacar un taller (CE f)
function alternarDestacado(nombre) {
  let destacado = false
  document.querySelectorAll(".taller").forEach(t => {
    if (t.textContent === nombre) {
      t.classList.toggle("destacado")
      destacado = t.classList.contains("destacado")
    }
  })
  return destacado
}
console.log("Teatro destacado:", alternarDestacado("Teatro"))

// 11. Resumen (CE d)
let totalLibres = 0
document.querySelectorAll(".taller").forEach(t => {
  totalLibres += plazasLibres(t)
})
document.getElementById("resumen").textContent =
  `Talleres: ${lista.children.length}. Plazas libres en total: ${totalLibres}.`

// Comprobación final
document.querySelectorAll(".taller").forEach(t => {
  console.log(t.textContent, "-", t.dataset.inscritos, "de", t.dataset.plazas, "- clases:", t.className)
})
console.log(document.getElementById("resumen").textContent)