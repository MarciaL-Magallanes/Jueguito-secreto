let numeroSecreto= 0;
let intentos = 0;
let listaNumeroSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);


function asignarTextoElemento( elemento,texto ){
let elementoHTML= document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;
}
 

function verificarIntento (){
    let numeroDeUsuario = document.getElementById ('valorUsuario').value;
  
    
    if (numeroDeUsuario == numeroSecreto){
        asignarTextoElemento('p',`acertastes el numero ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor');
        } else { 
            asignarTextoElemento('p','El numero secreto es mayor');
        }
        intentos++;
        limpiarcaja();
    }
    return;
}

function limpiarcaja(){
    document.querySelector('#valorUsuario').value ='';
    
}

        function GenerarNumeroSecrerto(){
            let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

                console.log(numeroGenerado);
                    console.log (listaNumeroSorteados);

                    if (listaNumeroSorteados.length == numeroMaximo) {
                        asignarTextoElemento('p','ya se sortearon los numeros posibles ');
                    } else {
                    //si el numero generado esta incluido en la lista 
                    if (listaNumeroSorteados.includes(numeroGenerado)) {
                        return GenerarNumeroSecrerto();
                    } else {
                listaNumeroSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales()  {
asignarTextoElemento('h1','juego del numero secreto!');
asignarTextoElemento('p',`indica un numero del 1 al ${numeroMaximo}`);
    numeroSecreto= GenerarNumeroSecrerto();
    intentos = 1; 
}



function reiniciarJuego() {

    limpiarcaja();

    condicionesIniciales();


    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}


condicionesIniciales();



