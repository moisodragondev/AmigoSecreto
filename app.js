// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];
let nombresIngresados;
let indiceAleatorio;



//Esta es la funcion que sorteá el resultado del amigo secreto a partir de los datos ingresados
function elegirAmigo(listaAmigos){
    if(listaAmigos.length === 0) return "No hay amigos para sortetar";

    let indiceAleatorio = Math.floor(Math.random()*listaAmigos.length);
    return listaAmigos[indiceAleatorio];
};

//Esta funcion almacena los nombres ingresados por el usuario
function agregarAmigos(){
    let input = document.getElementById('amigo');
    let nombre = input.value.trim();
    
    if(nombre === "") {
        alert("Debes ingresar el texto del nombre de tu amig@");
        return;
    };
    
    let noPermitidos = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$/;
    
    if(!noPermitidos.test(nombre)) {
        alert("Para jugar solo debes ingresar los nombres de tus amigos (sin espacios, números ni caracteres especiales)");
        return;
    };
    
    amigos.push(nombre);
    input.value = "";
    actualizarLista();
};

//Esta funcion actualiza la visualización de la lista de amigos y el estado del botón de sortear
function actualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    amigos.forEach(amigo => {
    const li = document.createElement('li');
    li.textContent = amigo;
    lista.appendChild(li);});

    const sortearBtn = document.getElementById('botonSortear');
    if (amigos.length >= 2) {
    sortearBtn.disabled = false;
    } else {
    sortearBtn.disabled = true;
    }    
};

//Esta funcion realiza el sorteo, muestra el resultado y reinicia la aplicación
function sortearAmigo() {
    const ganador = elegirAmigo(amigos);
    console.log(ganador)
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${ganador}</strong> 🎉</li>`;
    
    amigos = [];
    actualizarLista();
    document.getElementById('amigo').value = '';
    document.getElementById('botonSortear').disabled = true;
};