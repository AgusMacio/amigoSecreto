// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let nombresAmigosSecretos = [];
let inputNombres = document.getElementById('amigo');
let buttonAdd = document.querySelector('.button-add');
let lista = document.getElementById('listaAmigos');
let resultadoDelJuego = document.getElementById('resultado')




function agregarAmigo() {
    buttonAdd.onclick = function () {
        let valoresInputNombres = inputNombres.value
        nombresAmigosSecretos.push(valoresInputNombres);
        if (valoresInputNombres == '') {
            alert('Por favor, inserte un nombre.')
        }
        else {
            let listaFiltrada = nombresAmigosSecretos.filter(function (el) {
                return el != null;
            });
            inputNombres.value = ""
        }

        lista.innerHTML = "";

        for (let i = 0; i < nombresAmigosSecretos.length; i++) {
            let nuevoLi = document.createElement("li");
            nuevoLi.textContent = nombresAmigosSecretos[i];
            lista.appendChild(nuevoLi);
        }




        console.log(nombresAmigosSecretos);
    }
    return;

}
function sortearAmigo() {
    let sorteoDeAmigoSecreto = Math.floor(Math.random() * nombresAmigosSecretos.length);
    let resultadoSorteo = nombresAmigosSecretos[sorteoDeAmigoSecreto]
    let liElement = document.createElement('li');
    let textNode = document.createTextNode(`El amigo secreto sorteado es: ${resultadoSorteo}`);
    liElement.appendChild(textNode);
    resultadoDelJuego.appendChild(liElement);
    if (nombresAmigosSecretos == "") {
        alert("No hay amigos para sortear");
    } else {
        
    }
}

agregarAmigo();
