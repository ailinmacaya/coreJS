
function desaparece(elemento) {
    elemento.remove();
}


let estadoBoton = document.querySelector('#sesion');


function cambiarSesion() {
    //console.log('estadoBoton.innerHTML);');
    if (estadoBoton.innerHTML === 'Iniciar Sesion') {
        estadoBoton.innerHTML = 'Cerrar Sesion';
    } else {
        estadoBoton.innerHTML = 'Iniciar Sesion';
    }

}


//boton1
const botonLike = document.getElementById("btnLike");
const contadorLikes = document.getElementById("contadorLikes");

let likes = 22;

function aumentarLikes() {
    likes = likes + 1;
}

function pintarlikes() {
    contadorLikes.textContent = likes + " me gusta ";
}
function manejarClickLike() {
    alert("Like Agregado A Dalmata")
    aumentarLikes();
    pintarlikes();

}
botonLike.addEventListener("click", manejarClickLike);

//boton2



const botonLike2 = document.getElementById("btnLike2");
const contadorLikes2 = document.getElementById("contadorLikes2");

let likes2 = 45;

function aumentarLikes2() {
    likes2 = likes2 + 1;
}

function pintarlikes2() {
    contadorLikes2.textContent = likes2 + " me gusta ";
}
function manejarClickLike2() {
    alert("Like Agregado A Pastor Aleman")
    aumentarLikes2();
    pintarlikes2();
}
botonLike2.addEventListener("click", manejarClickLike2);






