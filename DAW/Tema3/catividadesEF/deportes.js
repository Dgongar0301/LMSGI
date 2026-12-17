const productos = document.getElementById('productos')


//1 (CE f). Con style, pon el título con el fondo «seagreen»,
// el texto en blanco, un relleno de 10px y centrado.
const titulo = document.getElementById('titulo')
titulo.style.backgroundColor = 'seagreen'
titulo.style.color = 'white'
titulo.style.padding = '10px'
titulo.style.textAlign = 'center'

//2 (CE e). Vacía la lista de avisos sin eliminar la lista.
// Muestra cuántos avisos quedan.
const avisos = document.getElementById('avisos')
avisos.replaceChildren()
console.log('avisos que quedan: ', avisos.children.length)

//3 (CE e). Elimina el párrafo del mensaje de bienvenida.
// Comprueba por consola que ya no existe.
document.getElementById('mensaje').remove()
console.log('Sigue el mensaje?: ', document.getElementById('mensaje') !== null)

//4 (CE f). Crea la función marcarStock(). Debe añadir la clase
// agotado a los productos con stock 0 y la clase pocas-unidades
// a los que tengan entre 1 y 3 unidades.
function marcarStock(){
    document.querySelectorAll('.productos').forEach((p) => {
        const stock = Number(p.dataset.stock)
        if(stock === 0){
            p.classList.add('.agotado')
        }else if(stock <=3){
            p.classList.add('.pocas-unidades')
        }
    })
}

//5 (CE e). Crea la función eliminarAgotados(), que elimina los
// productos agotados y devuelve cuántos ha eliminado.
function eliminarAgotados(){

}

//6 (CE e). Crea la función eliminarProducto(nombre),
// que elimina el producto con ese nombre. Debe devolver
// true si lo ha encontrado y false si no.
// Pruébala con «Bolsa de deporte» y con «Bicicleta».

//7 (CE f). Crea la función alternarOferta(nombre),
// que pone o quita la clase oferta del producto con ese nombre
// y devuelve si ha quedado en oferta. Pruébala con «Camiseta técnica»
// una vez y con «Zapatillas de running» dos veces.

//8 (CE f). Crea la función destacarCategoria(categoria).
// Debe añadir la clase destacado a los productos de esa categoría,
// quitársela a los demás y devolver cuántos ha destacado.
// Pruébala con «running».

//9 (CE f). Con style, pon en cursiva y a 20px los
// productos que cuesten 50 € o más.