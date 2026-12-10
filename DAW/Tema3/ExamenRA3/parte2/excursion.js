const excursiones = document.querySelectorAll("#excursiones");

function plazasLibres(excursion){
    let resta =  0;
    excursiones.forEach(excursion => {
        resta = Number(excursion.dataset.plazas) - Number(excursion.dataset.apuntados);

        return resta
    })

    console.log(excursion + " - plazas libres:" + resta)
}
console.log(plazasLibres())

function crearExcursion(destino, plaza){
    const li = document.querySelectorAll("#excursiones li")
    
}

function apuntar(destino, cantidad){

}

function eliminarSinApuntados(){

}

function cancelarExcursion(destino){

}

function marcarEstado(){

}

function alternarRecomendada(destino){

}