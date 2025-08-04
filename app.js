const listaAmigos = [];

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre válido.");
        return;
    }

    listaAmigos.push(nombre);

    const li = document.createElement("li");
    li.textContent = nombre;
    document.getElementById("listaAmigos").appendChild(li);

    input.value = "";
}

function sortearAmigoSecreto() {
    if (listaAmigos.length === 0) {
        alert("Agrega al menos un nombre antes de sortear.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const nombreSeleccionado = listaAmigos[indiceAleatorio];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // Limpia resultados anteriores

    const li = document.createElement("li");
    li.textContent = `El amigo secreto elegido es: ${nombreSeleccionado}`;
    resultado.appendChild(li);
}
