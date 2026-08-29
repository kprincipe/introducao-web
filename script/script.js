// tipagem fraca 
// var texto = "Oi, IFAM!";
// var numero = 5;

// numero = texto;

// alert(numero);

// DOM - Documento Object Model

var botaoTema = document.querySelector("#botaoTema");
var corpo = document.body;

botaoTema.addEventListener("click", () => {
    var estaNoModoEscuro = corpo.classList.toggle("dark-mode");
    
    if (estaNoModoEscuro) {
        botaoTema.textContent = "Modo Claro";
    } else {
        botaoTema.textContent = "Modo Escuro";
    }
});

console.log(botaoTema)
