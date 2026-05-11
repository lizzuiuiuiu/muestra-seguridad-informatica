let preguntas = [

{
    texto:"¿Es seguro compartir tu contraseña con amigos?",
    correcta:false
},

{
    texto:"¿Debes pedir ayuda si sufrís ciberbullying?",
    correcta:true
},

{
    texto:"¿Está bien aceptar solicitudes de desconocidos?",
    correcta:false
},

{
    texto:"¿Es importante configurar la privacidad de tus redes?",
    correcta:true
},

{
    texto:"¿Los juegos online pueden tener riesgos?",
    correcta:true
},

{
    texto:"¿Está bien compartir fotos privadas con cualquiera?",
    correcta:false
},

{
    texto:"¿Debes bloquear y reportar cuentas que te acosen?",
    correcta:true
}

];

let actual = 0;

mostrarPregunta();

function mostrarPregunta(){

    document.getElementById("pregunta").innerHTML =
    preguntas[actual].texto;

    document.getElementById("resultado").innerHTML = "";

}

function responder(respuesta){

    if(respuesta == preguntas[actual].correcta){

        document.getElementById("resultado").innerHTML =
        "✔ Correcto";

    }else{

        document.getElementById("resultado").innerHTML =
        "✘ Incorrecto";

    }

}

function siguientePregunta(){

    actual++;

    if(actual >= preguntas.length){

        document.getElementById("pregunta").innerHTML =
        "Terminaste el quiz";

        document.getElementById("resultado").innerHTML =
        "Gracias por participar";

        document.getElementById("btn1").style.display = "none";
        document.getElementById("btn2").style.display = "none";
        document.getElementById("siguiente").style.display = "none";

    }else{

        mostrarPregunta();

    }
}